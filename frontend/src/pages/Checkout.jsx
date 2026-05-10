import { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    city: '',
    zip: '',
    cardNumber: ''
  });

  const totalPrice = cart.reduce((total, item) => total + parseFloat(item.price), 0);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    // In a real app, this would send the order to Stripe/PayPal and your backend!
    alert(`🎉 Success, ${formData.name}! Your order for $${totalPrice.toFixed(2)} has been placed and is shipping to ${formData.city}!`);
    
    // Send the user back to the home page after buying
    navigate('/');
    
    // Note: If you have a clearCart() function in your CartContext, you would call it here!
  };

  // Prevent users from checking out with an empty cart
  if (cart.length === 0) {
    return (
      <div className="text-center mt-32">
        <h2 className="text-2xl font-bold text-gray-800">Your cart is empty!</h2>
        <button onClick={() => navigate('/')} className="mt-4 text-blue-600 hover:underline">Go back to store</button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white p-8 rounded-lg shadow-md border-t-4 border-green-600">
      <h2 className="text-3xl font-extrabold text-gray-800 mb-6">Secure Checkout</h2>
      
      <div className="flex flex-col md:flex-row gap-8">
        {/* FORM SECTION */}
        <form onSubmit={handlePlaceOrder} className="flex-grow space-y-4">
          <h3 className="text-xl font-bold text-gray-700 border-b pb-2">Shipping Details</h3>
          <input type="text" name="name" placeholder="Full Name" required onChange={handleChange} className="w-full border p-3 rounded bg-gray-50 focus:outline-blue-500" />
          <input type="text" name="address" placeholder="Street Address" required onChange={handleChange} className="w-full border p-3 rounded bg-gray-50 focus:outline-blue-500" />
          <div className="flex gap-4">
            <input type="text" name="city" placeholder="City" required onChange={handleChange} className="w-1/2 border p-3 rounded bg-gray-50 focus:outline-blue-500" />
            <input type="text" name="zip" placeholder="ZIP Code" required onChange={handleChange} className="w-1/2 border p-3 rounded bg-gray-50 focus:outline-blue-500" />
          </div>

          <h3 className="text-xl font-bold text-gray-700 border-b pb-2 mt-6">Payment Info (Mock)</h3>
          <input type="text" name="cardNumber" placeholder="Credit Card Number (Fake)" required onChange={handleChange} className="w-full border p-3 rounded bg-gray-50 focus:outline-blue-500" />
          
          <button type="submit" className="w-full bg-green-600 text-white font-bold text-lg py-4 rounded hover:bg-green-700 transition mt-6 shadow-lg">
            Place Order (${totalPrice.toFixed(2)})
          </button>
        </form>

        {/* ORDER SUMMARY SECTION */}
        <div className="w-full md:w-1/3 bg-gray-50 p-6 rounded-lg border">
          <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Order Summary</h3>
          <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
            {cart.map((item, index) => (
              <div key={index} className="flex justify-between text-sm">
                <span className="text-gray-600 truncate pr-2">{item.name}</span>
                <span className="font-semibold text-gray-800">${item.price}</span>
              </div>
            ))}
          </div>
          <div className="border-t pt-4 flex justify-between items-center">
            <span className="font-bold text-gray-800">Total:</span>
            <span className="text-2xl font-extrabold text-blue-600">${totalPrice.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;