import { Router } from "express";
import supplierController from "../controllers/supplierController.js";
const router = Router();

router.get("/", supplierController.getAllSuppliers);
router.post("/", supplierController.createSupplier);
router.put("/:supplierId", supplierController.updateSupplier);
router.get("/:supplierId", supplierController.getSupplierById);
router.delete("/:supplierId", supplierController.deleteSupplier);
router.patch("/:supplierId", supplierController.changeSupplierStatus);
router.get("/detail/:supplierId", supplierController.getSupplierDetail);
router.put("/pay-supplier/:supplierId", supplierController.paySupplier);

export default router;
