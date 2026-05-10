const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes'); // MAKE SURE THIS LINE IS HERE

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); 
app.use('/uploads', express.static('uploads')); 

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes); // MAKE SURE THIS LINE IS HERE

// Basic health check route
app.get('/', (req, res) => {
  res.send('E-commerce API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});