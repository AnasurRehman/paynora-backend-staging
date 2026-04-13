import express from "express";
import brandController from "../controllers/brandController.js";

const router = express.Router();

router.get("/", brandController.getAllBrands);
router.post("/", brandController.createBrand);
router.get("/:brandId", brandController.getBrandById);
router.put("/:brandId", brandController.updateBrand);
router.delete("/:brandId", brandController.deleteBrand);

export default router;
