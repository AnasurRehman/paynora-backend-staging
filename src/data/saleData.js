import ExecuteQuery from "../utils/executeQuery.js";

const CreateSale = async (
  Customer,
  BranchID,
  EmployeeID,
  SaleType,
  Items,
  Installment,
  Guarantor,
  Name,
) => {
  try {
    const query = `
      SELECT create_sale(
        $1,
        $2,
        $3,
        $4,
        $5,
        $6,
        $7
      ) AS CreateSale;
    `;

    const defaultGuarantor = {
      name: Name,
      cnic: "0000000000000",
      phone: "00000000000",
      relation: "Shop Employee",
      address: "Same as Shop Address",
    };

    const params = [
      JSON.stringify(Customer),
      BranchID,
      EmployeeID,
      SaleType,
      JSON.stringify(Items),
      Installment ? JSON.stringify(Installment) : null,
      JSON.stringify(Guarantor ?? defaultGuarantor),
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
