import brandData from "../data/brandData.js";

// 📄 Get All Brands
const getAllBrands = async (req, res) => {
  try {
    const results = await brandData.GetAllBrands(req);

    if (results) {
      return res.status(200).json({
        Status: true,
        Data: results?.get_all_brands?.Data || [],
        Count: results?.get_all_brands?.Count || 0,
        Message: "Brands fetched successfully",
      });
    } else {
      return res
        .status(400)
        .json({ Message: "Error fetching brands", Status: false });
    }
  } catch (error) {
    console.log("Error fetching brands:", error);
    return res.status(500).json({ Message: error.message, Status: false });
  }
};

// ➕ Create Brand
const createBrand = async (req, res) => {
  const { ClientID, EmployeeID: CreatedBy } = req.user;
  const { BrandName } = req.body;

  if (!BrandName) {
    return res
      .status(400)
      .json({ Message: "BrandName is required", Status: false });
  }

  try {
    const result = await brandData.CreateBrand(BrandName, ClientID, CreatedBy);

    if (result?.Status) {
      return res.status(201).json(result);
    } else {
      return res.status(400).json(result);
    }
  } catch (error) {
    console.log("Error creating brand:", error);
    return res.status(500).json({ Message: error.message, Status: false });
  }
};

// 📄 Get Brand By ID (optional but good)
const getBrandById = async (req, res) => {
  try {
    const { brandId } = req.params;

    const result = await brandData.GetBrandById(brandId);

    if (result) {
      return res.status(200).json({
        Status: true,
        Data: result,
        Message: "Brand fetched successfully",
      });
    } else {
      return res
        .status(404)
        .json({ Message: "Brand not found", Status: false });
    }
  } catch (error) {
    console.log("Error fetching brand:", error);
    return res.status(500).json({ Message: error.message, Status: false });
  }
};

// ✏️ Update Brand
const updateBrand = async (req, res) => {
  const { ClientID, EmployeeID: ModifiedBy } = req.user;
  const { brandId } = req.params;
  const { BrandName } = req.body;

  if (!brandId) {
    return res
      .status(400)
      .json({ Message: "Brand ID is required", Status: false });
  }

  if (!BrandName) {
    return res
      .status(400)
      .json({ Message: "BrandName is required", Status: false });
  }

  try {
    const result = await brandData.UpdateBrand(
      brandId,
      BrandName,
      ClientID,
      ModifiedBy,
    );

    if (result?.Status) {
      return res.status(200).json(result);
    } else {
      return res.status(400).json(result);
    }
  } catch (error) {
    console.log("Error updating brand:", error);
    return res.status(500).json({ Message: error.message, Status: false });
  }
};

// ❌ Delete Brand
const deleteBrand = async (req, res) => {
  try {
    const { brandId } = req.params;
    const { ClientID } = req.user;

    if (!brandId) {
      return res
        .status(400)
        .json({ Message: "Brand ID is required", Status: false });
    }

    const result = await brandData.DeleteBrand(brandId, ClientID);

    if (result?.Status) {
      return res.status(200).json(result);
    } else {
      return res.status(400).json(result);
    }
  } catch (error) {
    console.log("Error deleting brand:", error);
    return res.status(500).json({ Message: error.message, Status: false });
  }
};

export default {
  getAllBrands,
  createBrand,
  updateBrand,
  deleteBrand,
  getBrandById,
};
