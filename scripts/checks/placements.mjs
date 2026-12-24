// Checks src/_data/placements.yml (every sponsored slot: homepage, reviews, rankings, finder, header menu).
// Rules live in src/_lib/placements.js. node scripts/checks/placements.mjs   (exits 1 on any issue)
import fs from "node:fs";
import path from "node:path";
import yaml from "js-yaml";
import { placementIssues, reviewPlacementIssues, heroPlacementIssues, rankingPlacementIssues, rankingListPlacementIssues, finderPlacementIssues, menuReviewsPlacementIssues, menuBlogPlacementIssues } from "../../src/_lib/placements.js";
import { articleIndex } from "../../src/_lib/article-index.js";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const load = (f) => yaml.load(fs.readFileSync(path.join(root, f), "utf8"));
const placements = load("src/_data/placements.yml") || [];
const rankings = load("src/_data/rankings.yml");
const home = load("src/_data/home.yml");
const providers = {};
for (const f of fs.readdirSync(path.join(root, "src/_data/providers")).filter((f) => f.endsWith(".yml")))
  providers[f.replace(/\.yml$/, "")] = load(`src/_data/providers/${f}`);

const categories = Object.fromEntries(fs.readdirSync(path.join(root, "src/_data/categories")).filter((x) => x.endsWith(".yml")).map((x) => [x, load(`src/_data/categories/${x}`)]));
if (!Array.isArray(placements)) { console.log("placements.yml must be a list"); process.exit(1); }
const issues = [...placementIssues(placements, { rankings, providers, useCases: home.use_cases }), ...reviewPlacementIssues(placements, { rankings, providers }), ...heroPlacementIssues(placements, { rankings, providers, hero: home.hero }), ...rankingPlacementIssues(placements, { rankings, providers }), ...rankingListPlacementIssues(placements, { rankings, providers, categories }), ...finderPlacementIssues(placements, { rankings, providers }),
  ...menuReviewsPlacementIssues(placements, { rankings, providers, mostRead: JSON.parse(fs.readFileSync(path.join(root, "src/_data/site.json"), "utf8")).v3.menu.reviews.mostRead }),
  ...menuBlogPlacementIssues(placements, { articles: articleIndex(path.join(root, "src")) })];
issues.forEach((m) => console.log(m));
console.log(`placements: ${placements.length} slot(s), ${issues.length} issue(s)`);
process.exit(issues.length ? 1 : 0);
