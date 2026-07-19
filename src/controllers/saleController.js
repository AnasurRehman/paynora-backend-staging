import saleData from "../data/saleData.js";

const createSale = async (req, res) => {
  try {
    const { BranchID, EmployeeID } = req.user;
    const { customer, saleType, items, installment, guarantor } = req.body;

    // Basic Validation
    if (!customer || !saleType || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        Status: false,
        Message: "Incomplete Parameters",
      });
    }

    // Customer Validation
    if (
      !customer.name ||
      !customer.phone ||
      !customer.cnic ||
      !customer.address
    ) {
      return res.status(400).json({
        Status: false,
        Message: "Customer information is incomplete",
      });
    }

    // Installment Validation
    if (saleType === "INSTALLMENT") {
      if (!installment) {
        return res.status(400).json({
          Status: false,
          Message: "Installment details are required",
        });
      }

      if (installment.advancePaid == null) {
        return res.status(400).json({
          Status: false,
          Message: "Advance payment is required",
        });
      }

      if (installment.isCustomSchedule) {
        if (
          !Array.isArray(installment.schedule) ||
          installment.schedule.length === 0
        ) {
          return res.status(400).json({
            Status: false,
            Message: "Custom installment schedule is required",
          });
        }

        for (const schedule of installment.schedule) {
          if (
            !schedule.installmentNumber ||
            !schedule.dueDate ||
            schedule.amount == null
          ) {
            return res.status(400).json({
              Status: false,
              Message: "Invalid installment schedule",
            });
          }
        }

        // Keep values consistent
        installment.installmentCount = installment.schedule.length;
        installment.installmentAmount = null;
      } else {
        if (!installment.installmentCount || !installment.installmentAmount) {
          return res.status(400).json({
            Status: false,
            Message: "Installment count and installment amount are required",
          });
        }

        installment.schedule = null;
      }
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
      return res.status(201).json(result);
    }

    return res.status(400).json({
      Status: false,
      Message: result?.Message || "Failed to create sale",
    });
  } catch (error) {
    console.error("Failed to create sale:", error);

    return res.status(500).json({
      Status: false,
      Message: error.message || "Failed to create sale",
    });
  }
};

export default {
  createSale,
};
