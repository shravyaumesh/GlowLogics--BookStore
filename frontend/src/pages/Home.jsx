import { useState, useEffect, useContext } from 'react';
import api from '../api/axios';
import { CartContext } from '../context/CartContext'; // Import the global brain

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Grab the addToCart function from our context
  const { addToCart } = useContext(CartContext); 

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get('/products');
        setProducts(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load products. Is your backend running?');
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <div className="text-center mt-20 text-xl font-semibold text-gray-600">Loading awesome products...</div>;
  if (error) return <div className="text-center mt-20 text-red-600 font-bold">{error}</div>;

  return (
    <div className="mt-8">
      <h2 className="text-3xl font-bold mb-8 text-gray-800">Latest Arrivals</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {products.map((product) => (
          <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <img 
  src={product.image_url} 
  alt={product.name} 
  className="w-full h-48 object-cover bg-gray-100"
  onError={(e) => {
    e.target.onerror = null; // Prevents infinite looping
    e.target.src = "https://placehold.co/600x400/e2e8f0/1e293b?text=TechStore+Product";
  }}
/>
            <div className="p-5">
              <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-extrabold text-blue-600">${product.price}</span>
                
                {/* WE ADDED THE ONCLICK EVENT TO THIS BUTTON! */}
                <button 
                  onClick={() => addToCart(product)} 
                  className="bg-gray-900 text-white px-4 py-2 rounded font-semibold hover:bg-gray-800 transition"
                >
                  Add to Cart
                </button>
                
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {products.length === 0 && (
        <div className="text-center text-gray-500 mt-10">No products found. Add some from the backend!</div>
      )}
    </div>
  );
};

export default Home;