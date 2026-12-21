"use strict";

const api = window.supabase.createClient("https://rufcgmqpueejoyypnpzn.supabase.co", "sb_publishable_OhU0hXDnWw9OGkyUXHi7hA_j1kYFkei", {
  auth: { storageKey: "rsm-matrimony-auth", detectSessionInUrl: false }
});
const get = id => document.getElementById(id);
const status = get("status");
const signIn = get("sign-in");
const course = get("course");
const checkpoint = get("checkpoint");
let sessionEpoch = 0;
let requestEpoch = 0;

const modulePlans = [
  [
    "Know your starting point",
    [
      "Exchange one money belief, one financial stress response, and one 90-day priority each.",
      "Agree on one action, its owner, its due date, and how you’ll verify it.",
      "Write down one unresolved difference and when you’ll revisit it."
    ]
  ],
  [
    "Verify what you each bring",
    [
      "Prepare a dated inventory of income, assets, debts, minimums, co-signed obligations, and family commitments.",
      "Confirm anything that could affect a shared decision. Assign an owner and date to unknown amounts.",
      "Schedule your recurring money meeting and agree on a joint spending approval rule."
    ]
  ],
  [
    "Set up your household money system",
    [
      "Make a dated cash calendar and identify the lowest expected balance before your next payday.",
      "Agree on shared bill contributions, payment dates, and backup roles.",
      "Name one irregular bill to fund and agree on a reserve floor."
    ]
  ],
  [
    "Put credit and debt on a plan",
    [
      "Check report entries, required payments, rates, and due dates.",
      "Choose an affordable extra payment and document the payoff order.",
      "Set a fallback if cash drops and a date to check actual balances."
    ]
  ],
  [
    "Plan your next household change",
    [
      "List your next major event, full expected costs, and cash due before each deadline.",
      "Protect moving money, essential expenses, and your agreed reserve floor before committing.",
      "Name the assumptions you’ll verify and one fallback if costs increase."
    ]
  ],
  [
    "Protect the household",
    [
      "Pick a loss your household could not easily absorb and review what protection you have.",
      "Compare relevant coverage, limits, deductible, and available reserves.",
      "Confirm one beneficiary or authorized backup arrangement and record the next review date."
    ]
  ],
  [
    "Assign each goal a timeline",
    [
      "List one near-term goal and one long-term goal, with their target, date, and dependable funding.",
      "Compare the long-term projection with a lower-return or higher-cost scenario.",
      "Assign someone to verify a retirement, fee, or beneficiary assumption."
    ]
  ],
  [
    "Put your 90-day plan to work",
    [
      "Gather your seven prior action plans and transfer the decisions that still apply to your Master Plan.",
      "Choose one 90-day target, schedule check-ins, and assign an owner and backup.",
      "Rehearse what you will do if income drops, then set the date for your next joint review."
    ]
  ]
];

function printOnly(id) {
  document.body.dataset.printTarget = id;
  window.print();
}

window.addEventListener("afterprint", () => {
  delete document.body.dataset.printTarget;
});

function renderRoadmap(passedThrough) {
  const list = get("roadmap-list");
  list.replaceChildren();
  modulePlans.forEach(([title, actions], i) => {
    const row = make("li");
    const button = make("button", "Module " + (i + 1) + " · " + title);
    button.type = "button";
    button.disabled = passedThrough < (i + 1) * 7;
    button.addEventListener("click", () => showRoadmap(i, title, actions));
    row.append(button);
    list.append(row);
  });
  const all = make("button", "View complete action roadmap");
  all.type = "button";
  all.disabled = passedThrough < 56;
  all.addEventListener("click", () => {
    const sheet = get("roadmap-sheet");
    const heading = make("h2", "Marriage and Money Action Roadmap");
    heading.tabIndex = -1;
    const print = make("button", "Print complete roadmap");
    print.type = "button";
    print.addEventListener("click", () => printOnly("roadmap"));
    sheet.replaceChildren(make("p", "Right Side of Money · Money Matters in Matrimony"), heading);
    modulePlans.forEach(([title, actions], i) => {
      const list = make("ol");
      actions.forEach(action => {
        const item = make("li", action);
        item.append(make("p", "Owner: __________________  Due: __________________"),
          make("p", "Evidence or next step: _______________________________________"));
        list.append(item);
      });
      sheet.append(make("h3", "Module " + (i + 1) + " · " + title), list);
    });
    sheet.append(print);
    heading.focus();
  });
  const row = make("li");
  row.append(all);
  list.append(row);
}

function showRoadmap(index, title, actions) {
  const sheet = get("roadmap-sheet");
  const heading = make("h2", "Module " + (index + 1) + " Action Plan");
  heading.tabIndex = -1;
  const tasks = make("ol");
  actions.forEach(action => {
    const task = make("li", action);
    task.append(make("p", "Owner: __________________  Due: __________________"));
    task.append(make("p", "Evidence or next step: _______________________________________"));
    tasks.append(task);
  });
  const print = make("button", "Print this action plan");
  print.type = "button";
  print.addEventListener("click", () => printOnly("roadmap"));
  sheet.replaceChildren(make("p", "Right Side of Money · Money Matters in Matrimony"),
    heading, make("h3", title), tasks,
    make("p", "Next joint review: __________________"),
    make("p", "Carry your decisions into the Marriage and Money Master Plan."),
    print);
  heading.focus();
}

function make(tag, text) {
  const element = document.createElement(tag);
  if (text !== undefined) element.textContent = text;
  return element;
}

function showError(error) {
  status.textContent = error.code === "42501"
    ? "Access requires a verified enrollment. Use the email on your order."
    : "Your course request could not be completed. Try again or contact Right Side of Money.";
}

async function rpc(args = {}) {
  const { data, error } = await api.rpc("rsm_matrimony_student", args);
  if (error) throw error;
  return data;
}

async function syncSession(session) {
  const generation = ++sessionEpoch;
  requestEpoch++;
  checkpoint.replaceChildren();
  get("certificate").replaceChildren();
  get("steps").replaceChildren();
  get("roadmap-sheet").replaceChildren();
  signIn.hidden = Boolean(session);
  get("sign-out").hidden = !session;
  get("enroll").hidden = true;
  get("payment").replaceChildren();
  course.hidden = true;
  status.textContent = "";
  if (!session) return;

  try {
    const data = await rpc();
    if (generation !== sessionEpoch) return;
    renderOverview(data);
    course.hidden = false;
  } catch (error) {
    if (generation === sessionEpoch) {
      showError(error);
      get("enroll").hidden = error.code !== "42501";
    }
  }
}

function renderOverview(data) {
  const progress = get("completion");
  progress.value = data.passedThrough;
  get("progress-text").textContent = Math.floor(Math.min(data.passedThrough, 56) / 7) + " of 8 modules passed · " + data.passedThrough + " of 57 checkpoints complete";
  const resume = get("resume-course");
  resume.hidden = data.passedThrough >= 57;
  resume.textContent = data.passedThrough === 0 ? "Start course" : "Resume course";
  resume.onclick = () => loadStep(data, Math.min(data.passedThrough + 1, 57));
  const steps = get("steps");
  steps.replaceChildren();
  for (const step of data.steps) {
    const item = make("li");
    const button = make("button", step.title);
    button.type = "button";
    button.disabled = step.position > data.passedThrough + 1;
    button.addEventListener("click", () => loadStep(data, step.position));
    item.append(button);
    steps.append(item);
  }
  renderRoadmap(data.passedThrough);
  renderCertificate(data);
}

function renderCertificate(data) {
  const certificate = get("certificate");
  certificate.replaceChildren();
  if (!data.certificateId || !data.completedAt) return;
  const name = make("input");
  name.maxLength = 100;
  name.required = true;
  const label = make("label", "Name on certificate");
  label.append(name);
  const form = make("form");
  const printedName = make("p");
  printedName.className = "certificate-name";
  const date = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "America/Los_Angeles" });
  form.append(label, make("button", "Print certificate"));
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!name.value.trim()) return;
    printedName.textContent = name.value.trim();
    printOnly("certificate");
  });
  certificate.append(make("h2", "Certificate of Completion"), printedName,
    make("p", "Money Matters in Matrimony"), make("p", "Right Side of Money"),
    make("p", date.format(new Date(data.completedAt))),
    make("p", "Certificate ID " + data.certificateId), form);
}

async function loadStep(data, position) {
  const request = ++requestEpoch;
  status.textContent = "Loading checkpoint…";
  checkpoint.replaceChildren();
  try {
    const step = await rpc({ p_version: data.version, p_position: position });
    if (request !== requestEpoch) return;
    status.textContent = "";
    renderStep(data, position, step, request);
  } catch (error) {
    if (request === requestEpoch) showError(error);
  }
}

function renderStep(data, position, step, request) {
  const heading = make("h2", step.title);
  heading.tabIndex = -1;
  checkpoint.append(heading);
  if (Array.isArray(step.body.readiness)) {
    const readiness = make("section");
    readiness.append(make("h3", "Opening readiness assessment"),
      make("p", "Mark what you could confidently say today. Choose an unchecked item to focus on. These choices stay on this screen and are not graded."));
    for (const item of step.body.readiness) {
      const label = make("label");
      const check = make("input");
      check.type = "checkbox";
      label.append(check, " " + item);
      readiness.append(label);
    }
    checkpoint.append(readiness);
  }
  for (const [key, title] of [["reading", "Lesson"], ["scenario", "Household scenario"], ["exercise", "Activity"]]) {
    if (typeof step.body[key] === "string" && step.body[key]) {
      checkpoint.append(make("h3", title), ...step.body[key].split("\n\n").map(paragraph => make("p", paragraph)));
    }
  }
  const form = make("form");
  const lesson = position < 57 && position % 7 !== 0;
  const activity = make("input");
  if (lesson) {
    activity.type = "checkbox";
    activity.required = true;
    const label = make("label", "I completed or safely adapted the activity.");
    label.prepend(activity, " ");
    form.append(label);
  }
  step.questions.forEach((question, index) => {
    const fieldset = make("fieldset");
    fieldset.append(make("legend", question.prompt));
    question.choices.forEach((choice, choiceIndex) => {
      const label = make("label");
      const input = make("input");
      Object.assign(input, { type: "radio", name: "q" + index, value: choiceIndex + 1, required: true });
      label.append(input, " " + choice);
      fieldset.append(label);
    });
    form.append(fieldset);
  });
  const grade = make("button", "Submit answers");
  const feedback = make("div");
  feedback.setAttribute("aria-live", "polite");
  form.append(grade, feedback);
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const fields = new FormData(form);
    grade.disabled = true;
    feedback.replaceChildren(make("p", "Grading attempt…"));
    try {
      const result = await rpc({
        p_position: position,
        p_version: data.version,
        p_activity_confirmed: activity.checked,
        p_answers: step.questions.map((_, i) => Number(fields.get("q" + i)))
      });
      if (request !== requestEpoch) return;
      Object.assign(data, result);
      feedback.replaceChildren(make("p", result.score + " of " + result.total + (result.passed ? " · Passed" : " · Review and retake")));
      const list = make("ol");
      result.feedback.forEach(item => list.append(make("li", (item.correct ? "Correct. " : "Review. ") + item.explanation)));
      feedback.append(list);
      renderOverview(data);
    } catch (error) {
      if (request === requestEpoch) {
        feedback.replaceChildren();
        showError(error);
      }
    } finally {
      grade.disabled = false;
    }
  });
  checkpoint.append(form);
  heading.focus();
}

signIn.addEventListener("submit", async event => {
  event.preventDefault();
  const button = signIn.querySelector("button");
  button.disabled = true;
  try {
    const { error } = await api.auth.signInWithPassword({
      email: get("email").value.trim(),
      password: get("password").value
    });
    if (error) status.textContent = "Sign-in failed. Check your credentials and try again.";
  } catch {
    status.textContent = "Sign-in is temporarily unavailable. Try again.";
  } finally {
    get("password").value = "";
    button.disabled = false;
  }
});

get("sign-out").addEventListener("click", async () => {
  const { error } = await api.auth.signOut({ scope: "local" });
  if (error) status.textContent = "Sign-out failed. Try again.";
});

api.auth.onAuthStateChange((event, session) => {
  if (["INITIAL_SESSION", "SIGNED_IN", "SIGNED_OUT"].includes(event)) {
    setTimeout(() => syncSession(session), 0);
  }
});

get("register").addEventListener("click", async () => {
  const email = get("email");
  const password = get("password");
  if (!email.reportValidity() || !password.reportValidity()) return;
  if (password.value.length < 12) {
    status.textContent = "Choose a password with at least 12 characters.";
    return;
  }
  const button = get("register");
  button.disabled = true;
  try {
    const { data, error } = await api.auth.signUp({
      email: email.value.trim(), password: password.value,
      options: { emailRedirectTo: "https://rightsideofmoney.com/money-matters-matrimony/student.html" }
    });
    if (data?.session) return;
    status.textContent = error?.status === 429
      ? "Registration is temporarily limited. Wait before retrying."
      : "Check for a confirmation email if this address can register. If you already have an account, sign in.";
  } catch {
    status.textContent = "Registration is temporarily unavailable. Try again.";
  } finally {
    password.value = "";
    button.disabled = false;
  }
});

get("enroll").addEventListener("click", async () => {
  const generation = sessionEpoch;
  const button = get("enroll");
  button.disabled = true;
  try {
    const { data, error } = await api.rpc("rsm_matrimony_create_order");
    if (generation !== sessionEpoch) return;
    if (error) {
      status.textContent = error.code === "55000"
        ? "Enrollment is currently closed."
        : "Could not start enrollment. Try again or contact Right Side of Money.";
      return;
    }
    if (data.alreadyEnrolled) {
      const { data: { session } } = await api.auth.getSession();
      if (generation === sessionEpoch) await syncSession(session);
      return;
    }
    const target = new URL(data.paymentUrl);
    if (target.origin !== "https://pay.bluevine.com" || !new RegExp("^/p/[A-Za-z0-9]+$").test(target.pathname)
        || target.search || target.hash || target.username || target.password) {
      throw new Error("Unexpected checkout destination");
    }
    const amount = new Intl.NumberFormat("en-US", { style: "currency", currency: data.currency });
    const link = make("a", "Pay " + amount.format(data.amountCents / 100) + " securely through Bluevine");
    link.href = target.href;
    get("payment").replaceChildren(make("p", "Order " + data.orderId), link,
      make("p", "After payment, return here once Right Side of Money verifies your transaction."));
    status.textContent = "Enrollment order created.";
  } catch {
    if (generation === sessionEpoch) status.textContent = "Checkout is unavailable. Try again.";
  } finally {
    button.disabled = false;
  }
});
