import { Router } from "express";
import customerController from "../controllers/customerController.js";

const router = Router();

router.get("/", customerController.getAllCustomers);
// router.post("/", customerController.createCustomer);
router.get("/:customerId", customerController.getCustomerById);
router.put("/:customerId", customerController.payInstallment);
// router.delete("/:customerId", customerController.deleteCustomer);
// router.patch("/:customerId", customerController.changeCustomerStatus);

export default router;
