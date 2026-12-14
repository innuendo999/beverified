// CPF check-digit tool (guide "How to Verify a Brazilian CPF"). Runs in the browser only; nothing is sent or stored.
// Method: first check digit from the first 9 digits with weights 10 to 2, second from the first 10 with weights 11 to 2;
// remainder of the sum divided by 11 below 2 gives 0, otherwise 11 minus the remainder.
// The tool never prints the correct check digits for a wrong number.
const root = document.querySelector("[data-cpk]");
if (root) {
  const form = root.querySelector("[data-cpk-form]");
  const out = root.querySelector("[data-cpk-out]");
  const input = root.querySelector("#cpk-q");
  let regions = {};
  try { regions = JSON.parse(root.dataset.cpkRegions || "{}"); } catch (e) { regions = {}; }
  form.hidden = false;

  const digit = (nums, from) => {
    let sum = 0;
    for (let i = 0; i < nums.length; i++) sum += nums[i] * (from - i);
    const r = sum % 11;
    return r < 2 ? 0 : 11 - r;
  };
  const fmt = (d) => `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6, 9)}-${d.slice(9)}`;
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };

  const show = (state, head, lines) => {
    out.textContent = "";
    const box = el("div", `cpk__res cpk__res--${state}`);
    box.append(el("p", "cpk__head", head));
    for (const l of lines) box.append(el("p", "cpk__line", l));
    out.append(box);
  };

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const raw = input.value.trim();
    const d = raw.replace(/\D/g, "");
    if (/[^\d.\-\s]/.test(raw)) return show("bad", "Only digits, dots, a hyphen and spaces", ["A CPF is 11 digits, usually written as 000.000.000-00."]);
    if (d.length !== 11) return show("bad", `${d.length} ${d.length === 1 ? "digit" : "digits"}, a CPF has 11`, ["Nine base digits, then two check digits."]);
    if (/^(\d)\1{10}$/.test(d)) return show("bad", "Every digit is the same", ["The check digits work out for this pattern, but it is a placeholder, not a number to accept."]);
    const n = [...d].map(Number);
    const ok = digit(n.slice(0, 9), 10) === n[9] && digit(n.slice(0, 10), 11) === n[10];
    const region = regions[d[8]];
    if (!ok) return show("bad", `${fmt(d)}: the check digits do not match`, ["Most often a typo. Ask the customer to type the number again."]);
    const lines = ["The format and both check digits are correct. This does not prove the CPF exists or is active."];
    if (region) lines.push(`Ninth digit ${d[8]}: first registered with an address in ${region}.`);
    show("ok", `${fmt(d)}: check digits correct`, lines);
  });
}
