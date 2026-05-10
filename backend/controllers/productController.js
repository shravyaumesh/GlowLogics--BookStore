const Product = require('../models/productModel');

// Fetch all products
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.getAll();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Create a new product
exports.createProduct = async (req, res) => {
  try {
    const productData = req.body;
    if (req.file) {
      productData.image_url = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
    }
    const productId = await Product.create(productData);
    res.status(201).json({ message: 'Product created successfully', productId });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// NEW: Fetch a single product by its ID
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// NEW: Update a product
exports.updateProduct = async (req, res) => {
  try {
    const updatedRows = await Product.update(req.params.id, req.body);
    if (updatedRows === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json({ message: 'Product updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// NEW: Delete a product
exports.deleteProduct = async (req, res) => {
  try {
    const deletedRows = await Product.delete(req.params.id);
    if (deletedRows === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};