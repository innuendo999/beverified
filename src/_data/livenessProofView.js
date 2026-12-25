// Guide "How to Verify a Liveness Certificate": counts over all published provider records, never typed.
// Face liveness results only: certifications[] for ISO/IEC 30107-3 (programs ibeta_pad and pad_other), voice tests left out.
import fs from "node:fs";
import yaml from "js-yaml";

const dir = new URL("./providers/", import.meta.url);

export default function () {
  const confirmed = [], stated = [];
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".yml"))) {
    const rec = yaml.load(fs.readFileSync(new URL(f, dir), "utf8"));
    if (rec?.status && rec.status !== "published") continue;
    const pad = (rec.certifications || []).filter((c) => ["ibeta_pad", "pad_other"].includes(c.program) && !/voice/i.test(c.what || ""));
    if (pad.some((c) => c.status === "confirmed")) confirmed.push(rec.slug);
    else if (pad.some((c) => c.status === "vendor_stated")) stated.push(rec.slug);
  }
  return { confirmed: confirmed.length, stated: stated.length, claims: confirmed.length + stated.length, statedSlugs: stated };
}
