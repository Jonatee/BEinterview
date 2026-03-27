function createExternalId(article) {
  const rawValue = article.article_id || article.link || `${article.title || ""}-${article.pubDate || ""}`;
  return Buffer.from(rawValue).toString("base64").replace(/[=+/]/g, "").slice(0, 24);
}

function normalizeTags(article) {
  const tags = [];

  if (Array.isArray(article.category)) {
    tags.push(...article.category.filter(Boolean));
  }

  if (Array.isArray(article.ai_tag)) {
    tags.push(...article.ai_tag.filter(Boolean));
  }

  if (article.source_name) {
    tags.push(article.source_name);
  }

  if (!tags.length) {
    tags.push("General");
  }

  return [...new Set(tags)];
}

function mapExternalArticle(article) {
  return {
    id: createExternalId(article),
    sourceType: "external",
    title: article.title || "No title",
    text: article.content || article.description || "No text available.",
    pictures: article.image_url ? [article.image_url] : [],
    tags: normalizeTags(article),
    url: article.link || "",
    author: Array.isArray(article.creator) ? article.creator.join(", ") : article.creator || "Unknown author",
    publishedAt: article.pubDate || null,
    description: article.description || "",
  };
}

module.exports = {
  mapExternalArticle,
};
