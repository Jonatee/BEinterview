const {
  getAllLocalNews,
  getLocalNewsById,
  createNews,
  deleteNews,
  getNewsByTag,
  registerView,
  getViewStatistics,
  addReaction,
  getReactionSummary,
} = require("../services/newsService");
const {
  fetchExternalNews,
  getExternalNewsById,
} = require("../services/externalNewsService");

function parseCommaSeparatedInput(value) {
  if (Array.isArray(value)) {
    return value;
  }

  if (typeof value !== "string") {
    return [];
  }

  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function parsePositiveInteger(value, fallbackValue) {
  const parsedValue = Number.parseInt(value, 10);

  if (Number.isNaN(parsedValue) || parsedValue < 1) {
    return fallbackValue;
  }

  return parsedValue;
}

function getItemDateValue(item) {
  const rawDate = item.createdAt || item.publishedAt;
  const dateValue = rawDate ? new Date(rawDate).getTime() : 0;
  return Number.isNaN(dateValue) ? 0 : dateValue;
}

async function getAllNews(req, res, next) {
  try {
    const localNews = await getAllLocalNews();
    const externalNews = await fetchExternalNews();

    if (req.query.page || req.query.limit) {
      const page = parsePositiveInteger(req.query.page, 1);
      const limit = parsePositiveInteger(req.query.limit, 3);
      const combinedNews = [...localNews, ...externalNews].sort(
        (leftItem, rightItem) => getItemDateValue(rightItem) - getItemDateValue(leftItem)
      );
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const items = combinedNews.slice(startIndex, endIndex);

      return res.json({
        items,
        page,
        limit,
        total: combinedNews.length,
        hasMore: endIndex < combinedNews.length,
      });
    }

    res.json({
      externalNews,
      localNews,
    });
  } catch (error) {
    next(error);
  }
}

async function getLocalNews(req, res, next) {
  try {
    const item = await getLocalNewsById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: "News not found" });
    }

    res.json(item);
  } catch (error) {
    next(error);
  }
}

async function getExternalNews(req, res, next) {
  try {
    const items = await fetchExternalNews();
    res.json(items);
  } catch (error) {
    next(error);
  }
}

async function getExternalNewsDetail(req, res, next) {
  try {
    const item = getExternalNewsById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: "External news not found in cache" });
    }

    res.json(item);
  } catch (error) {
    next(error);
  }
}

async function createLocalNews(req, res, next) {
  try {
    const { title, text, pictures, tags } = req.body;

    if (!title || !text) {
      return res.status(400).json({ message: "Title and text are required" });
    }

    const createdNews = await createNews({
      title,
      text,
      pictures: parseCommaSeparatedInput(pictures),
      tags: parseCommaSeparatedInput(tags),
    });

    res.status(201).json(createdNews);
  } catch (error) {
    next(error);
  }
}

async function deleteLocalNews(req, res, next) {
  try {
    const deleted = await deleteNews(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "News not found" });
    }

    res.json({ message: "News deleted successfully" });
  } catch (error) {
    next(error);
  }
}

async function getNewsForTag(req, res, next) {
  try {
    const items = await getNewsByTag(req.params.tagName);
    res.json(items);
  } catch (error) {
    next(error);
  }
}

async function createView(req, res, next) {
  try {
    const { sourceType, sourceId, title } = req.body;

    if (!sourceType || !sourceId || !title) {
      return res.status(400).json({ message: "sourceType, sourceId and title are required" });
    }

    await registerView({ sourceType, sourceId, title });
    res.status(201).json({ message: "View saved" });
  } catch (error) {
    next(error);
  }
}

async function getStatistics(req, res, next) {
  try {
    const items = await getViewStatistics();
    res.json(items);
  } catch (error) {
    next(error);
  }
}

async function createReaction(req, res, next) {
  try {
    const { sourceType, sourceId } = req.params;
    const { type, title } = req.body;

    if (!type || !["like", "dislike"].includes(type)) {
      return res.status(400).json({ message: "Reaction type must be like or dislike" });
    }

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    const summary = await addReaction({
      sourceType,
      sourceId,
      title,
      type,
    });

    res.status(201).json(summary);
  } catch (error) {
    next(error);
  }
}

async function getReactions(req, res, next) {
  try {
    const { sourceType, sourceId } = req.params;
    const summary = await getReactionSummary(sourceType, sourceId);
    res.json(summary);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getAllNews,
  getLocalNews,
  getExternalNews,
  getExternalNewsDetail,
  createLocalNews,
  deleteLocalNews,
  getNewsForTag,
  createView,
  getStatistics,
  createReaction,
  getReactions,
};
