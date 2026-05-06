import saleData from "../data/saleData.js";

const createSale = async (req, res) => {
  try {
    const { BranchID, EmployeeID } = req.user;
    const { customer, saleType, items, installment, guarantor } = req.body;

    if (!customer || !saleType || !items || items.length === 0) {
      return res
        .status(400)
        .json({ Status: false, Message: "Incomplete Parameters" });
    }

    const fullName =
      `${req.user?.FirstName || ""} ${req.user?.LastName || ""}`.trim() ||
      req.user?.name ||
      "System";

    const result = await saleData.CreateSale(
      customer,
      BranchID,
      EmployeeID,
      saleType,
      items,
      installment,
      guarantor,
      fullName,
    );

    if (result?.Status) {
      return res.status(201).json({
        Status: result.Status,
        Message: "Sale created successfully",
        SaleId: result.SalesOrderID,
      });
    } else {
      return res
        .status(400)
        .json({ Message: "Failed to create sale", Status: false });
    }
  } catch (error) {
    console.error("Failed to create sale:", error);
    return res
      .status(400)
      .json({ Status: false, Message: "Failed to create sale" });
  }
};

export default {
  createSale,
};
