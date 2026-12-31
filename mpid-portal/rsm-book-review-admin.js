window.initRsmBookReviewAdmin = (host, db, requireAdmin) => {
  const add = (parent, tag, text) => {
    const node = document.createElement(tag);
    node.textContent = text;
    parent.append(node);
    return node;
  };
  const header = add(host,'section','');
  header.className = 'card';
  add(header,'h2','Book Reviews');
  const refresh = add(header,'button','Refresh Book Reviews');
  refresh.type='button';
  const notice = add(header,'p','Load submitted reviews and payment status.');
  notice.setAttribute('role','status');
  const results=add(host,'div','');
  const api=async(action,data={})=>{
    await requireAdmin();
    const name=action==='approve'?'rsm_review_approve_named':'rsm_review_admin';
    if(action==='approve'){
      const reviewer_name=prompt('Professional reviewer name for this exact version');
      if(!reviewer_name?.trim())return;
      data={...data,reviewer_name:reviewer_name.trim()};
    }
    const {data:result,error}=await db.rpc(name,action==='approve'?{p_data:data}:{p_action:action,p_data:data});
    if(error)throw error;
    return result;
  };
  const load=async()=>{
    refresh.disabled=true;
    try {
      const rows=await api('list');
      results.replaceChildren();
      const count=state=>rows.filter(o=>o.state===state).length;
      notice.textContent=rows.length+' recent submissions · '+count('awaiting_payment')+' awaiting payment · '+count('review')+' awaiting approval · '+count('delivered')+' delivered';
      for(const o of rows){
        const row=add(results,'section','');
        row.className='card';
        add(row,'h3',o.title);
        add(row,'p',o.service+' · '+o.state.replaceAll('_',' ')+' · version '+o.version);
        const action=(label,run)=>{
          const b=add(row,'button',label);b.type='button';
          b.onclick=async()=>{
            b.disabled=true;
            try{await run();await load();}
            catch(error){notice.textContent=error.message;b.disabled=false;}
          };
        };
        if(o.state==='awaiting_payment'){
          const field=add(row,'label','Settled Bluevine transaction reference');
          const input=add(field,'input','');
          input.maxLength=200;
          action('Verify '+new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(o.cents/100)+' payment',async()=>{
            if(!confirm('Confirm you matched the customer and exact amount to a settled Bluevine transaction.'))return;
            await api('verify_payment',{id:o.id,cents:o.cents,reference:input.value});
          });
        }
        if(o.report_path){
          const files = [['Download private report',o.report_path]];
          if(o.service==='elite') files.push(['Download Elite companion',o.report_path.replace(/\.pdf$/,'-companion.pdf')]);
          for(const [label,path] of files){
            const b=add(row,'button',label);b.type='button';
            b.onclick=async()=>{
              try{
                await requireAdmin();
                const {data,error}=await db.storage.from('rsm-review-reports').createSignedUrl(path,60,{download:true});
                if(error)throw error;
                location.href=data.signedUrl;
              }catch(error){notice.textContent=error.message;}
            };
          }
        }
        if(o.state==='review'){
          action('Approve exact version',async()=>{
            if(!confirm('Confirm professional human review of this exact report, any Elite companion, and all proposed public text.')) return;
            const relationship=o.is_public?prompt('Enter the accurate RSM publisher relationship disclosure'):null;
            if(!o.is_public||relationship?.trim()) await api('approve',{id:o.id,version:o.version,relationship});
          });
          if(o.is_public)action('Approve and recognize professional review',async()=>{
            if(confirm('Confirm the exact deliverables, including any Elite companion, were professionally reviewed.')){
              const relationship=prompt('Enter the accurate RSM publisher relationship disclosure');
              if(relationship?.trim())await api('approve',{id:o.id,version:o.version,recognition:'professionally_reviewed',relationship:relationship.trim()});
            }
          });
        }
        if(o.state==='approved')action('Release to customer workspace',()=>api('deliver',{id:o.id,version:o.approved_version}));
        if(o.is_public&&o.public_consent&&o.state==='delivered'&&!o.published)
          action('Publish authorized review',async()=>{
            if(!confirm('Publish the exact approved review with its disclosure?'))return;
            const cover=prompt('Enter the authorized HTTPS cover URL, or leave blank');
            if(cover===null)return;
            const purchase=prompt('Enter the verified HTTPS book purchase URL, or leave blank');
            if(purchase===null)return;
            await api('publish',{id:o.id,version:o.approved_version,cover_url:cover.trim(),purchase_url:purchase.trim()});
          });
        if(o.published)action('Unpublish review',()=>api('unpublish',{id:o.id}));
        if(o.state==='failed'||(o.state==='processing'&&Date.parse(o.lease_until)<=Date.now()))
          action('Retry processing',()=>api('retry',{id:o.id}));
      }
    } catch(error){notice.textContent=error.message;}
    finally{refresh.disabled=false;}
  };
  refresh.onclick=load;
};
