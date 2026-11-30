import { fraudAiMatrix } from "../_lib/fraud-ai-matrix.js";

// Figure data for the AI fraud detection guide: built from the Fraud Prevention ranking and the provider records.
export default {
  eleventyComputed: {
    fraudAi: (d) => fraudAiMatrix(d.rankings?.["fraud-prevention"], d.allProviders),
  },
};
