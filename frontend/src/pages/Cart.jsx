import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { Link } from 'react-router-dom'; // We need Link to go to checkout!

const Cart = () => {
  const { cart, removeFromCart } = useContext(CartContext);

  const totalPrice = cart.reduce((total, item) => total + parseFloat(item.price), 0);

  if (cart.length === 0) {
    return (
      <div className="text-center mt-32">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Your Cart is Empty 🛒</h2>
        <Link to="/" className="text-blue-600 text-lg hover:underline font-semibold">
          ← Go back to shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-8 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 text-gray-800">Your Shopping Cart</h2>
      
      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        {cart.map((item, index) => (
          <div key={index} className="flex items-center p-6 border-b border-gray-200 hover:bg-gray-50 transition">
            <img 
              src={item.image_url || 'https://placehold.co/150x150?text=No+Image'} 
              alt={item.name} 
              className="w-24 h-24 object-cover rounded border" 
            />
            <div className="ml-6 flex-grow">
              <h3 className="text-xl font-bold text-gray-800">{item.name}</h3>
              <p className="text-gray-500 text-sm mt-1">{item.category}</p>
            </div>
            <div className="text-right mr-6">
              <p className="text-2xl font-bold text-blue-600">${item.price}</p>
            </div>
            <button
              onClick={() => removeFromCart(item.id)}
              className="text-red-500 hover:text-white hover:bg-red-500 px-4 py-2 rounded font-semibold transition"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 flex justify-between items-center bg-white p-6 rounded-lg shadow-md border-t-4 border-blue-600">
        <span className="text-2xl font-bold text-gray-800">Total Due:</span>
        <span className="text-4xl font-extrabold text-blue-600">${totalPrice.toFixed(2)}</span>
      </div>

      {/* WE CHANGED THIS FROM A BUTTON TO A LINK! */}
      <div className="mt-6 flex justify-end">
        <Link to="/checkout" className="bg-green-600 text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-green-700 transition shadow-lg inline-block">
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
};

export default Cart;