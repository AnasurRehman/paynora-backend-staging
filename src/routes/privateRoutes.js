import { Router } from "express";
import authMiddleware from "../middleware/auth.js";
import supplierRoutes from "./supplierRoutes.js";
import purchaseOrderRoutes from "./purchaseOrderRoutes.js";
import productRoutes from "./productRoutes.js";
import accountRoutes from "./accountRoutes.js";
import saleRoutes from "./saleRoutes.js";
import customerRoutes from "./customerRoutes.js";
import branchRoutes from "./branchRoutes.js";
import brandRoutes from "./brandRoutes.js";
import categoryRoutes from "./categoryRoutes.js";

const router = Router();

router.use(authMiddleware);

//supplier routes
router.use("/suppliers", supplierRoutes);

//purchase order routes
router.use("/purchase-orders", purchaseOrderRoutes);

//products routes
router.use("/products", productRoutes);

//accounts routes
router.use("/accounts", accountRoutes);

//sale routes
router.use("/sale", saleRoutes);

//customer routes
router.use("/customers", customerRoutes);

//branch routes
router.use("/branches", branchRoutes);

router.use("/brand", brandRoutes);

router.use("/category", categoryRoutes);

export default router;
