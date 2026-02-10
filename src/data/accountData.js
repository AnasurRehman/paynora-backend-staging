import ExecuteQuery from "../utils/executeQuery.js";

const GetAllAccounts = async (req) => {
  try {
    const { ClientID } = req.user;
    const {
      AccountName,
      AccountType,
      CreatedOn,
      Active,
      SortBy,
      SortOrder,
      Offset,
      Limit,
    } = req.query;
    const query = `SELECT get_all_accounts($1,$2,$3,$4,$5,$6,$7,$8,$9) AS Accounts`;
    const params = [
      ClientID,
      AccountName,
      AccountType,
      CreatedOn,
      Active,
      Limit,
      Offset,
      SortBy,
      SortOrder,
    ];
    const result = await ExecuteQuery(query, params);
    return result.rows;
  } catch (error) {
    console.log("Error fetching accounts:", error);
    throw error;
  }
};

const GetAccountById = async (AccountID) => {
  try {
    const query = `SELECT * FROM "ClientAccount" P WHERE P."ClientAccountID" = $1`;
    const result = await ExecuteQuery(query, [AccountID]);
    return result.rows[0];
  } catch (error) {
    console.log("Error fetching account by ID:", error);
    throw error;
  }
};

const CreateAccount = async (
  AccountName,
  AccountType,
  Balance,
  ClientID,
  CreatedBy,
) => {
  try {
    const query = `SELECT create_account($1, $2, $3, $4, $5) AS NewAccount`;
    const result = await ExecuteQuery(query, [
      AccountName,
      AccountType === 1 ? "Bank" : AccountType === 2 ? "Cash" : "Wallet",
      +Balance,
      ClientID,
      CreatedBy,
    ]);
    return result.rows[0]?.newaccount;
  } catch (error) {
    console.log("Error creating account:", error);
    throw error;
  }
};

const UpdateAccount = async (
  AccountID,
  AccountName,
  AccountType,
  Balance,
  ModifiedBy,
  ClientID,
) => {
  try {
    const query = `SELECT update_account($1, $2, $3, $4, $5, $6) AS UpdatedAccount`;
    const result = await ExecuteQuery(query, [
      AccountID,
      AccountName,
      AccountType,
      parseFloat(Balance),
      ModifiedBy,
      ClientID,
    ]);
    return result.rows[0]?.updatedaccount;
  } catch (error) {
    console.log("Error updating account:", error);
    throw error;
  }
};

const DeleteAccount = async (AccountID) => {
  try {
    const query = `DELETE FROM "ClientAccount" WHERE "ClientAccountID" = $1 RETURNING jsonb_build_object('Status', true, 'Message', 'Account deleted successfully') AS DeleteResult`;
    const result = await ExecuteQuery(query, [AccountID]);
    return result.rows[0]?.deleteresult;
  } catch (error) {
    console.log("Error deleting account:", error);
    throw error;
  }
};

const ChangeAccountStatus = async (AccountID, Active) => {
  try {
    const query = `UPDATE "ClientAccount" SET "Active" = $1 WHERE "ClientAccountID" = $2 RETURNING jsonb_build_object('Status', true, 'Message', 'Account status updated successfully') AS ChangeStatusResult`;
    const result = await ExecuteQuery(query, [Active ?? false, AccountID]);
    return result.rows[0]?.changestatusresult;
  } catch (error) {
    console.log("Error changing account status:", error);
    throw error;
  }
};

const GetAccountLeder = async (AccountID, ClientID) => {
  try {
    const query = `select get_client_account_ledger_with_balance($1, $2) AS LedgerData`;
    const params = [AccountID, ClientID];
    const result = await ExecuteQuery(query, params);
    return result.rows[0]?.ledgerdata;
  } catch (error) {
    console.error("Error fetching account ledger:", error);
    throw error;
  }
};

const DepositAmount = async (AccountID, Amount, ClientID) => {
  try {
    const query = `select deposit_amount($1, $2, $3) AS DepositAmount`;
    const params = [AccountID, Amount, ClientID];
    const result = await ExecuteQuery(query, params);
    return result.rows[0]?.depositamount;
  } catch (error) {
    console.error("Error depositing amount in account:", error);
    throw error;
  }
};

export default {
  GetAllAccounts,
  GetAccountById,
  CreateAccount,
  UpdateAccount,
  DeleteAccount,
  ChangeAccountStatus,
  GetAccountLeder,
  DepositAmount,
};
