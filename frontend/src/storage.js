const EXTERNAL_NEWS_STORAGE_KEY = "external-news-cache";

export function saveExternalNews(items) {
  const existingItems = readExternalNews();
  const itemsById = new Map();

  [...existingItems, ...items].forEach((item) => {
    itemsById.set(item.id, item);
  });

  localStorage.setItem(EXTERNAL_NEWS_STORAGE_KEY, JSON.stringify([...itemsById.values()]));
}

export function readExternalNews() {
  const rawValue = localStorage.getItem(EXTERNAL_NEWS_STORAGE_KEY);

  if (!rawValue) {
    return [];
  }

  try {
    return JSON.parse(rawValue);
  } catch (error) {
    return [];
  }
}
