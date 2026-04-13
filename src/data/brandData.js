import ExecuteQuery from "../utils/executeQuery.js";

const CreateBrand = async (BrandName, clientId, userId) => {
  const result = await ExecuteQuery(`SELECT create_brand($1, $2, $3)`, [
    BrandName,
    Number(clientId),
    userId,
  ]);

  return result.rows[0].create_brand;
};

const UpdateBrand = async (brandId, BrandName, clientId, userId) => {
  const result = await ExecuteQuery(`SELECT update_brand($1, $2, $3, $4)`, [
    brandId,
    BrandName,
    clientId,
    userId,
  ]);

  return result.rows[0].update_brand;
};

const DeleteBrand = async (brandId, clientId) => {
  const result = await ExecuteQuery(`SELECT delete_brand($1, $2)`, [
    brandId,
    clientId,
  ]);

  return result.rows[0].delete_brand;
};

const GetAllBrands = async (req) => {
  const clientId = req.user.ClientID;
  const { BrandName, CreatedOn, Limit, Offset, SortBy, SortOrder } = req.query;

  const result = await ExecuteQuery(
    `SELECT get_all_brands($1, $2, $3, $4, $5, $6, $7)`,
    [clientId, BrandName, CreatedOn, Limit, Offset, SortBy, SortOrder],
  );
  console.log(result.rows[0]);
  return result.rows[0];
};

const GetBrandById = async (brandId) => {
  const result = await ExecuteQuery(
    `SELECT * FROM "Brand" WHERE "BrandID" = $1`,
    [brandId],
  );

  return result.rows[0];
};

export default {
  CreateBrand,
  UpdateBrand,
  DeleteBrand,
  GetAllBrands,
  GetBrandById,
};
