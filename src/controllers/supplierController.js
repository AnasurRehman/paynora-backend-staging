import DataAccess from "../data/supplierData.js";

const getAllSuppliers = async (req, res) => {
  const result = await DataAccess.GetAllSuppliers(req);

  return res.status(200).json({
    Status: true,
    Data: result[0].suppliers.Data,
    Count: result[0].suppliers.Count,
    Message: "Suppliers fetched successfully",
  });
};

const createSupplier = async (req, res) => {
  try {
    const { Name, ContactName, Phone, BankAccount } = req.body;
    const { ClientID } = req.user;

    if (!Name || !ContactName || !Phone || !BankAccount) {
      return res
        .status(400)
        .json({ Message: "Please provide all required fields", Status: false });
    }

    const result = await DataAccess.CreateSupplier(
      Name,
      ContactName,
      Phone,
      BankAccount,
      ClientID,
    );
    if (result?.Status === true) {
      return res
        .status(201)
        .json({ Message: result.Message, Status: result.Status });
    }
    return res
      .status(400)
      .json({ Message: result.Message, Status: result.Status });
  } catch (error) {
    console.error("Error creating supplier:", error);
    return res.status(500).json({ Message: "Server error", Status: false });
  }
};

const updateSupplier = async (req, res) => {
  try {
    const { Name, ContactName, Phone, BankAccount } = req.body;
    const { ClientID } = req.user;
    const { supplierId } = req.params;

    if (!supplierId) {
      return res
        .status(400)
        .json({ Message: "Supplier ID is required", Status: false });
    }

    if (!Name || !ContactName || !Phone || !BankAccount) {
      return res
        .status(400)
        .json({ Message: "Please provide all required fields", Status: false });
    }

    const result = await DataAccess.UpdateSupplier(
      Name,
      ContactName,
      Phone,
      BankAccount,
      ClientID,
      supplierId,
    );
    if (result?.Status === true) {
      return res
        .status(200)
        .json({ Message: result.Message, Status: result.Status });
    }
    return res
      .status(400)
      .json({ Message: result.Message, Status: result.Status });
  } catch (error) {
    console.error("Error updating supplier:", error);
    return res.status(500).json({ Message: "Server error", Status: false });
  }
};

const getSupplierById = async (req, res) => {
  // Logic to get a supplier by ID
  const { supplierId } = req.params;

  if (!supplierId) {
    return res
      .status(400)
      .json({ Message: "Supplier ID is required", Status: false });
  }

  const result = await DataAccess.GetSupplierById(supplierId);

  if (result) {
    return res.status(200).json({
      Status: true,
      Data: result,
      Message: "Supplier fetched successfully",
    });
  }
  return res.status(400).json({
    Status: false,
    Message: "Supplier not found",
  });
};
const deleteSupplier = async (req, res) => {
  // Logic to delete a supplier
  try {
    const { supplierId } = req.params;

    if (!supplierId) {
      return res
        .status(400)
        .json({ Message: "Supplier ID is required", Status: false });
    }

    const result = await DataAccess.DeleteSupplier(supplierId);

    if (result?.Status === true) {
      return res.status(200).json({
        Status: result.Status,
        Message: result.Message,
      });
    }
    return res
      .status(400)
      .json({ Status: result.Status, Message: result.Message });
  } catch (error) {
    console.error("Error deleting supplier:", error);
    return res
      .status(500)
      .json({ Message: "Cannot delete supplier", Status: false });
  }
};

const changeSupplierStatus = async (req, res) => {
  try {
    // Logic to change supplier status
    const { supplierId } = req.params;
    const { Active } = req.body;

    if (!supplierId) {
      return res
        .status(400)
        .json({ Message: "Supplier ID is required", Status: false });
    }
    if (Active === undefined) {
      return res.status(400).json({
        Message: "Active status is required",
        Status: false,
      });
    }

    const result = await DataAccess.ChangeSupplierStatus(supplierId, Active);

    if (result?.Status === true) {
      return res.status(200).json({
        Status: result.Status,
        Message: result.Message,
      });
    }
    return res.status(400).json({
      Status: result.Status,
      Message: result.Message,
    });
  } catch (error) {
    console.error("Error changing supplier status:", error);
    return res.status(500).json({ Message: "Server error", Status: false });
  }
};

const getSupplierDetail = async (req, res) => {
  try {
    const { supplierId } = req.params;
    const { ClientID } = req.user;

    if (!supplierId) {
      return res
        .status(400)
        .json({ Message: "Supplier ID is required", Status: false });
    }

    const result = await DataAccess.GetSupplierLeder(supplierId, ClientID);

    if (result?.Status) {
      return res.status(200).json(result);
    } else {
      return res
        .status(400)
        .json({ Status: false, Message: "Error fetching supplier ledger" });
    }
  } catch (error) {
    console.error("Error fetching supplier ledger:", error);
    return res.status(500).json({ Message: "Server error", Status: false });
  }
};

const paySupplier = async (req, res) => {
  try {
    const { supplierId } = req.params;
    const { ClientID } = req.user;
    const { AccountId, Amount, Remarks } = req.body;

    if (!supplierId) {
      return res
        .status(400)
        .json({ Message: "Supplier ID is required", Status: false });
    }

    if (!AccountId || !Amount) {
      return res
        .status(400)
        .json({ Message: "Incomplete Parameters", Status: false });
    }

    const result = await DataAccess.PaySupplier(
      supplierId,
      ClientID,
      AccountId,
      Amount,
      Remarks,
    );

    if (result?.Status) {
      return res.status(200).json(result);
    } else {
      return res.status(400).json({ Status: false, Message: result?.Message });
    }
  } catch (error) {
    console.error("Error fetching supplier ledger:", error);
    return res.status(500).json({ Message: "Server error", Status: false });
  }
};

export default {
  getAllSuppliers,
  createSupplier,
  updateSupplier,
  getSupplierById,
  deleteSupplier,
  changeSupplierStatus,
  getSupplierDetail,
  paySupplier,
};
