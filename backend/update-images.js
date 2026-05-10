require('dotenv').config();
const mysql = require('mysql2/promise');

async function fixImageUrls() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME
    });

    console.log("Connected! Fixing image URLs...");

    // Update all products where image_url starts with '/uploads/' to full URL
    await connection.execute(
      `UPDATE products SET image_url = CONCAT('http://localhost:5000', image_url) WHERE image_url LIKE '/uploads/%'`
    );

    console.log("✅ Image URLs successfully updated to full URLs!");
    process.exit();
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
}

fixImageUrls();