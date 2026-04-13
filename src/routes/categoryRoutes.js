import express from "express";
import categoriesController from "../controllers/categoriesController.js";

const router = express.Router();

router.get("/", categoriesController.getAllCategories);
router.post("/", categoriesController.createCategory);
router.get("/:categoryId", categoriesController.getCategoryById);
router.put("/:categoryId", categoriesController.updateCategory);
router.delete("/:categoryId", categoriesController.deleteCategory);

export default router;
