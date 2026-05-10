require('dotenv').config();
const mysql = require('mysql2/promise');

async function fix() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME
    });

    console.log("Connecting to database to fix remaining images...");

    // We use "LIKE" so it finds the product even if the name isn't a 100% exact match
    const fixes = [
      { search: '%Drone%', url: 'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?auto=format&fit=crop&w=600&q=80' },
      { search: '%SSD%', url: 'https://images.unsplash.com/photo-1597872200319-3827eecaa67a?auto=format&fit=crop&w=600&q=80' },
      { search: '%Console%', url: 'https://images.unsplash.com/photo-1605901309584-818e25960b8f?auto=format&fit=crop&w=600&q=80' },
      { search: '%Charging Pad%', url: 'https://images.unsplash.com/photo-1586816879360-004f5b0c51e3?auto=format&fit=crop&w=600&q=80' },
      { search: '%Thermostat%', url: 'https://images.unsplash.com/photo-1567924675637-2ebab3e660e5?auto=format&fit=crop&w=600&q=80' },
      { search: '%USB-C Hub%', url: 'https://images.unsplash.com/photo-1600492882830-6dfad5969bf9?auto=format&fit=crop&w=600&q=80' }
    ];

    for (const item of fixes) {
      const [result] = await connection.execute(
        'UPDATE products SET image_url = ? WHERE name LIKE ?',
        [item.url, item.search]
      );
      console.log(`Updated products matching "${item.search}": ${result.affectedRows} row(s) changed.`);
    }

    console.log("✅ All fixed! Refresh your browser now.");
    process.exit();
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
}

fix();