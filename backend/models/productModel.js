const db = require('../config/db');

const Product = {
  // Get all products
  getAll: async () => {
    const [rows] = await db.execute('SELECT * FROM products');
    return rows;
  },
  
  // Get a single product by ID
  findById: async (id) => {
    const [rows] = await db.execute('SELECT * FROM products WHERE id = ?', [id]);
    return rows[0];
  },

  // Create a new product
  create: async (productData) => {
    const { name, description, price, stock, image_url } = productData;
    const [result] = await db.execute(
      'INSERT INTO products (name, description, price, stock, image_url) VALUES (?, ?, ?, ?, ?)',
      [name, description, price, stock, image_url]
    );
    return result.insertId;
  },

  // NEW: Update an existing product
  update: async (id, productData) => {
    const { name, description, price, stock, image_url } = productData;
    const [result] = await db.execute(
      'UPDATE products SET name = ?, description = ?, price = ?, stock = ?, image_url = ? WHERE id = ?',
      [name, description, price, stock, image_url, id]
    );
    return result.affectedRows; // Returns how many rows were changed
  },

  // NEW: Delete a product
  delete: async (id) => {
    const [result] = await db.execute('DELETE FROM products WHERE id = ?', [id]);
    return result.affectedRows;
  }
};

module.exports = Product;