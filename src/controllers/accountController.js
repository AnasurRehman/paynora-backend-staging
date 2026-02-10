import accountData from "../data/accountData.js";

const getAllAccounts = async (req, res) => {
  try {
    const results = await accountData.GetAllAccounts(req);
    if (results.length > 0) {
      return res.status(200).json({
        Status: true,
        Data: results?.[0]?.accounts?.Data,
        Count: results?.[0]?.accounts?.Count,
        Message: "Accounts fetched successfully",
      });
    } else {
      return res
        .status(400)
        .json({ Message: "Error fetching accounts", Status: false });
    }
  } catch (error) {
    console.log("Error fetching accounts:", error);
    return res.status(500).json({ Message: error.message, Status: false });
  }
};

const createAccount = async (req, res) => {
  // Logic to create a new account
  const { ClientID, Name: CreatedBy } = req.user;
  const { AccountName, AccountType, Balance } = req.body;

  if (!AccountName) {
    return res.status(400).json({ Message: "Name is required", Status: false });
  }

  try {
    const newAccount = await accountData.CreateAccount(
      AccountName,
      AccountType,
      Balance,
      ClientID,
      CreatedBy,
    );

    if (newAccount?.Status) {
      return res.status(201).json({
        Status: newAccount.Status,
        Message: newAccount.Message,
      });
    } else {
      return res
        .status(400)
        .json({ Message: newAccount.Message, Status: false });
    }
  } catch (error) {
    console.log("Error creating account:", error);
    return res.status(500).json({ Message: error.message, Status: false });
  }
};

const getAccountById = async (req, res) => {
  try {
    const { accountId } = req.params;
    const account = await accountData.GetAccountById(accountId);
    if (account) {
      res.status(200).json({
        Data: account,
        Status: true,
        Message: "Account fetched successfully",
      });
    } else {
      return res
        .status(400)
        .json({ Message: "Account not found", Status: false });
    }
  } catch (error) {
    console.log("Error fetching account by ID:", error);
    return res.status(500).json({ Message: error.message, Status: false });
  }
};

const updateAccount = async (req, res) => {
  const { ClientID, Name: ModifiedBy } = req.user;
  const { accountId } = req.params;
  const { AccountName, AccountType, Balance } = req.body;

  if (!accountId) {
    return res
      .status(400)
      .json({ Message: "Account ID is required", Status: false });
  }

  if (!AccountName) {
    return res
      .status(400)
      .json({ Message: "Account Name is required", Status: false });
  }

  try {
    const updatedAccount = await accountData.UpdateAccount(
      accountId,
      AccountName,
      AccountType,
      Balance,
      ModifiedBy,
      ClientID,
    );

    if (updatedAccount?.Status) {
      return res.status(200).json({
        Status: updatedAccount.Status,
        Message: updatedAccount.Message,
      });
    } else {
      return res
        .status(400)
        .json({ Message: updatedAccount.Message, Status: false });
    }
  } catch (error) {
    console.log("Error updating account:", error);
    return res.status(500).json({ Message: error.message, Status: false });
  }
};

const deleteAccount = async (req, res) => {
  try {
    const { accountId } = req.params;
    if (!accountId) {
      return res
        .status(400)
        .json({ Message: "Account Id is required", Status: false });
    }

    const result = await accountData.DeleteAccount(accountId);
    if (result.Status) {
      return res.status(200).json(result);
    }
  } catch (error) {
    console.log("Failed to delete account: ", error);
    return res
      .status(500)
      .json({ Status: false, Message: "Failed to delete account" });
  }
};

const changeAccountStatus = async (req, res) => {
  try {
    const { accountId } = req.params;
    const { Active } = req.body;
    if (!accountId) {
      return res
        .status(400)
        .json({ Message: "Account Id is required", Status: false });
    }

    const result = await accountData.ChangeAccountStatus(accountId, Active);

    if (result.Status) {
      return res.status(200).json(result);
    }
  } catch (error) {
    console.log("Failed to change account status: ", error);
    return res
      .status(500)
      .json({ Status: false, Message: "Failed to change account status" });
  }
};

const getAccountDetail = async (req, res) => {
  try {
    const { accountId } = req.params;
    const { ClientID } = req.user;

    if (!accountId) {
      return res
        .status(400)
        .json({ Message: "Account ID is required", Status: false });
    }

    const result = await accountData.GetAccountLeder(accountId, ClientID);

    if (result?.Status) {
      return res.status(200).json(result);
    } else {
      return res
        .status(400)
        .json({ Status: false, Message: "Error fetching account ledger" });
    }
  } catch (error) {
    console.error("Error fetching account ledger:", error);
    return res.status(500).json({ Message: "Server error", Status: false });
  }
};

const depositAmount = async (req, res) => {
  try {
    const { accountId } = req.params;
    const { ClientID } = req.user;
    const { Amount } = req.body;

    if (!accountId) {
      return res
        .status(400)
        .json({ Message: "Account ID is required", Status: false });
    }

    if (Amount < 0) {
      return res
        .status(400)
        .json({ Message: "Amount cannot be negative", Status: false });
    }

    const result = await accountData.DepositAmount(accountId, Amount, ClientID);

    if (result?.Status) {
      return res.status(200).json(result);
    } else {
      return res.status(400).json({
        Status: false,
        Message: "Error depositing amount into account",
      });
    }
  } catch (error) {
    console.error("Error depositing amount into account:", error);
    return res.status(500).json({ Message: "Server error", Status: false });
  }
};

export default {
  getAllAccounts,
  createAccount,
  getAccountById,
  updateAccount,
  deleteAccount,
  changeAccountStatus,
  getAccountDetail,
  depositAmount,
};
