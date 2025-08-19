const express = require("express");
const router = express.Router();
const ArticlesController = require("./articles.controller");
const authMiddleware = require("../../middlewares/auth");

// Route protégée par authentification
router.post("/", authMiddleware, ArticlesController.createArticle);
router.put("/:articleId", authMiddleware, ArticlesController.updateArticle);
router.delete("/:articleId", authMiddleware, ArticlesController.deleteArticle);

module.exports = router; 