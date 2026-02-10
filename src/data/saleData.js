import ExecuteQuery from "../utils/executeQuery.js";

const CreateSale = async (
  Customer,
  BranchID,
  EmployeeID,
  SaleType,
  Items,
  Installment,
  Guarantor,
) => {
  try {
    const query = `SELECT create_sale($1,$2,$3,$4,$5,$6,$7) AS CreateSale;`;
    const params = [
      JSON.stringify(Customer),
      BranchID,
      EmployeeID,
      SaleType,
      JSON.stringify(Items),
      Installment ? JSON.stringify(Installment) : null,
      Guarantor ? JSON.stringify(Guarantor) : null,
    ];
    const result = await ExecuteQuery(query, params);
    return result.rows[0]?.createsale;
  } catch (error) {
    console.error("Error creating sale:", error);
    throw error;
  }
};

export default {
  CreateSale,
};
