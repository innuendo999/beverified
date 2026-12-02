import { articleData } from "../_lib/article-data.js";
// Recaps (owner, 2026-12-02): special projects in the "Travel Rule, recapped" format.
// Text and tables are plain HTML from one data file; the story mode on top is an extra and never holds a fact the page lacks.
// Layout "recap.njk" is built after the owner approves the design canvas; until then the standard article layout is used.
// The provider finder (bottom right) would cover the story controls: off for the whole section (owner, 2026-12-02).
export default { ...articleData("recap"), hideFinder: true };
