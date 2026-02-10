import ExecuteQuery from "../utils/executeQuery.js";

const GetAllBranches = async (req) => {
  try {
    const { ClientID } = req.user;
    const {
      BranchName,
      City,
      State,
      ZipCode,
      Active,
      SortBy,
      SortOrder,
      Offset,
      Limit,
    } = req.query;
    const query = `SELECT get_all_branches($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) AS Branches`;
    const params = [
      ClientID,
      BranchName,
      City,
      State,
      ZipCode,
      Active,
      Limit,
      Offset,
      SortBy,
      SortOrder,
    ];
    const result = await ExecuteQuery(query, params);
    return result.rows;
    // [0]?.branchs;
  } catch (error) {
    console.error("Error fetching branches:", error);
    throw error;
  }
};

const CreateBranch = async (Name, Address, City, State, ZipCode, ClientID) => {
  try {
    const query = `SELECT create_branch($1, $2, $3, $4, $5, $6) AS CreateBranch`;
    const params = [ClientID, Name, Address, City, State, ZipCode];
    const result = await ExecuteQuery(query, params);
    return result.rows[0]?.createbranch;
  } catch (error) {
    console.error("Error creating branch:", error);
    throw error;
  }
};

const GetBranchById = async (branchId) => {
  try {
    const query = `SELECT * FROM "Branch" S WHERE S."BranchID" = $1`;
    const params = [branchId];
    const result = await ExecuteQuery(query, params);
    return result.rows[0];
  } catch (error) {
    console.error("Error fetching branch by ID:", error);
    throw error;
  }
};

const UpdateBranch = async (
  Name,
  Address,
  City,
  State,
  ZipCode,
  ClientID,
  BranchID,
) => {
  try {
    const query = `SELECT update_branch($1, $2, $3, $4, $5, $6, $7) AS UpdateBranch`;
    const params = [BranchID, ClientID, Name, Address, City, State, ZipCode];
    const result = await ExecuteQuery(query, params);
    return result.rows[0]?.updatebranch;
  } catch (error) {
    console.error("Error updating branch:", error);
    throw error;
  }
};

const DeleteBranch = async (branchId) => {
  try {
    const query = `DELETE FROM "Branch" S WHERE S."BranchID" = $1 RETURNING json_build_object('Message', 'Branch deleted successfully', 'Status', true) AS DeleteBranch`;
    const params = [branchId];
    const result = await ExecuteQuery(query, params);
    return result.rows[0]?.deletebranch;
  } catch (error) {
    console.error("Error deleting branch:", error);
    throw error;
  }
};

const ChangeBranchStatus = async (branchId, Active) => {
  try {
    const query = `UPDATE "Branch" SET "Active" = $1 WHERE "BranchID" = $2 RETURNING json_build_object('Message', 'Branch status updated successfully', 'Status', true) AS ChangeBranchStatus`;
    const params = [Active, branchId];
    const result = await ExecuteQuery(query, params);
    return result.rows[0]?.changebranchstatus;
  } catch (error) {
    console.error("Error changing branch status:", error);
    throw error;
  }
};

const GetBranchLedger = async (BranchID, ClientID) => {
  try {
    const query = `SELECT get_branch_ledger_with_balance($1, $2) AS LedgerData`;
    const params = [BranchID, ClientID];
    const result = await ExecuteQuery(query, params);
    return result.rows[0]?.ledgerdata;
  } catch (error) {
    console.error("Error fetching branch ledger:", error);
    throw error;
  }
};

const PayClient = async (ClientID, BranchID, Remarks, AccountId, Amount) => {
  try {
    const query = `SELECT transfer_branch_amount_to_client($1, $2, $3, $4, $5) AS TransferToClient`;
    const params = [BranchID, ClientID, AccountId, Amount, Remarks];
    const result = await ExecuteQuery(query, params);
    return result.rows[0]?.transfertoclient;
  } catch (error) {
    console.error("Error fetching branch ledger:", error);
    throw error;
  }
};

export default {
  GetAllBranches,
  CreateBranch,
  GetBranchById,
  UpdateBranch,
  DeleteBranch,
  ChangeBranchStatus,
  GetBranchLedger,
  PayClient,
};
