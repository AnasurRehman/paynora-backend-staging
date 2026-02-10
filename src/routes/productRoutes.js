import { Router } from "express";
import productController from "../controllers/productController.js";

const router = Router();

router.get("/", productController.getAllProducts);
router.post("/", productController.createProduct);
router.get("/:productId", productController.getProductById);
router.put("/:productId", productController.updateProduct);
router.delete("/:productId", productController.deleteProduct);
router.patch("/:productId", productController.changeProductStatus);

export default router;
