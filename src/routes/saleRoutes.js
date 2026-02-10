import { Router } from "express";
import saleController from "../controllers/saleController.js";

const router = Router();

router.post("/", saleController.createSale);

export default router;
