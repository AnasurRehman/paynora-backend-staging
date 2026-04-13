import ExecuteQuery from "../utils/executeQuery.js";

// ➕ Create Category
const CreateCategory = async (CategoryName, ClientID, ParentID, CreatedBy) => {
  try {
    const result = await ExecuteQuery(
      `SELECT create_category($1, $2, $3, $4)`,
      [CategoryName, ClientID, ParentID, CreatedBy],
    );

    return result.rows[0].create_category;
  } catch (err) {
    console.log("Error creating category:", err);
    throw err;
  }
};

// ✏️ Update Category
const UpdateCategory = async (
  categoryId,
  CategoryName,
  ParentID,
  ModifiedBy,
  ClientID,
) => {
  try {
    const result = await ExecuteQuery(
      `SELECT update_category($1, $2, $3, $4, $5)`,
      [categoryId, CategoryName, ParentID, ModifiedBy, ClientID],
    );

    return result.rows[0].update_category;
  } catch (err) {
    console.log("Error updating category:", err);
    throw err;
  }
};

// ❌ Delete Category
const DeleteCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;

    const result = await ExecuteQuery(`SELECT delete_category($1)`, [
      categoryId,
    ]);

    return result.rows[0].delete_category;
  } catch (err) {
    console.log("Error deleting category:", err);
    throw err;
  }
};

// 📄 Get Categories
const GetAllCategories = async (req) => {
  const clientId = req.user.ClientID;
  const { CategoryName, ParentName, Limit, Offset, SortBy, SortOrder } =
    req.query;

  const result = await ExecuteQuery(
    `SELECT get_all_categories($1, $2, $3, $4, $5, $6, $7)`,
    [clientId, CategoryName, ParentName, Limit, Offset, SortBy, SortOrder],
  );
  console.log(result.rows[0]);
  return result.rows[0];
};

const GetCategoryById = async (categoryId) => {
  const result = await ExecuteQuery(
    `SELECT * FROM "Category" WHERE "CategoryID" = $1`,
    [categoryId],
  );

  return result.rows[0];
};

export default {
  CreateCategory,
  UpdateCategory,
  GetAllCategories,
  DeleteCategory,
  GetCategoryById,
};
