const request = require("supertest");
const { app } = require("../server");
const mongoose = require("mongoose");
const mockingoose = require("mockingoose");
const Article = require("../api/articles/articles.schema");
const User = require("../api/users/users.model");
const jwt = require("jsonwebtoken");
const config = require("../config");

describe("Articles API", () => {
  let mockUser;
  let mockArticle;
  let authToken;

  beforeEach(() => {
    // Mock de l'utilisateur
    mockUser = {
      _id: new mongoose.Types.ObjectId(),
      name: "Test User",
      email: "test@example.com",
      role: "admin",
      age: 25
    };

    // Mock de l'article
    mockArticle = {
      _id: new mongoose.Types.ObjectId(),
      title: "Test Article",
      content: "Test content",
      status: "draft",
      user: mockUser._id
    };

    // Créer un vrai token JWT
    authToken = jwt.sign({ userId: mockUser._id.toString() }, config.secretJwtToken);
    
    // Mock de l'authentification pour tous les tests
    mockingoose(User).toReturn(mockUser, "findById");
  });

  afterEach(() => {
    mockingoose.resetAll();
  });

  describe("POST /api/articles", () => {
    it("devrait créer un nouvel article", async () => {
      // Mock de l'authentification
      mockingoose(User).toReturn(mockUser, "findById");
      
      // Mock de la création d'article
      mockingoose(Article).toReturn(mockArticle, "save");

      const response = await request(app)
        .post("/api/articles")
        .set("x-access-token", authToken)
        .send({
          title: "Test Article",
          content: "Test content",
          status: "draft"
        });

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.title).toBe("Test Article");
    });

    it("devrait retourner une erreur 400 si les données sont invalides", async () => {
      mockingoose(User).toReturn(mockUser, "findById");
      mockingoose(Article).toReturn(new Error("Validation error"), "save");

      const response = await request(app)
        .post("/api/articles")
        .set("x-access-token", authToken)
        .send({
          title: "",
          content: ""
        });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });

  describe("PUT /api/articles/:articleId", () => {
    it("devrait mettre à jour un article existant pour un admin", async () => {
      const updatedArticle = { ...mockArticle, title: "Updated Title" };
      
      mockingoose(User).toReturn(mockUser, "findById");
      mockingoose(Article).toReturn(updatedArticle, "findByIdAndUpdate");

      const response = await request(app)
        .put(`/api/articles/${mockArticle._id}`)
        .set("x-access-token", authToken)
        .send({
          title: "Updated Title"
        });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.title).toBe("Updated Title");
    });

    it("devrait refuser la mise à jour pour un utilisateur non-admin", async () => {
      const nonAdminUser = { ...mockUser, role: "member" };
      
      mockingoose(User).toReturn(nonAdminUser, "findById");

      const response = await request(app)
        .put(`/api/articles/${mockArticle._id}`)
        .set("x-access-token", authToken)
        .send({
          title: "Updated Title"
        });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain("Accès refusé");
    });
  });

  describe("DELETE /api/articles/:articleId", () => {
    it("devrait supprimer un article existant pour un admin", async () => {
      mockingoose(User).toReturn(mockUser, "findById");
      mockingoose(Article).toReturn(mockArticle, "findByIdAndDelete");

      const response = await request(app)
        .delete(`/api/articles/${mockArticle._id}`)
        .set("x-access-token", authToken);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data._id).toBe(mockArticle._id.toString());
    });

    it("devrait refuser la suppression pour un utilisateur non-admin", async () => {
      const nonAdminUser = { ...mockUser, role: "member" };
      
      mockingoose(User).toReturn(nonAdminUser, "findById");

      const response = await request(app)
        .delete(`/api/articles/${mockArticle._id}`)
        .set("x-access-token", authToken);

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain("Accès refusé");
    });
  });
}); 