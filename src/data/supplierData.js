import ExecuteQuery from "../utils/executeQuery.js";

const GetAllSuppliers = async (req) => {
  try {
    const { ClientID } = req.user;
    const {
      SupplierName,
      ContactName,
      BankAccount,
      Phone,
      Active,
      SortBy,
      SortOrder,
      Offset,
      Limit,
    } = req.query;
    const query = `SELECT get_all_suppliers($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) AS Suppliers`;
    const params = [
      ClientID,
      SupplierName,
      BankAccount,
      ContactName,
      Phone,
      Active,
      Limit,
      Offset,
      SortBy,
      SortOrder,
    ];
    const result = await ExecuteQuery(query, params);
    return result.rows;
    // [0]?.suppliers;
  } catch (error) {
    console.error("Error fetching suppliers:", error);
    throw error;
  }
};

const CreateSupplier = async (
  Name,
  ContactName,
  Phone,
  BankAccount,
  ClientID,
) => {
  try {
    const query = `SELECT create_supplier($1, $2, $3, $4, $5) AS CreateSupplier`;
    const params = [ClientID, Name, ContactName, BankAccount, Phone];
    const result = await ExecuteQuery(query, params);
    return result.rows[0]?.createsupplier;
  } catch (error) {
    console.error("Error creating supplier:", error);
    throw error;
  }
};

const GetSupplierById = async (supplierId) => {
  try {
    const query = `SELECT * FROM "Supplier" S WHERE S."SupplierID" = $1`;
    const params = [supplierId];
    const result = await ExecuteQuery(query, params);
    return result.rows[0];
  } catch (error) {
    console.error("Error fetching supplier by ID:", error);
    throw error;
  }
};

const UpdateSupplier = async (
  Name,
  ContactName,
  Phone,
  BankAccount,
  ClientID,
  SupplierID,
) => {
  try {
    const query = `SELECT update_supplier($1, $2, $3, $4, $5, $6) AS UpdateSupplier`;
    const params = [
      SupplierID,
      ClientID,
      Name,
      ContactName,
      BankAccount,
      Phone,
    ];
    const result = await ExecuteQuery(query, params);
    return result.rows[0]?.updatesupplier;
  } catch (error) {
    console.error("Error updating supplier:", error);
    throw error;
  }
};

const DeleteSupplier = async (supplierId) => {
  try {
    const query = `DELETE FROM "Supplier" S WHERE S."SupplierID" = $1 RETURNING json_build_object('Message', 'Supplier deleted successfully', 'Status', true) AS DeleteSupplier`;
    const params = [supplierId];
    const result = await ExecuteQuery(query, params);
    return result.rows[0]?.deletesupplier;
  } catch (error) {
    console.error("Error deleting supplier:", error);
    throw error;
  }
};

const ChangeSupplierStatus = async (supplierId, Active) => {
  try {
    const query = `UPDATE "Supplier" SET "Active" = $1 WHERE "SupplierID" = $2 RETURNING json_build_object('Message', 'Supplier status updated successfully', 'Status', true) AS ChangeSupplierStatus`;
    const params = [Active, supplierId];
    const result = await ExecuteQuery(query, params);
    return result.rows[0]?.changesupplierstatus;
  } catch (error) {
    console.error("Error changing supplier status:", error);
    throw error;
  }
};

const GetSupplierLeder = async (SupplierID, ClientID) => {
  try {
    const query = `select get_supplier_ledger_with_balance($1, $2) AS LedgerData`;
    const params = [SupplierID, ClientID];
    const result = await ExecuteQuery(query, params);
    return result.rows[0]?.ledgerdata;
  } catch (error) {
    console.error("Error fetching supplier ledger:", error);
    throw error;
  }
};

const PaySupplier = async (
  supplierId,
  ClientID,
  AccountId,
  Amount,
  Remarks,
) => {
  try {
    const query = `select pay_supplier_from_client_account($1, $2, $3, $4, $5, $6) AS PaySupplier`;
    const params = [supplierId, ClientID, AccountId, Amount, ClientID, Remarks];
    const result = await ExecuteQuery(query, params);
    return result.rows[0]?.paysupplier;
  } catch (error) {
    console.error("Error pay supplier:", error);
    throw error;
  }
};

export default {
  GetAllSuppliers,
  CreateSupplier,
  GetSupplierById,
  UpdateSupplier,
  DeleteSupplier,
  ChangeSupplierStatus,
  GetSupplierLeder,
  PaySupplier,
};
