(() => {
  const config = window.rsmReviewConfig;
  const status = document.getElementById('review-status');
  if (!config?.url || !config?.key || !window.supabase || !status) return;
  const db = window.supabase.createClient(config.url, config.key);
  const message = text => { status.textContent = text; };
  const put = (node, tag, text) => {
    const el = document.createElement(tag);
    el.textContent = text;
    node.append(el);
    return el;
  };
  const rpc = async (name, args) => {
    const {data, error} = await db.rpc(name, args);
    if (error) throw error;
    return data;
  };
  const library = document.getElementById('review-library');
  if (library) {
    const id = new URLSearchParams(location.search).get('review');
    if (id && !/^[0-9a-f-]{36}$/i.test(id)) { message('Review unavailable.'); return; }
    rpc('rsm_review_public', {p_id: id}).then(rows => {
      message(rows.length ? '' : 'No authorized reviews found.');
      rows.forEach(row => {
        const card = put(library, 'article', '');
        card.className = 'card';
        put(card, 'h2', row.title);
        put(card, 'p', row.author_name + ' · ' + row.genre);
        if (id) {
          if (row.cover_url?.startsWith('https://')) {
            const cover = put(card, 'img', '');
            cover.src = row.cover_url;
            cover.alt = 'Cover of ' + row.title;
            cover.width = 200;
            cover.loading = 'lazy';
          }
          put(card, 'p', row.review_text).className = 'review-text';
          if (row.excerpt) put(card, 'blockquote', row.excerpt);
          if (row.recognition) put(card, 'p', row.recognition.replaceAll('_', ' '));
          put(card, 'p', row.disclosure).className = 'meta';
          if (row.purchase_url?.startsWith('https://')) {
            put(card, 'a', 'Purchase the book').href = row.purchase_url;
          }
        } else put(card, 'a', 'Read review').href = './book-review-library.html?review=' + encodeURIComponent(row.order_id);
      });
    }).catch(() => message('The review library is temporarily unavailable.'));
    return;
  }
  const login = document.getElementById('review-login');
  const registration = document.getElementById('review-register');
  const registrationEnabled = config.registrationEnabled === true && config.emailVerificationRequired === true;
  const intake = document.getElementById('review-intake');
  const orders = document.getElementById('review-orders');
  let catalog, request;
  const customer = (action, data = {}) => rpc('rsm_review_customer', {p_action: action, p_data: data});
  async function refresh() {
    const {data:{session}} = await db.auth.getSession();
    login.hidden = Boolean(session);
    registration.hidden = Boolean(session) || !registrationEnabled;
    intake.hidden = !session || !catalog.intake || !config.terms?.version;
    orders.replaceChildren();
    if (!session) return;
    for (const order of await customer('list')) {
      const row = put(orders, 'article', '');
      row.className = 'card';
      put(row, 'h3', order.title);
      put(row, 'p', order.state.replaceAll('_', ' '));
      if (order.state === 'awaiting_payment') {
        const instructions = await rpc('rsm_review_payment_instructions', {p_id: order.id});
        if (instructions) put(row, 'p', instructions);
      }
      if (order.report_path) {
        const download = put(row, 'button', 'Download approved report');
        download.onclick = async () => {
          const {data,error} = await db.storage.from('rsm-review-reports').createSignedUrl(order.report_path,60,{download:true});
          if (error) message(error.message); else location.href = data.signedUrl;
        };
        if (await rpc('rsm_review_has_companion', {p_name: order.report_path}).catch(() => false)) {
          const companion = put(row, 'button', 'Download confidential Elite assessment');
          companion.onclick = async () => {
            const path = order.report_path.replace(/\.pdf$/, '-companion.pdf');
            const {data,error} = await db.storage.from('rsm-review-reports').createSignedUrl(path,60,{download:true});
            if (error) message(error.message); else location.href = data.signedUrl;
          };
        }
        if (order.public_eligible) {
          const copy = put(row, 'button', 'Download approved editorial review text');
          copy.onclick = async () => {
            try {
              const data = await rpc('rsm_review_download_copy', {p_order_id:order.id,p_version:order.version});
              if (!data) { message('Approved text is unavailable for this version.'); return; }
              const draft = ['RSM Publishing Services | rightsideofmoney.com',
                data.title + ' by ' + data.author, 'Professional reviewer: ' + data.reviewer,
                'Approved ' + data.approved_at.slice(0,10) + ' | ' + data.reference,
                data.review, 'Promotional excerpts\n' + data.excerpts.filter(Boolean).join('\n'),
                'Paid editorial engagement. Publisher relationship: ' + data.publisher_relationship + '.'
                  + (data.ai_assisted ? ' AI-assisted drafting with professional human approval.' : '')
              ].join('\n\n');
              const url = URL.createObjectURL(new Blob([draft], {type:'text/plain;charset=utf-8'}));
              const link = document.createElement('a');
              link.href=url; link.download=data.reference+'.txt'; link.click();
              setTimeout(() => URL.revokeObjectURL(url),1000);
            } catch(error) { message(error.message); }
          };
          for (const allow of [true,false]) {
            const consent = put(row,'button',allow?'Authorize public review':'Withdraw publication permission');
            consent.onclick = async () => {
              try { await customer('consent',{id:order.id,allow,version:order.version}); message('Publication preference saved.'); }
              catch (error) { message(error.message); }
            };
          }
        }
      }
    }
  }
  login.onsubmit = async e => {
    e.preventDefault();
    const fd = new FormData(login);
    const result = await db.auth.signInWithPassword({email: fd.get('email'), password: fd.get('password')});
    login.reset();
    if (result.error) return message('Sign-in failed.');
    await refresh().catch(error => message(error.message));
  };
  registration.onsubmit = async e => {
    e.preventDefault();
    if (!registrationEnabled) return;
    const button = registration.querySelector('button');
    button.disabled = true;
    try {
      const fd = new FormData(registration);
      const redirect = new URL('./book-reviews.html',location.href);
      const {data,error} = await db.auth.signUp({email:fd.get('email'),password:fd.get('password'),
        options:{emailRedirectTo:redirect.href}});
      if(error) throw error;
      if(data.session){
        await db.auth.signOut();
        throw Error('Registration is unavailable until email verification is enforced.');
      }
      registration.reset();
      message('If this address can register, check your inbox for the confirmation link.');
    } catch(error) { message('Account creation could not be completed. Please try again later.'); }
    finally {button.disabled=false;}
  };
  intake.onsubmit = async e => {
    e.preventDefault();
    const button = intake.querySelector('button');
    button.disabled = true;
    try {
      const fd = new FormData(intake);
      const file = fd.get('file');
      const extension = file.name.split('.').pop().toLowerCase();
      if (!['pdf','docx'].includes(extension) || !file.size || file.size>26214400) throw Error('Choose a PDF or DOCX up to 25 MB.');
      const service = catalog.services.find(item => item.id === fd.get('service'));
      if (!service || service.terms_version !== config.terms.version) throw Error('Current service terms are unavailable.');
      const fields = {service:service.id,title:fd.get('title'),author_name:fd.get('author_name'),genre:fd.get('genre'),
        extension,terms_version:service.terms_version,accepted:fd.has('accepted'),processing_authorized:fd.has('processing_authorized')};
      const fingerprint = JSON.stringify(fields);
      if (request?.fingerprint !== fingerprint) request = {fingerprint,id:crypto.randomUUID(),uploaded:false};
      const order = await customer('start',{...fields,request_id:request.id});
      if (order.state === 'uploading' && !request.uploaded) {
        const mime = extension==='pdf'?'application/pdf':'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
        const {error} = await db.storage.from('rsm-review-sources').upload(order.source_path,file,{contentType:mime,upsert:false});
        if (error && String(error.statusCode)!=='409') throw error;
        request.uploaded = true;
      }
      if (order.state === 'uploading') await customer('submit',{id:order.id});
      intake.reset(); request = null;
      message('Submission saved. View your order below.');
      await refresh();
    } catch(error) { message(error.message); }
    finally {button.disabled=false;}
  };
  rpc('rsm_review_catalog').then(result => {
    catalog = result;
    for(const service of result.services) {
      const opt = put(intake.elements.service,'option',service.title+' ($'+(service.cents/100)+')');
      opt.value = service.id;
    }
    if(result.intake && config.terms?.version) {
      put(intake,'p',config.terms.text);
      message('Sign in to submit or view your orders.');
    }
    return refresh();
  }).catch(() => message('Secure submission is unavailable.'));
})();
