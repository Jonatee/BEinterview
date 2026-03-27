const express = require("express");
const {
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
} = require("../controllers/newsController");

const router = express.Router();

router.get("/news", getAllNews);
router.get("/news/local/:id", getLocalNews);
router.post("/news", createLocalNews);
router.delete("/news/:id", deleteLocalNews);
router.get("/news/tag/:tagName", getNewsForTag);

router.get("/external-news", getExternalNews);
router.get("/external-news/:id", getExternalNewsDetail);

router.post("/views", createView);
router.get("/statistics/views", getStatistics);

router.get("/reactions/:sourceType/:sourceId", getReactions);
router.post("/news/:sourceType/:sourceId/react", createReaction);

module.exports = router;
