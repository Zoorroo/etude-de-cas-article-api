const ArticlesService = require("./articles.service");

class ArticlesController {
  async createArticle(req, res) {
    try {
      const { title, content, status } = req.body;
      const userId = req.user._id;
      
      const articleData = {
        title,
        content,
        status: status || "draft",
        user: userId
      };
      
      const article = await ArticlesService.createArticle(articleData);
      
      // Émission en temps réel
      if (req.app.io) {
        req.app.io.emit("article:created", article);
      }
      
      res.status(201).json({
        success: true,
        data: article
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  async updateArticle(req, res) {
    try {
      const { articleId } = req.params;
      const updateData = req.body;
      const userId = req.user._id;
      const userRole = req.user.role;
      
      const article = await ArticlesService.updateArticle(
        articleId,
        updateData,
        userId,
        userRole
      );
      
      // Émission en temps réel
      if (req.app.io) {
        req.app.io.emit("article:updated", article);
      }
      
      res.json({
        success: true,
        data: article
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  async deleteArticle(req, res) {
    try {
      const { articleId } = req.params;
      const userId = req.user._id;
      const userRole = req.user.role;
      
      const article = await ArticlesService.deleteArticle(
        articleId,
        userId,
        userRole
      );
      
      // Émission en temps réel
      if (req.app.io) {
        req.app.io.emit("article:deleted", { articleId });
      }
      
      res.json({
        success: true,
        data: article
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }
}

module.exports = new ArticlesController(); 