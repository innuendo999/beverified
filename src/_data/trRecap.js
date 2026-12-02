import fs from "node:fs";
import yaml from "js-yaml";
import { buildTravelRuleRecap } from "../_lib/recap-travel-rule.js";
// Global copy of the Travel Rule recap build, for the CSV/JSON download templates (the page builds its own in 11tydata).
const read = (f) => yaml.load(fs.readFileSync(new URL(f, import.meta.url), "utf8"));
export default () => buildTravelRuleRecap(read("./travelRuleJurisdictions.yml"), read("./fatfAnnexA2026.yml"), "https://beverified.org", "/recap/crypto-travel-rule-by-country/");
