require('dotenv').config();
const mysql = require('mysql2/promise');

// Here is our massive inventory!
const products = [
  { name: "Smartphone Pro Max", description: "Latest 5G smartphone with an incredible 120Hz OLED display and pro-grade camera system.", price: 1099.00, category: "Phones", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80" },
  { name: "Ultra-Slim Ultrabook", description: "Lightweight laptop perfect for travel, featuring a 14-inch screen and 20-hour battery life.", price: 999.50, category: "Laptops", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&q=80" },
  { name: "Noise-Canceling Earbuds", description: "True wireless earbuds with active noise cancellation and spatial audio.", price: 199.99, category: "Audio", image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&q=80" },
  { name: "4K Action Camera", description: "Waterproof action camera capable of shooting 4K video at 60fps.", price: 299.00, category: "Cameras", image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&q=80" },
  { name: "Smart Home Hub", description: "Control your entire home with this voice-activated smart assistant display.", price: 129.99, category: "Smart Home", image: "https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=500&q=80" },
  { name: "Mechanical Keyboard", description: "Tactile mechanical keyboard with customizable RGB backlighting.", price: 149.00, category: "Accessories", image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&q=80" },
  { name: "Wireless Gaming Mouse", description: "Ultra-low latency wireless mouse with 20,000 DPI optical sensor.", price: 89.99, category: "Accessories", image: "https://images.unsplash.com/photo-1527814050087-379381547969?w=500&q=80" },
  { name: "34-inch Ultrawide Monitor", description: "Curved ultrawide display for immersive gaming and maximum productivity.", price: 499.00, category: "Displays", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80" },
  { name: "1TB Portable SSD", description: "Lightning-fast external solid state drive. Fits in your pocket.", price: 129.50, category: "Storage", image: "https://images.unsplash.com/photo-1620058578580-5a3d4d4206ba?w=500&q=80" },
  { name: "Pro Streaming Microphone", description: "Studio-quality USB microphone for podcasting, streaming, and voiceovers.", price: 169.00, category: "Audio", image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=500&q=80" },
  { name: "Fitness Smartwatch", description: "Track your heart rate, sleep, and workouts with this sleek smartwatch.", price: 249.00, category: "Wearables", image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=500&q=80" },
  { name: "Drone with 4K Camera", description: "Compact folding drone with a stabilized 4K camera and 30-min flight time.", price: 599.00, category: "Cameras", image: "https://images.unsplash.com/photo-1507580461103-67858d4a6a57?w=500&q=80" },
  { name: "Ergonomic Office Chair", description: "Premium mesh office chair with lumbar support for long coding sessions.", price: 349.99, category: "Accessories", image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=500&q=80" },
  { name: "Bluetooth Speaker", description: "Portable, waterproof bluetooth speaker with deep bass and 12-hour battery.", price: 79.99, category: "Audio", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80" },
  { name: "VR Headset", description: "Next-gen virtual reality headset for immersive gaming and experiences.", price: 399.00, category: "Gaming", image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=500&q=80" }
];

async function seedDB() {
  try {
    // 1. Connect to your MySQL database using your exact .env variables
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME
    });

    console.log("✅ Connected to database. Injecting products...");

    // 2. Loop through our array and insert each one
    for (const product of products) {
      // We removed 'category' from the SQL command and the array of values!
      await connection.execute(
        'INSERT INTO products (name, description, price, image_url) VALUES (?, ?, ?, ?)',
        [product.name, product.description, product.price, product.image]
      );
    }

    console.log(`🎉 Success! Added ${products.length} products to your store.`);
    process.exit(); // Close the script
  } catch (error) {
    console.error("❌ Error seeding the database:", error.message);
    process.exit(1);
  }
}

seedDB();