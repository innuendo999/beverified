// Search by provider name (header menu and homepage): every published review, with former names.
export const providerLookup = (providers) => Object.values(providers).filter((p) => p.status === "published")
  .sort((x, y) => x.name.localeCompare(y.name))
  .map((p) => ({ n: p.name, a: [].concat(p.alternate_names || []).join(" "), u: `/providers/${p.slug}/` }));
