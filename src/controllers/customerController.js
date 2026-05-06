import customerData from "../data/customerData.js";

const getAllCustomers = async (req, res) => {
  try {
    const results = await customerData.GetAllCustomers(req);
    if (results.length > 0) {
      return res.status(200).json({
        Status: true,
        Data: results?.[0]?.customers?.Data,
        Count: results?.[0]?.customers?.Total,
        Message: "Customers fetched successfully",
      });
    } else {
      return res
        .status(400)
        .json({ Message: "Error fetching customers", Status: false });
    }
  } catch (error) {
    console.log("Error fetching customers:", error);
    return res.status(500).json({ Message: error.message, Status: false });
  }
};

const getCustomerById = async (req, res) => {
  try {
    const { customerId } = req.params;
    const customer = await customerData.GetCustomerById(customerId);
    if (customer) {
      res.status(200).json({
        Data: customer,
        Status: true,
        Message: "Customer fetched successfully",
      });
    } else {
      return res
        .status(400)
        .json({ Message: "Customer not found", Status: false });
    }
  } catch (error) {
    console.log("Error fetching customer by ID:", error);
    return res.status(500).json({ Message: error.message, Status: false });
  }
};

const payInstallment = async (req, res) => {
  try {
    const { customerId } = req.params;
    const { BranchID, EmployeeID } = req.user;
    const { amountPaid, installmentPlanId, PaidOn } = req.body;

    const result = await customerData.PayInstallment(
      customerId,
      BranchID,
      EmployeeID,
      amountPaid,
      installmentPlanId,
      PaidOn,
    );

    if (result) {
      res.status(200).json({
        Status: true,
        Message: "Installment paid successfully",
      });
    } else {
      return res
        .status(400)
        .json({ Message: "Installment not paid", Status: false });
    }
  } catch (error) {
    console.log("Installment not paid:", error);
    return res.status(500).json({ Message: error.message, Status: false });
  }
};

export default {
  getAllCustomers,
  getCustomerById,
  payInstallment,
};
