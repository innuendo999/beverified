// Provider submission page: the reviewed providers a claim can pick, with the domain the desk checks the
// work email against and the category whose questions step 3 shows. Read from the provider records only.
const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return ""; } };

export default {
  eleventyComputed: {
    sfProviders: (d) => {
      const map = d.submitForm?.from_primary || {};
      return Object.values(d.allProviders || {})
        .filter((p) => p && p.slug && p.name)
        .map((p) => ({
          slug: p.slug,
          name: p.name,
          domain: host(p.link?.url || p.website || ""),
          cat: map[p.primary_category] || "idv",
          checked: p.last_verified ? String(p.last_verified instanceof Date ? p.last_verified.toISOString() : p.last_verified).slice(0, 10) : "",
        }))
        .sort((a, b) => a.name.localeCompare(b.name));
    },
  },
};
