const Article = require("./articles.schema");

class ArticlesService {
  async createArticle(articleData) {
    try {
      const article = new Article(articleData);
      return await article.save();
    } catch (error) {
      throw error;
    }
  }

  async updateArticle(articleId, updateData, userId, userRole) {
    try {
      if (userRole !== "admin") {
        throw new Error("Accès refusé : rôle admin requis");
      }
      
      const article = await Article.findByIdAndUpdate(
        articleId,
        updateData,
        { new: true, runValidators: true }
      );
      
      if (!article) {
        throw new Error("Article non trouvé");
      }
      
      return article;
    } catch (error) {
      throw error;
    }
  }

  async deleteArticle(articleId, userId, userRole) {
    try {
      if (userRole !== "admin") {
        throw new Error("Accès refusé : rôle admin requis");
      }
      
      const article = await Article.findByIdAndDelete(articleId);
      
      if (!article) {
        throw new Error("Article non trouvé");
      }
      
      return article;
    } catch (error) {
      throw error;
    }
  }

  async getArticlesByUser(userId) {
    try {
      return await Article.find({ user: userId }).populate({
        path: "user",
        select: "-password"
      });
    } catch (error) {
      throw error;
    }
  }
}

module.exports = new ArticlesService(); 