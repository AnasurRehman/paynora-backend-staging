import { Router } from "express";
import accountController from "../controllers/accountController.js";

const router = Router();

router.get("/", accountController.getAllAccounts);
router.post("/", accountController.createAccount);
router.get("/:accountId", accountController.getAccountById);
router.put("/:accountId", accountController.updateAccount);
router.delete("/:accountId", accountController.deleteAccount);
router.patch("/:accountId", accountController.changeAccountStatus);
router.get("/detail/:accountId", accountController.getAccountDetail);
router.put("/deposit/:accountId", accountController.depositAmount);

export default router;
