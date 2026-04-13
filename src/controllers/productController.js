import productData from "../data/productData.js";

const getAllProducts = async (req, res) => {
  try {
    const results = await productData.GetAllProducts(req);
    if (results.length > 0) {
      return res.status(200).json({
        Status: true,
        Data: results?.[0]?.products?.Data,
        Count: results?.[0]?.products?.Count,
        Message: "Products fetched successfully",
      });
    } else {
      return res
        .status(400)
        .json({ Message: "Error fetching products", Status: false });
    }
  } catch (error) {
    console.log("Error fetching products:", error);
    return res.status(500).json({ Message: error.message, Status: false });
  }
};

const createProduct = async (req, res) => {
  // Logic to create a new product
  const { ClientID, Name: CreatedBy } = req.user;
  const { Name, Description, SKU, Brand, Category } = req.body;

  if (!Name || !Brand || !Category) {
    return res
      .status(400)
      .json({ Message: "Incomplete parameters", Status: false });
  }

  try {
    const newProduct = await productData.CreateProduct(
      Name,
      Description,
      SKU,
      ClientID,
      CreatedBy,
      Brand,
      Category,
    );

    if (newProduct?.Status) {
      return res.status(201).json({
        Status: newProduct.Status,
        Message: newProduct.Message,
      });
    } else {
      return res
        .status(400)
        .json({ Message: newProduct.Message, Status: false });
    }
  } catch (error) {
    console.log("Error creating product:", error);
    return res.status(500).json({ Message: error.message, Status: false });
  }
};

const getProductById = async (req, res) => {
  try {
    const { productId } = req.params;
    const product = await productData.GetProductById(productId);
    if (product) {
      res.status(200).json({
        Data: product,
        Status: true,
        Message: "Product fetched successfully",
      });
    } else {
      return res
        .status(400)
        .json({ Message: "Product not found", Status: false });
    }
  } catch (error) {
    console.log("Error fetching product by ID:", error);
    return res.status(500).json({ Message: error.message, Status: false });
  }
};

const updateProduct = async (req, res) => {
  const { ClientID, Name: ModifiedBy } = req.user;
  const { productId } = req.params;
  const { Name, Description, SKU, Brand, Category } = req.body;

  if (!productId) {
    return res
      .status(400)
      .json({ Message: "Product ID is required", Status: false });
  }

  if (!Name || !Brand || !Category) {
    return res
      .status(400)
      .json({ Message: "Incomplete parameters", Status: false });
  }

  try {
    const updatedProduct = await productData.UpdateProduct(
      productId,
      Name,
      Description,
      SKU,
      ModifiedBy,
      ClientID,
      Brand,
      Category,
    );

    if (updatedProduct?.Status) {
      return res.status(200).json({
        Status: updatedProduct.Status,
        Message: updatedProduct.Message,
      });
    } else {
      return res
        .status(400)
        .json({ Message: updatedProduct.Message, Status: false });
    }
  } catch (error) {
    console.log("Error updating product:", error);
    return res.status(500).json({ Message: error.message, Status: false });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const { productId } = req.params;
    if (!productId) {
      return res
        .status(400)
        .json({ Message: "Product Id is required", Status: false });
    }

    const result = await productData.DeleteProduct(productId);
    if (result.Status) {
      return res.status(200).json(result);
    }
  } catch (error) {
    console.log("Failed to delete product: ", error);
    return res
      .status(500)
      .json({ Status: false, Message: "Failed to delete product" });
  }
};

const changeProductStatus = async (req, res) => {
  try {
    const { productId } = req.params;
    const { Active } = req.body;
    if (!productId) {
      return res
        .status(400)
        .json({ Message: "Product Id is required", Status: false });
    }

    const result = await productData.ChangeProductStatus(productId, Active);

    if (result.Status) {
      return res.status(200).json(result);
    }
  } catch (error) {
    console.log("Failed to change product status: ", error);
    return res
      .status(500)
      .json({ Status: false, Message: "Failed to change product status" });
  }
};

export default {
  getAllProducts,
  createProduct,
  getProductById,
  updateProduct,
  deleteProduct,
  changeProductStatus,
};
