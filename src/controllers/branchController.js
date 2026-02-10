import DataAccess from "../data/branchData.js";

const getAllBranches = async (req, res) => {
  const result = await DataAccess.GetAllBranches(req);

  return res.status(200).json({
    Status: true,
    Data: result[0].branches.Data,
    Count: result[0].branches.Count,
    Message: "Branchs fetched successfully",
  });
};

const createBranch = async (req, res) => {
  try {
    const { Name, Address, City, State, ZipCode } = req.body;
    const { ClientID } = req.user;

    if (!Name || !Address || !City || !State || !ZipCode) {
      return res
        .status(400)
        .json({ Message: "Please provide all required fields", Status: false });
    }

    const result = await DataAccess.CreateBranch(
      Name,
      Address,
      City,
      State,
      ZipCode,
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
    console.error("Error creating branch:", error);
    return res.status(500).json({ Message: "Server error", Status: false });
  }
};

const updateBranch = async (req, res) => {
  try {
    const { Name, Address, City, State, ZipCode } = req.body;
    const { ClientID } = req.user;
    const { branchId } = req.params;

    if (!branchId) {
      return res
        .status(400)
        .json({ Message: "Branch ID is required", Status: false });
    }

    if (!Name || !Address || !City || !State || !ZipCode) {
      return res
        .status(400)
        .json({ Message: "Please provide all required fields", Status: false });
    }

    const result = await DataAccess.UpdateBranch(
      Name,
      Address,
      City,
      State,
      ZipCode,
      ClientID,
      branchId,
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
    console.error("Error updating branch:", error);
    return res.status(500).json({ Message: "Server error", Status: false });
  }
};

const getBranchById = async (req, res) => {
  // Logic to get a branch by ID
  const { branchId } = req.params;

  if (!branchId) {
    return res
      .status(400)
      .json({ Message: "Branch ID is required", Status: false });
  }

  const result = await DataAccess.GetBranchById(branchId);

  if (result) {
    return res.status(200).json({
      Status: true,
      Data: result,
      Message: "Branch fetched successfully",
    });
  }
  return res.status(400).json({
    Status: false,
    Message: "Branch not found",
  });
};

const deleteBranch = async (req, res) => {
  // Logic to delete a branch
  try {
    const { branchId } = req.params;

    if (!branchId) {
      return res
        .status(400)
        .json({ Message: "Branch ID is required", Status: false });
    }

    const result = await DataAccess.DeleteBranch(branchId);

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
    console.error("Error deleting branch:", error);
    return res.status(500).json({ Message: "Server error", Status: false });
  }
};

const changeBranchStatus = async (req, res) => {
  try {
    // Logic to change branch status
    const { branchId } = req.params;
    const { Active } = req.body;

    if (!branchId) {
      return res
        .status(400)
        .json({ Message: "Branch ID is required", Status: false });
    }
    if (Active === undefined) {
      return res.status(400).json({
        Message: "Active status is required",
        Status: false,
      });
    }

    const result = await DataAccess.ChangeBranchStatus(branchId, Active);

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
    console.error("Error changing branch status:", error);
    return res.status(500).json({ Message: "Server error", Status: false });
  }
};

const getBranchDetail = async (req, res) => {
  try {
    const { branchId } = req.params;
    const { ClientID } = req.user;

    if (!branchId) {
      return res
        .status(400)
        .json({ Message: "Branch ID is required", Status: false });
    }

    const result = await DataAccess.GetBranchLedger(branchId, ClientID);

    if (result?.Status) {
      return res.status(200).json(result);
    } else {
      return res
        .status(400)
        .json({ Status: false, Message: "Error fetching branch ledger" });
    }
  } catch (error) {
    console.error("Error fetching branch ledger:", error);
    return res.status(500).json({ Message: "Server error", Status: false });
  }
};

const payClient = async (req, res) => {
  try {
    const { ClientID } = req.user;
    const { branchId } = req.params;
    const { Remarks, Amount, AccountId } = req.body;
    if (!branchId || !Amount || !AccountId) {
      return res
        .status(400)
        .json({ Message: "Please provide all required fields", Status: false });
    }
    const result = await DataAccess.PayClient(
      ClientID,
      branchId,
      Remarks,
      AccountId,
      Amount,
    );

    if (result?.Status) {
      return res.status(200).json(result);
    } else {
      return res
        .status(400)
        .json({ Status: false, Message: "Error transfering amount to client" });
    }
  } catch (error) {
    console.error("Error Error transfering amount to client:", error);
    return res.status(500).json({ Message: "Server error", Status: false });
  }
};

export default {
  getAllBranches,
  createBranch,
  updateBranch,
  getBranchById,
  deleteBranch,
  changeBranchStatus,
  getBranchDetail,
  payClient,
};
