"use strict";

// Calculators use monthly periods and end-of-month contributions.
const calculator = {
  cashFlow: (income, essential, flexible, debt) => income - essential - flexible - debt,
  reserve: (essential, months, current) => Math.max(0, essential * months - current),
  savings: (target, current, months) => Math.max(0, target - current) / months,
  mortgage: (principal, annualRate, months) => {
    const rate = annualRate / 1200;
    return rate === 0 ? principal / months : principal * rate / -Math.expm1(-months * Math.log1p(rate));
  },
  growth: (principal, deposit, annualRate, months) => {
    const rate = annualRate / 1200;
    if (rate === 0) return principal + deposit * months;
    const earned = Math.expm1(months * Math.log1p(rate));
    return principal * (1 + earned) + deposit * earned / rate;
  }
};

const tools = [
  ["cashFlow", "Monthly household cash flow", "Monthly amount remaining",
    "Use take-home income. List each cost only once. A negative result means scheduled outflows exceed income.",
    [["Take-home income", 5400], ["Essential expenses", 3700], ["Flexible expenses", 700], ["Required debt payments", 450]]],
  ["reserve", "Emergency reserve gap", "Additional savings needed",
    "Choose a target that fits income stability and household obligations. The result excludes future interest.",
    [["Monthly essential expenses", 3400], ["Months to cover", 3, 1, 24], ["Reserve already saved", 4200]]],
  ["savings", "Savings goal contribution", "Monthly savings needed",
    "Assumes equal contributions and excludes interest. Round up to the next cent if needed to meet the target.",
    [["Target amount", 6000], ["Already saved", 1200], ["Months remaining", 12, 1, 600]]],
  ["mortgage", "Fixed-rate mortgage estimate", "Monthly principal and interest",
    "Excludes taxes, insurance, HOA dues, mortgage insurance, closing costs and lender fees. Use the loan balance after down payment and a fixed interest rate.",
    [["Loan amount", 320000], ["Annual interest rate (%)", 6.5, 0, 50, 0.01], ["Term in months", 360, 1, 600]]],
  ["growth", "Long-term savings projection", "Projected balance",
    "Uses a constant nominal annual rate compounded monthly and contributions at month-end. Actual returns vary. Excludes fees, taxes and inflation.",
    [["Starting balance", 10000], ["Monthly contribution", 350], ["Assumed annual return (%)", 5, -50, 50, 0.01], ["Months invested", 240, 1, 720]]]
];

const readiness = [
  "I can explain my top two financial priorities.",
  "I can identify my next essential bill and when it is due.",
  "I know where to verify outstanding balances and required payments.",
  "I can describe one saving or spending habit I want to change.",
  "I know where to find help if I feel unsafe discussing money.",
  "We have a safe way to discuss changes in our finances.",
  "We know who handles each essential bill and who backs them up.",
  "We have agreed on when to discuss a large purchase or new debt.",
  "We have a shared goal with a next action, owner and review date.",
  "We know what we would change first if income dropped."
];

function make(tag, text) {
  const element = document.createElement(tag);
  if (text !== undefined) element.textContent = text;
  return element;
}

function renderCalculators(container) {
  const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
  for (const [id, title, result, assumption, fields] of tools) {
    const form = make("form");
    const output = make("output");
    output.setAttribute("aria-live", "polite");
    form.append(make("h2", title), make("p", assumption));
    const inputs = fields.map(([caption, value, minimum = 0, maximum = 100000000, step = minimum >= 1 ? 1 : .01]) => {
      const label = make("label", caption);
      const input = make("input");
      Object.assign(input, { type: "number", min: minimum, max: maximum, step, value, required: true });
      input.setAttribute("autocomplete", "off");
      label.append(input);
      form.append(label);
      return input;
    });
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const value = calculator[id](...inputs.map(input => input.valueAsNumber));
      const display = id === "savings" ? Math.ceil((value - 1e-10) * 100) / 100 : value;
      output.textContent = result + " · " + currency.format(display);
    });
    form.addEventListener("input", () => { output.textContent = ""; });
    form.append(make("button", "Calculate"), output);
    container.append(form);
  }
}

function renderReadiness(container) {
  for (const [start, title] of [[0, "Individual readiness"], [5, "Couples readiness"]]) {
    const form = make("form");
    form.append(make("h2", title), make("p", "Mark the statements that are true today."));
    const controls = readiness.slice(start, start + 5).map(statement => {
      const label = make("label", statement);
      const input = make("input");
      input.type = "checkbox";
      label.prepend(input, " ");
      form.append(label);
      return { input, statement };
    });
    const output = make("div");
    output.setAttribute("role", "status");
    form.addEventListener("change", () => output.replaceChildren());
    form.addEventListener("submit", event => {
      event.preventDefault();
      const gaps = controls.filter(item => !item.input.checked);
      output.replaceChildren(make("p", (5 - gaps.length) + " of 5 practices in place."));
      if (gaps.length === 0) {
        output.append(make("p", "Set a date to review these habits again."));
      } else {
        const list = make("ul");
        for (const gap of gaps) list.append(make("li", gap.statement));
        output.append(make("p", "Choose one practice to work on this week."), list);
      }
    });
    form.append(make("button", "Review my result"), output);
    container.append(form);
  }
}

renderCalculators(document.getElementById("calculators"));
renderReadiness(document.getElementById("readiness"));
