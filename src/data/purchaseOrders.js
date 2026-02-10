import ExecuteQuery from "../utils/executeQuery.js";

const GetAllPurchaseOrders = async (req) => {
  try {
    const { EmployeeID } = req.user;
    const {
      SupplierName,
      OrderDate,
      ExpectedDate,
      ReceivedDate,
      Status,
      SortBy,
      SortOrder,
      Offset,
      Limit,
    } = req.query;
    const query = `SELECT get_all_purchase_orders($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) AS PurchaseOrders`;
    const params = [
      EmployeeID,
      SupplierName,
      OrderDate,
      ExpectedDate,
      ReceivedDate,
      Status,
      SortBy,
      SortOrder,
      Offset,
      Limit,
    ];
    const result = await ExecuteQuery(query, params);
    return result.rows;
  } catch (error) {
    console.error("Error fetching purchase orders:", error);
    return { Status: false, Message: "Error fetching purchase orders" };
  }
};

const CreatePurchaseOrder = async (
  EmployeeID,
  SupplierID,
  ExpectedDate,
  TotalAmount,
  OrderDetails
) => {
  try {
    const query = `SELECT create_purchase_order($1, $2, $3, $4, $5) AS PurchaseOrderResult`;
    const params = [
      SupplierID,
      EmployeeID,
      ExpectedDate,
      TotalAmount,
      JSON.stringify(OrderDetails),
    ];
    const result = await ExecuteQuery(query, params);
    return result.rows[0]?.purchaseorderresult;
  } catch (error) {
    console.error("Error creating purchase orders:", error);
    return { Status: false, Message: "Error creating purchase orders" };
  }
};

const GetPurchaseOrderById = async (purchaseOrderId) => {
  try {
    const query = `SELECT get_purchase_order_by_id($1) AS PurchaseOrder`;
    const params = [purchaseOrderId];
    const result = await ExecuteQuery(query, params);
    return result.rows[0]?.purchaseorder;
  } catch (error) {
    console.error("Error fetching purchase order:", error);
    return { Status: false, Message: "Error fetching purchase order" };
  }
};

const UpdatePurchaseOrderStatus = async (purchaseOrderId, status) => {
  try {
    const query = `SELECT update_purchase_order_status($1, $2) AS UpdateStatus`;
    const params = [purchaseOrderId, status];
    const result = await ExecuteQuery(query, params);
    return result.rows[0]?.updatestatus;
  } catch (error) {
    console.error("Error updating purchase order status:", error);
    return { Status: false, Message: "Error updating purchase order status" };
  }
};

const ReceivePurchaseOrder = async (
  ClientID,
  EmployeeID,
  PurchaseOrderId,
  OrderDetails,
  SupplierID,
  BranchID
) => {
  try {
    const query =
      "SELECT receive_purchase_order($1,$2,$3,$4,$5,$6) AS ReceivedOrder";
    const params = [
      PurchaseOrderId,
      EmployeeID,
      ClientID,
      JSON.stringify(OrderDetails),
      SupplierID,
      BranchID,
    ];
    const result = await ExecuteQuery(query, params);
    return result.rows[0]?.receivedorder;
  } catch (error) {
    console.error("Error receiving purchase order:", error);
    return { Status: false, Message: "Error receiving purchase order" };
  }
};

export default {
  GetAllPurchaseOrders,
  CreatePurchaseOrder,
  GetPurchaseOrderById,
  UpdatePurchaseOrderStatus,
  ReceivePurchaseOrder,
};
