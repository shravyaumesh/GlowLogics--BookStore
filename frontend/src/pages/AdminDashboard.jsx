import { useState, useEffect } from 'react';
import api from '../api/axios';

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // State for our "Add Product" form
  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    image: null
  });

  // State for editing a product
  const [editingId, setEditingId] = useState(null);
  const [editProduct, setEditProduct] = useState({
    name: '',
    description: '',
    price: '',
    stock: ''
  });

  // Fetch all products when the page loads
  const fetchProducts = async () => {
    try {
      const response = await api.get('/products');
      setProducts(response.data);
      setLoading(false);
    } catch (err) {
      console.error("Failed to fetch products", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle typing in the form
  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image') {
      setNewProduct({ ...newProduct, [name]: files[0] });
    } else {
      setNewProduct({ ...newProduct, [name]: value });
    }
  };

  // Handle submitting the new product
  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      // 1. Grab the token right when the button is clicked
      const token = localStorage.getItem('token');
      
      // 2. Create FormData for file upload
      const formData = new FormData();
      formData.append('name', newProduct.name);
      formData.append('description', newProduct.description);
      formData.append('price', newProduct.price);
      formData.append('stock', newProduct.stock);
      if (newProduct.image) {
        formData.append('image', newProduct.image);
      }
      
      // 3. Send the request with the Authorization Header
      await api.post('/products', formData, {
        headers: { 
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      
      alert('✅ Product added successfully!');
      
      // 4. Reset the form fields
      setNewProduct({ name: '', description: '', price: '', stock: '', image: null }); 
      
      // 5. Refresh the table so you see the new item immediately
      fetchProducts(); 
    } catch (err) {
      console.error(err);
      alert('❌ Failed to add product. Your session might have expired. Please logout and login again.');
    }
  };

  // Handle deleting a product
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    
    try {
      const token = localStorage.getItem('token');
      await api.delete(`/products/${id}`, {
        headers: { 
          Authorization: `Bearer ${token}` 
        }
      });
      alert('🗑️ Product deleted!');
      fetchProducts(); // Refresh the table
    } catch (err) {
      console.error(err);
      alert('❌ Failed to delete product.');
    }
  };

  // Start editing a product
  const handleEdit = (product) => {
    setEditingId(product.id);
    setEditProduct({
      name: product.name,
      description: product.description,
      price: product.price,
      stock: product.stock
    });
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditingId(null);
    setEditProduct({ name: '', description: '', price: '', stock: '' });
  };

  // Handle updating the product
  const handleUpdateProduct = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await api.put(`/products/${editingId}`, editProduct, {
        headers: { 
          Authorization: `Bearer ${token}` 
        }
      });
      alert('✅ Product updated successfully!');
      setEditingId(null);
      setEditProduct({ name: '', description: '', price: '', stock: '' });
      fetchProducts();
    } catch (err) {
      console.error(err);
      alert('❌ Failed to update product.');
    }
  };

  // Handle edit form input changes
  const handleEditInputChange = (e) => {
    const { name, value } = e.target;
    setEditProduct({ ...editProduct, [name]: value });
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-800"></div>
      <p className="mt-4 text-xl font-bold text-gray-700">Loading Dashboard...</p>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto mt-8 px-4">
      <h2 className="text-3xl font-extrabold text-gray-800 mb-8">Admin Control Room</h2>

      {/* ADD PRODUCT FORM */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-10 border-t-4 border-blue-800">
        <h3 className="text-xl font-bold mb-4 text-blue-800">Add New Product</h3>
        <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-gray-600 mb-1">Product Name</label>
            <input type="text" name="name" placeholder="e.g. Matte Lipstick" value={newProduct.name} onChange={handleInputChange} required className="border p-2 rounded focus:outline-blue-500" />
          </div>
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-gray-600 mb-1">Price</label>
            <input type="number" step="0.01" name="price" placeholder="99.99" value={newProduct.price} onChange={handleInputChange} required className="border p-2 rounded focus:outline-blue-500" />
          </div>
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-gray-600 mb-1">Stock</label>
            <input type="number" name="stock" placeholder="10" value={newProduct.stock} onChange={handleInputChange} required className="border p-2 rounded focus:outline-blue-500" />
          </div>
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-gray-600 mb-1">Image</label>
            <input type="file" name="image" accept="image/*" onChange={handleInputChange} className="border p-2 rounded focus:outline-blue-500" />
          </div>
          <div className="flex flex-col md:col-span-2">
            <label className="text-sm font-semibold text-gray-600 mb-1">Description</label>
            <textarea name="description" placeholder="Enter product details..." value={newProduct.description} onChange={handleInputChange} required className="border p-2 rounded md:col-span-2 min-h-[100px] focus:outline-blue-500"></textarea>
          </div>
          <button type="submit" className="bg-blue-800 text-white font-bold py-3 px-4 rounded hover:bg-blue-900 transition md:col-span-2 shadow-lg">
            + Save Product to Database
          </button>
        </form>
      </div>

      {/* PRODUCT INVENTORY TABLE */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden mb-20">
        <h3 className="text-xl font-bold p-6 bg-gray-50 border-b text-gray-800 flex justify-between items-center">
          Current Inventory 
          <span className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">{products.length} items</span>
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-600 text-sm uppercase">
                <th className="p-4 border-b">ID</th>
                <th className="p-4 border-b">Image</th>
                <th className="p-4 border-b">Name</th>
                <th className="p-4 border-b">Price</th>
                <th className="p-4 border-b text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(product => (
                <tr key={product.id} className="hover:bg-gray-50 border-b transition">
                  <td className="p-4 text-gray-400 font-mono text-sm">{product.id}</td>
                  <td className="p-4">
                    <img 
                      src={product.image_url || 'https://placehold.co/100x100?text=No+Image'} 
                      alt={product.name} 
                      className="w-12 h-12 object-cover rounded shadow-sm border"
                      onError={(e) => e.target.src = 'https://placehold.co/100x100?text=Error'} 
                    />
                  </td>
                  <td className="p-4 font-semibold text-gray-800">{product.name}</td>
                  <td className="p-4 text-blue-600 font-bold">${parseFloat(product.price).toFixed(2)}</td>
                  <td className="p-4 text-right flex gap-2 justify-end">
                    <button onClick={() => handleEdit(product)} className="bg-blue-50 text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-600 hover:text-white font-bold transition duration-200">
                      Edit
                    </button>
                    <button onClick={() => handleDelete(product.id)} className="bg-red-50 text-red-600 px-4 py-2 rounded-lg hover:bg-red-600 hover:text-white font-bold transition duration-200">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* EDIT PRODUCT MODAL */}
      {editingId && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b sticky top-0 bg-white">
              <h3 className="text-2xl font-bold text-gray-800">Edit Product</h3>
            </div>
            
            <form onSubmit={handleUpdateProduct} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col">
                  <label className="text-sm font-semibold text-gray-600 mb-1">Product Name</label>
                  <input 
                    type="text" 
                    name="name" 
                    value={editProduct.name} 
                    onChange={handleEditInputChange} 
                    required 
                    className="border p-2 rounded focus:outline-blue-500" 
                  />
                </div>
                <div className="flex flex-col">
                  <label className="text-sm font-semibold text-gray-600 mb-1">Price</label>
                  <input 
                    type="number" 
                    step="0.01" 
                    name="price" 
                    value={editProduct.price} 
                    onChange={handleEditInputChange} 
                    required 
                    className="border p-2 rounded focus:outline-blue-500" 
                  />
                </div>
                <div className="flex flex-col">
                  <label className="text-sm font-semibold text-gray-600 mb-1">Stock</label>
                  <input 
                    type="number" 
                    name="stock" 
                    value={editProduct.stock} 
                    onChange={handleEditInputChange} 
                    required 
                    className="border p-2 rounded focus:outline-blue-500" 
                  />
                </div>
              </div>
              <div className="flex flex-col">
                <label className="text-sm font-semibold text-gray-600 mb-1">Description</label>
                <textarea 
                  name="description" 
                  value={editProduct.description} 
                  onChange={handleEditInputChange} 
                  required 
                  className="border p-2 rounded min-h-[100px] focus:outline-blue-500" 
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button 
                  type="submit" 
                  className="bg-green-600 text-white font-bold py-2 px-4 rounded hover:bg-green-700 transition flex-1"
                >
                  ✓ Save Changes
                </button>
                <button 
                  type="button" 
                  onClick={handleCancelEdit} 
                  className="bg-gray-400 text-white font-bold py-2 px-4 rounded hover:bg-gray-500 transition flex-1"
                >
                  ✕ Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;