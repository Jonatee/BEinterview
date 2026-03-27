const { Op, fn, col } = require("sequelize");
const { News, Tag, Picture, View, Reaction } = require("../models");

async function formatLocalNews(newsItem) {
  return {
    id: String(newsItem.id),
    sourceType: "local",
    title: newsItem.title,
    text: newsItem.text,
    pictures: newsItem.pictures.map((picture) => picture.url),
    tags: newsItem.tags.map((tag) => tag.name),
    createdAt: newsItem.createdAt,
  };
}

async function getAllLocalNews() {
  const items = await News.findAll({
    include: [
      { model: Tag, as: "tags", through: { attributes: [] } },
      { model: Picture, as: "pictures" },
    ],
    order: [["createdAt", "DESC"]],
  });

  return Promise.all(items.map(formatLocalNews));
}

async function getLocalNewsById(id) {
  const item = await News.findByPk(id, {
    include: [
      { model: Tag, as: "tags", through: { attributes: [] } },
      { model: Picture, as: "pictures" },
    ],
  });

  if (!item) {
    return null;
  }

  return formatLocalNews(item);
}

async function createTags(tagNames) {
  const cleanTagNames = [...new Set(tagNames.map((tag) => tag.trim()).filter(Boolean))];
  const tags = [];

  for (const name of cleanTagNames) {
    const [tag] = await Tag.findOrCreate({ where: { name } });
    tags.push(tag);
  }

  return tags;
}

async function createNews(payload) {
  const { title, text, pictures, tags } = payload;
  const newsItem = await News.create({ title, text });

  if (Array.isArray(pictures) && pictures.length) {
    await Picture.bulkCreate(
      pictures.filter(Boolean).map((url) => ({
        url,
        newsId: newsItem.id,
      }))
    );
  }

  const relatedTags = await createTags(Array.isArray(tags) ? tags : []);
  await newsItem.setTags(relatedTags);

  return getLocalNewsById(newsItem.id);
}

async function deleteNews(id) {
  const deletedCount = await News.destroy({ where: { id } });
  return deletedCount > 0;
}

async function getNewsByTag(tagName) {
  const items = await News.findAll({
    include: [
      {
        model: Tag,
        as: "tags",
        where: {
          name: {
            [Op.eq]: tagName,
          },
        },
        through: { attributes: [] },
      },
      { model: Picture, as: "pictures" },
    ],
    order: [["createdAt", "DESC"]],
  });

  return Promise.all(items.map(formatLocalNews));
}

async function registerView({ sourceType, sourceId, title }) {
  await View.create({ sourceType, sourceId, title });
}

async function getViewStatistics() {
  const items = await View.findAll({
    attributes: [
      "sourceType",
      "sourceId",
      "title",
      [fn("COUNT", col("id")), "views"],
    ],
    group: ["sourceType", "sourceId", "title"],
    order: [[fn("COUNT", col("id")), "DESC"]],
  });

  return items.map((item) => ({
    sourceType: item.sourceType,
    sourceId: item.sourceId,
    title: item.title,
    views: Number(item.get("views")),
  }));
}

async function addReaction({ sourceType, sourceId, title, type }) {
  await Reaction.create({ sourceType, sourceId, title, type });
  return getReactionSummary(sourceType, sourceId);
}

async function getReactionSummary(sourceType, sourceId) {
  const items = await Reaction.findAll({
    where: { sourceType, sourceId },
    attributes: ["type", [fn("COUNT", col("id")), "count"]],
    group: ["type"],
  });

  const summary = {
    likes: 0,
    dislikes: 0,
  };

  items.forEach((item) => {
    if (item.type === "like") {
      summary.likes = Number(item.get("count"));
    }
    if (item.type === "dislike") {
      summary.dislikes = Number(item.get("count"));
    }
  });

  return summary;
}

module.exports = {
  getAllLocalNews,
  getLocalNewsById,
  createNews,
  deleteNews,
  getNewsByTag,
  registerView,
  getViewStatistics,
  addReaction,
  getReactionSummary,
};
