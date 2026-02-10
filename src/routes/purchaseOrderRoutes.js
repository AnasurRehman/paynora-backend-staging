import { Router } from "express";
import purchaseOrderController from "../controllers/purchaseOrderController.js";

const router = Router();

router.get("/", purchaseOrderController.getAllPurchaseOrders);
router.post("/", purchaseOrderController.createPurchaseOrder);
router.get("/:purchaseOrderId", purchaseOrderController.getPurchaseOrderById);
router.put("/:purchaseOrderId", purchaseOrderController.updatePurchaseOrder);
router.patch("/:purchaseOrderId", purchaseOrderController.receivePurchaseOrder);

router.put(
  "/receive/:purchaseOrderId",
  purchaseOrderController.receivePurchaseOrder
);

export default router;
