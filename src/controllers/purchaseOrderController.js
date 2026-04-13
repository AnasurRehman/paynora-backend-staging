import purchaseOrderData from "../data/purchaseOrders.js";

const getAllPurchaseOrders = async (req, res) => {
  try {
    const results = await purchaseOrderData.GetAllPurchaseOrders(req);
    if (results.length > 0) {
      return res.status(200).json({
        Status: true,
        Data: results?.[0]?.purchaseorders?.Data,
        Count: results?.[0]?.purchaseorders?.Count,
        Message: "Purchase order fetched successfully",
      });
    } else {
      res
        .status(400)
        .json({ Message: "Error fetching purchase orders", Status: false });
    }
  } catch (error) {
    console.log("Error fetching purchase orders:", error);
    res.status(500).json({ Message: error.message, Status: false });
  }
};

const createPurchaseOrder = async (req, res) => {
  // Logic to create a new purchase order
  try {
    const { EmployeeID } = req.user;
    const { SupplierID, ExpectedDate, TotalAmount, OrderDetails } = req.body;

    const result = await purchaseOrderData.CreatePurchaseOrder(
      EmployeeID,
      SupplierID,
      ExpectedDate,
      TotalAmount,
      OrderDetails,
    );

    if (result?.Status) {
      return res.status(201).json({
        Data: result.Data,
        Status: true,
        PurchaseOrderID: result.PurchaseOrderID,
        Message: result.Message,
      });
    } else {
      res.status(400).json({ Message: result.Message, Status: false });
    }
  } catch (error) {
    console.log("Error fetching purchase orders:", error);
    res.status(500).json({ Message: error.message, Status: false });
  }
};

const getPurchaseOrderById = async (req, res) => {
  try {
    // Logic to get a purchase order by ID
    const { purchaseOrderId } = req.params;
    if (!purchaseOrderId) {
      return res
        .status(400)
        .json({ Message: "Purchase Order ID is required", Status: false });
    }
    const result =
      await purchaseOrderData.GetPurchaseOrderById(purchaseOrderId);
    if (result?.Status) {
      return res.status(200).json({
        Data: result.Data,
        Status: true,
        Message: result.Message,
      });
    } else {
      res.status(400).json({ Message: result.Message, Status: false });
    }
  } catch (error) {
    console.log("Error fetching purchase order:", error);
    res.status(500).json({ Message: error.message, Status: false });
  }
};

const updatePurchaseOrder = async (req, res) => {
  // Logic to update a purchase order
  const { PurchaseOrderId } = req.params;
  const { Status } = req.body;
  if (!PurchaseOrderId || !Status) {
    return res.status(400).json({
      Message: "Purchase Order ID and Status are required",
      Status: false,
    });
  }
  const result = await purchaseOrderData.UpdatePurchaseOrderStatus(
    PurchaseOrderId,
    Status,
  );
  if (result?.Status) {
    return res.status(200).json({
      Data: result.Data,
      Status: true,
      Message: result.Message,
    });
  } else {
    res.status(400).json({ Message: result.Message, Status: false });
  }
};

const receivePurchaseOrder = async (req, res) => {
  try {
    const { purchaseOrderId } = req.params;
    const { ClientID, EmployeeID, BranchID } = req.user;
    const { OrderDetails, SupplierID } = req.body;

    if (!purchaseOrderId || !OrderDetails) {
      return res.status(400).json({
        Message: "Purchase Order ID and Received Items are required",
        Status: false,
      });
    }
    const result = await purchaseOrderData.ReceivePurchaseOrder(
      ClientID,
      EmployeeID,
      purchaseOrderId,
      OrderDetails,
      SupplierID,
      BranchID,
    );
    if (result?.Status) {
      return res.status(200).json({
        Status: true,
        Message: result.Message,
      });
    } else {
      res.status(400).json({ Message: result.Message, Status: false });
    }
  } catch (error) {
    console.log("Error receiving purchase order:", error);
    res.status(500).json({ Message: error.message, Status: false });
  }
};

export default {
  getAllPurchaseOrders,
  createPurchaseOrder,
  getPurchaseOrderById,
  updatePurchaseOrder,
  receivePurchaseOrder,
};
