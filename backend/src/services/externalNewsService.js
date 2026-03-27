const axios = require("axios");
const { mapExternalArticle } = require("../utils/externalNews");

let externalNewsCache = [];

async function fetchExternalNews() {
  const apiKey = process.env.NEWS_API_KEY;
  const apiUrl =
    process.env.NEWS_API_URL ||
    "https://newsdata.io/api/1/latest?language=en&size=10&removeduplicate=1&image=1";

  if (!apiKey) {
    return [];
  }

  const separator = apiUrl.includes("?") ? "&" : "?";
  const requestUrl = `${apiUrl}${separator}apikey=${encodeURIComponent(apiKey)}`;
  const response = await axios.get(requestUrl);

  const articles = Array.isArray(response.data.results) ? response.data.results : [];
  externalNewsCache = articles.map(mapExternalArticle);
  return externalNewsCache;
}

function getExternalNewsById(id) {
  return externalNewsCache.find((item) => item.id === id) || null;
}

module.exports = {
  fetchExternalNews,
  getExternalNewsById,
};
