import categoryData from "../data/categoriesData.js";

// 📄 Get All Categories (Paginated)
const getAllCategories = async (req, res) => {
  try {
    const results = await categoryData.GetAllCategories(req);

    if (results) {
      return res.status(200).json({
        Status: true,
        Data: results?.get_all_categories?.Data || [],
        Count: results?.get_all_categories?.Count || 0,
        Message: "Categories fetched successfully",
      });
    } else {
      return res
        .status(400)
        .json({ Message: "Error fetching categories", Status: false });
    }
  } catch (error) {
    console.log("Error fetching categories:", error);
    return res.status(500).json({ Message: error.message, Status: false });
  }
};

// ➕ Create Category
const createCategory = async (req, res) => {
  const { ClientID, EmployeeID: CreatedBy } = req.user;
  const { CategoryName, ParentID } = req.body;

  if (!CategoryName) {
    return res
      .status(400)
      .json({ Message: "CategoryName is required", Status: false });
  }

  try {
    const result = await categoryData.CreateCategory(
      CategoryName,
      ClientID,
      ParentID || null,
      CreatedBy,
    );

    if (result?.Status) {
      return res.status(201).json(result);
    } else {
      return res.status(400).json(result);
    }
  } catch (error) {
    console.log("Error creating category:", error);
    return res.status(500).json({ Message: error.message, Status: false });
  }
};

const getCategoryById = async (req, res) => {
  try {
    const { categoryId } = req.params;

    const result = await categoryData.GetCategoryById(categoryId);

    if (result) {
      return res.status(200).json({
        Status: true,
        Data: result,
        Message: "Category fetched successfully",
      });
    } else {
      return res
        .status(404)
        .json({ Message: "Category not found", Status: false });
    }
  } catch (error) {
    console.log("Error fetching category:", error);
    return res.status(500).json({ Message: error.message, Status: false });
  }
};

const updateCategory = async (req, res) => {
  const { EmployeeID: ModifiedBy, ClientID } = req.user;
  const { categoryId } = req.params;
  const { CategoryName, ParentID } = req.body;

  if (!categoryId) {
    return res
      .status(400)
      .json({ Message: "Category ID is required", Status: false });
  }

  if (!CategoryName) {
    return res
      .status(400)
      .json({ Message: "CategoryName is required", Status: false });
  }

  try {
    const result = await categoryData.UpdateCategory(
      categoryId,
      CategoryName,
      ParentID || null,
      ModifiedBy,
      ClientID,
    );

    if (result?.Status) {
      return res.status(200).json(result);
    } else {
      return res.status(400).json(result);
    }
  } catch (error) {
    console.log("Error updating category:", error);
    return res.status(500).json({ Message: error.message, Status: false });
  }
};

const deleteCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;

    if (!categoryId) {
      return res
        .status(400)
        .json({ Message: "Category ID is required", Status: false });
    }

    const result = await categoryData.DeleteCategory(categoryId);

    if (result?.Status) {
      return res.status(200).json(result);
    } else {
      return res.status(400).json(result);
    }
  } catch (error) {
    console.log("Error deleting category:", error);
    return res.status(500).json({ Message: error.message, Status: false });
  }
};

export default {
  getAllCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  getCategoryById,
};
