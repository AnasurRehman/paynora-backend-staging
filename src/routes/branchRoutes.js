import { Router } from "express";
import branchController from "../controllers/branchController.js";
const router = Router();

router.get("/", branchController.getAllBranches);
router.post("/", branchController.createBranch);
router.put("/:branchId", branchController.updateBranch);
router.get("/:branchId", branchController.getBranchById);
router.delete("/:branchId", branchController.deleteBranch);
router.patch("/:branchId", branchController.changeBranchStatus);
router.get("/detail/:branchId", branchController.getBranchDetail);
router.put("/pay-client/:branchId", branchController.payClient);

export default router;
