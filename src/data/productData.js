import ExecuteQuery from "../utils/executeQuery.js";

const GetAllProducts = async (req) => {
  try {
    const { ClientID } = req.user;
    const {
      ProductName,
      SKU,
      CreatedOn,
      Active,
      SortBy,
      SortOrder,
      Offset,
      Limit,
    } = req.query;
    const query = `SELECT get_all_products($1,$2,$3,$4,$5,$6,$7,$8,$9) AS Products`;
    const params = [
      ClientID,
      ProductName,
      SKU,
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
    console.log("Error fetching products:", error);
    throw error;
  }
};

const GetProductById = async (ProductID) => {
  try {
    const query = `SELECT * FROM "Product" P WHERE P."ProductID" = $1`;
    const result = await ExecuteQuery(query, [ProductID]);
    return result.rows[0];
  } catch (error) {
    console.log("Error fetching product by ID:", error);
    throw error;
  }
};

const CreateProduct = async (
  Name,
  Description,
  SKU,
  ClientID,
  CreatedBy,
  Brand,
  Category,
) => {
  try {
    const query = `SELECT create_product($1, $2, $3, $4, $5, $6, $7) AS NewProduct`;
    const result = await ExecuteQuery(query, [
      Name,
      Description,
      SKU,
      ClientID,
      CreatedBy,
      Brand,
      Category,
    ]);
    return result.rows[0]?.newproduct;
  } catch (error) {
    console.log("Error creating product:", error);
    throw error;
  }
};

const UpdateProduct = async (
  ProductID,
  Name,
  Description,
  SKU,
  ModifiedBy,
  ClientID,
  Brand,
  Category,
) => {
  try {
    const query = `SELECT update_product($1, $2, $3, $4, $5, $6, $7, $8) AS UpdatedProduct`;
    const result = await ExecuteQuery(query, [
      Number(ProductID),
      Name,
      ModifiedBy,
      ClientID,
      Brand,
      Category,
      Description ?? null,
      SKU ?? null,
    ]);
    return result.rows[0]?.updatedproduct;
  } catch (error) {
    console.log("Error updating product:", error);
    throw error;
  }
};

const DeleteProduct = async (ProductID) => {
  try {
    const query = `DELETE FROM "Product" WHERE "ProductID" = $1 RETURNING jsonb_build_object('Status', true, 'Message', 'Product deleted successfully') AS DeleteResult`;
    const result = await ExecuteQuery(query, [ProductID]);
    return result.rows[0]?.deleteresult;
  } catch (error) {
    console.log("Error deleting product:", error);
    throw error;
  }
};

const ChangeProductStatus = async (ProductID, Active) => {
  try {
    const query = `UPDATE "Product" SET "Active" = $1 WHERE "ProductID" = $2 RETURNING jsonb_build_object('Status', true, 'Message', 'Product status updated successfully') AS ChangeStatusResult`;
    const result = await ExecuteQuery(query, [Active ?? false, ProductID]);
    return result.rows[0]?.changestatusresult;
  } catch (error) {
    console.log("Error changing product status:", error);
    throw error;
  }
};

export default {
  GetAllProducts,
  GetProductById,
  CreateProduct,
  UpdateProduct,
  DeleteProduct,
  ChangeProductStatus,
};
