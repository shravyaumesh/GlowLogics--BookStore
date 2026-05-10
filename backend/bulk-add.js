require('dotenv').config();
const mysql = require('mysql2/promise');

// 🛒 Our massive list of 20 new tech products!
const newInventory = [
  { name: "65-Inch 4K OLED TV", price: 1499.99, image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=600&q=80", description: "Cinematic experience with infinite contrast and vivid colors." },
  { name: "VR Gaming Headset", price: 399.00, image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=600&q=80", description: "Next-gen virtual reality headset with immersive 3D audio." },
  { name: "Ergonomic Office Chair", price: 249.50, image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=600&q=80", description: "Premium mesh chair with lumbar support for long coding sessions." },
  { name: "Wireless Charging Pad", price: 29.99, image: "https://images.unsplash.com/photo-1586816879360-004f5b0c51e3?auto=format&fit=crop&w=600&q=80", description: "Fast-charging Qi pad compatible with all modern smartphones." },
  { name: "Tablet Pro 11-inch", price: 799.00, image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80", description: "Powerful tablet for designers and developers on the go." },
  { name: "Smart Thermostat", price: 199.00, image: "https://images.unsplash.com/photo-1567924675637-2ebab3e660e5?auto=format&fit=crop&w=600&q=80", description: "Wi-Fi enabled thermostat to save energy and control home climate." },
  { name: "Bluetooth Soundbar", price: 149.99, image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=600&q=80", description: "Sleek soundbar with built-in subwoofer for deep bass." },
  { name: "Mechanical Keycaps Set", price: 45.00, image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=600&q=80", description: "Custom retro-styled keycaps for your mechanical keyboard." },
  { name: "USB-C Hub Multiport", price: 59.99, image: "https://images.unsplash.com/photo-1600492882830-6dfad5969bf9?auto=format&fit=crop&w=600&q=80", description: "7-in-1 aluminum adapter with 4K HDMI and power delivery." },
  { name: "1080p Web Camera", price: 69.50, image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=600&q=80", description: "Crystal clear webcam with built-in noise-reducing microphone." },
  { name: "Smart LED Bulbs (4-Pack)", price: 39.99, image: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&w=600&q=80", description: "App-controlled RGB lighting to customize your room's vibe." },
  { name: "Fitness Tracker Band", price: 89.00, image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b0?auto=format&fit=crop&w=600&q=80", description: "Waterproof fitness tracker with heart-rate monitoring." },
  { name: "20,000mAh Power Bank", price: 49.99, image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=600&q=80", description: "High-capacity portable charger for phones and laptops." },
  { name: "Over-Ear Studio Headphones", price: 299.00, image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=600&q=80", description: "Professional studio-grade headphones for audio production." },
  { name: "Next-Gen Gaming Console", price: 499.99, image: "https://images.unsplash.com/photo-1605901309584-818e25960b8f?auto=format&fit=crop&w=600&q=80", description: "Experience lightning-fast loading and stunning 4K graphics." },
  { name: "WiFi 6 Mesh Router", price: 229.00, image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=600&q=80", description: "Eliminate dead zones with this ultra-fast home mesh network." },
  { name: "1080p Capture Card", price: 119.99, image: "https://images.unsplash.com/photo-1517055748885-1bf83505d045?auto=format&fit=crop&w=600&q=80", description: "Record and stream your gameplay flawlessly." },
  { name: "Biometric Smart Lock", price: 179.50, image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=600&q=80", description: "Keyless entry via fingerprint, PIN, or smartphone app." },
  { name: "Podcast Microphone Stand", price: 35.00, image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=600&q=80", description: "Adjustable boom arm for clear and comfortable recording." },
  { name: "Entry-Level 3D Printer", price: 249.00, image: "https://images.unsplash.com/photo-1606857521015-7f9fcf423740?auto=format&fit=crop&w=600&q=80", description: "Bring your ideas to life with this easy-to-use desktop 3D printer." }
];

async function runBulkUpload() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME
    });

    console.log("🔌 Connected to database. Injecting 20 new products...");

    let addedCount = 0;

    for (const item of newInventory) {
      await connection.execute(
        'INSERT INTO products (name, description, price, image_url) VALUES (?, ?, ?, ?)',
        [item.name, item.description, item.price, item.image]
      );
      addedCount++;
    }

    console.log(`✅ Success! ${addedCount} new products have been permanently added to your store!`);
    process.exit();

  } catch (error) {
    console.error("❌ Error uploading products:", error);
    process.exit(1);
  }
}

runBulkUpload();