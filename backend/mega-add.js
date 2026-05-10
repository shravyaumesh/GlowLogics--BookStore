require('dotenv').config();
const mysql = require('mysql2/promise');

const megaInventory = [
  { name: "Ultra-Wide Curved Monitor", price: 549.99, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&q=80", description: "34-inch immersive curved display for pro gaming and productivity." },
  { name: "Noise-Cancelling Headphones", price: 349.00, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80", description: "Industry-leading noise cancellation with premium sound quality." },
  { name: "Mirrorless Camera Body", price: 1200.00, image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=80", description: "Professional 24MP sensor with lightning-fast autofocus." },
  { name: "Compact Mechanical Keyboard", price: 89.99, image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=600&q=80", description: "60% layout with tactile brown switches and RGB lighting." },
  { name: "Portable SSD 2TB", price: 189.50, image: "https://images.unsplash.com/photo-1597872200319-3827eecaa67a?w=600&q=80", description: "Ultra-fast read/write speeds in a rugged, pocket-sized design." },
  { name: "Smart Watch Series X", price: 399.00, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80", description: "Always-on display with advanced health and fitness tracking." },
  { name: "Professional Drone", price: 899.00, image: "https://images.unsplash.com/photo-1473960566675-1293e36955d9?w=600&q=80", description: "4K video at 60fps with 3-axis gimbal stabilization." },
  { name: "Mesh WiFi System", price: 299.00, image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&q=80", description: "Blazing fast internet coverage for your entire home." },
  { name: "Smart Home Speaker", price: 99.00, image: "https://images.unsplash.com/photo-1589492477829-5e65395b66cc?w=600&q=80", description: "Voice-controlled assistant with room-filling sound." },
  { name: "Gaming Mouse Pad XL", price: 24.99, image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600&q=80", description: "Low-friction cloth surface for pixel-perfect accuracy." },
  { name: "External GPU Dock", price: 350.00, image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=600&q=80", description: "Boost your laptop performance with desktop-class graphics." },
  { name: "Streaming Ring Light", price: 45.00, image: "https://images.unsplash.com/photo-1593358055677-4b1029c7882d?w=600&q=80", description: "10-inch LED ring light with adjustable tripod for content creators." },
  { name: "Wireless Earbuds", price: 159.00, image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&q=80", description: "Truly wireless sound with 24-hour battery life." },
  { name: "Vertical Ergonomic Mouse", price: 65.00, image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&q=80", description: "Unique design to reduce wrist strain and improve comfort." },
  { name: "Smart Doorbell", price: 179.00, image: "https://images.unsplash.com/photo-1558002038-1055907df827?w=600&q=80", description: "HD video doorbell with two-way talk and motion alerts." },
  { name: "Leather Laptop Bag", price: 120.00, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80", description: "Handcrafted genuine leather bag for 15-inch laptops." },
  { name: "Tablet Stylus Pen", price: 89.99, image: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=600&q=80", description: "Pressure-sensitive pen for digital art and note-taking." },
  { name: "Bluetooth Soundbar", price: 210.00, image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=600&q=80", description: "Deep bass and clear dialogue for your home theater." },
  { name: "Retro Gaming Console", price: 59.00, image: "https://images.unsplash.com/photo-1526509867162-5b0c0d1b4b33?w=600&q=80", description: "Pre-loaded with 50 classic arcade games." },
  { name: "Desktop Microphone", price: 129.00, image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=600&q=80", description: "USB condenser mic for crystal clear podcasting." },
  { name: "Action Camera 4K", price: 250.00, image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=600&q=80", description: "Waterproof action cam for all your outdoor adventures." },
  { name: "Smart LED Strip", price: 35.00, image: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?w=600&q=80", description: "16 million colors to customize your desk setup." },
  { name: "USB-C To HDMI Adapter", price: 19.99, image: "https://images.unsplash.com/photo-1600492882830-6dfad5969bf9?w=600&q=80", description: "Plug and play 4K video output for your laptop." },
  { name: "Security Camera 2-Pack", price: 145.00, image: "https://images.unsplash.com/photo-1557597774-9d2739f85a76?w=600&q=80", description: "Keep an eye on your home from anywhere." },
  { name: "Electric Standing Desk", price: 399.00, image: "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=600&q=80", description: "Adjustable height desk for a healthier workspace." },
  { name: "Power Bank 30000mAh", price: 55.00, image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600&q=80", description: "Massive capacity for multiple device charges." },
  { name: "Webcam Privacy Cover", price: 9.99, image: "https://images.unsplash.com/photo-1588506195326-a3c13dc5e7dd?w=600&q=80", description: "Simple sliding cover for extra privacy." },
  { name: "Dual Monitor Stand", price: 75.00, image: "https://images.unsplash.com/photo-1616431940902-861c8303f271?w=600&q=80", description: "Heavy-duty desk mount for two 27-inch monitors." },
  { name: "Charging Station Dock", price: 42.00, image: "https://images.unsplash.com/photo-1586816879360-004f5b0c51e3?w=600&q=80", description: "Organize and charge 5 devices at once." },
  { name: "Laptop Cooling Pad", price: 29.50, image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&q=80", description: "Quiet fans to prevent laptop overheating during gaming." }
];

async function addThirty() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME
    });

    console.log("Connected! Injecting 30 verified products...");

    for (const p of megaInventory) {
      await connection.execute(
        'INSERT INTO products (name, description, price, image_url) VALUES (?, ?, ?, ?)',
        [p.name, p.description, p.price, p.image]
      );
    }

    console.log("✅ 30 products added successfully with working images!");
    process.exit();
  } catch (err) {
    console.error("Error:", err);
    process.exit(1);
  }
}

addThirty();