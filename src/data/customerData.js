import ExecuteQuery from "../utils/executeQuery.js";

const GetAllCustomers = async (req) => {
  try {
    const { EmployeeID } = req.user;
    const { Search, CreatedOn, Limit, Offset, SortBy, SortOrder } = req.query;
    const query = `SELECT get_customers_with_balance($1,$2,$3,$4,$5,$6,$7) AS Customers`;
    const params = [
      EmployeeID,
      Search,
      CreatedOn,
      Limit,
      Offset,
      SortBy,
      SortOrder,
    ];
    const result = await ExecuteQuery(query, params);
    return result.rows;
  } catch (error) {
    console.log("Error fetching customers:", error);
    throw error;
  }
};

const GetCustomerById = async (CustomerID) => {
  try {
    const query = `SELECT get_customer_financial_summary($1)`;
    const result = await ExecuteQuery(query, [CustomerID]);
    return result.rows[0]?.get_customer_financial_summary;
  } catch (error) {
    console.log("Error fetching customer by ID:", error);
    throw error;
  }
};

const CreateCustomer = async (
  CustomerName,
  CustomerType,
  Balance,
  ClientID,
  CreatedBy,
) => {
  try {
    const query = `SELECT create_customer($1, $2, $3, $4, $5) AS NewCustomer`;
    const result = await ExecuteQuery(query, [
      CustomerName,
      CustomerType,
      +Balance,
      ClientID,
      CreatedBy,
    ]);
    return result.rows[0]?.newcustomer;
  } catch (error) {
    console.log("Error creating customer:", error);
    throw error;
  }
};

const UpdateCustomer = async (
  CustomerID,
  CustomerName,
  CustomerType,
  Balance,
  ModifiedBy,
  ClientID,
) => {
  try {
    const query = `SELECT update_customer($1, $2, $3, $4, $5, $6) AS UpdatedCustomer`;
    const result = await ExecuteQuery(query, [
      CustomerID,
      CustomerName,
      CustomerType,
      parseFloat(Balance),
      ModifiedBy,
      ClientID,
    ]);
    return result.rows[0]?.updatedcustomer;
  } catch (error) {
    console.log("Error updating customer:", error);
    throw error;
  }
};

const DeleteCustomer = async (CustomerID) => {
  try {
    const query = `DELETE FROM "ClientCustomer" WHERE "ClientCustomerID" = $1 RETURNING jsonb_build_object('Status', true, 'Message', 'Customer deleted successfully') AS DeleteResult`;
    const result = await ExecuteQuery(query, [CustomerID]);
    return result.rows[0]?.deleteresult;
  } catch (error) {
    console.log("Error deleting customer:", error);
    throw error;
  }
};

const ChangeCustomerStatus = async (CustomerID, Active) => {
  try {
    const query = `UPDATE "ClientCustomer" SET "Active" = $1 WHERE "ClientCustomerID" = $2 RETURNING jsonb_build_object('Status', true, 'Message', 'Customer status updated successfully') AS ChangeStatusResult`;
    const result = await ExecuteQuery(query, [Active ?? false, CustomerID]);
    return result.rows[0]?.changestatusresult;
  } catch (error) {
    console.log("Error changing customer status:", error);
    throw error;
  }
};

const PayInstallment = async (
  CustomerID,
  BranchID,
  EmployeeID,
  amountPaid,
  installmentPlanId,
  PaidOn,
) => {
  try {
    const query = `SELECT create_payment($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`;
    const params = [
      "IN",
      "CUSTOMER",
      CustomerID,
      amountPaid,
      "INSTALLMENT",
      installmentPlanId,
      "TILL",
      BranchID,
      EmployeeID,
      PaidOn || null,
    ];

    const result = await ExecuteQuery(query, params);
    return result;
  } catch (error) {
    console.log("Error adding installment:", error);
    throw error;
  }
};

export default {
  GetAllCustomers,
  GetCustomerById,
  CreateCustomer,
  UpdateCustomer,
  DeleteCustomer,
  ChangeCustomerStatus,
  PayInstallment,
};
