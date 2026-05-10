import { useState } from 'react';
import axios from '../api/axios';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('/auth/login', { email, password });
      
      // Store the VIP Admin badge and token
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('role', response.data.role); 
      
      alert('Welcome back!');
      navigate('/'); // Take them home
      window.location.reload(); // Refresh to update the Navbar
    } catch (err) {
      alert('Invalid Credentials. Please try again!');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      {/* Main Login Card */}
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
        
        {/* Left Side: The "Red" Punchy Section */}
        <div className="md:w-1/2 bg-gradient-to-br from-red-600 to-red-800 p-12 text-white flex flex-col justify-center items-center text-center">
          <h2 className="text-4xl font-extrabold mb-4">BookStore</h2>
          <p className="text-red-100 text-lg mb-8 leading-relaxed">
            Experience the future of Learning. Login to access your personalized tech vault.
          </p>
          <div className="w-20 h-1 bg-white rounded-full opacity-50"></div>
        </div>

        {/* Right Side: The "White" Clean Form Section */}
        <div className="md:w-1/2 p-12">
          <h3 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back</h3>
          <p className="text-gray-500 mb-8">Please enter your details to sign in.</p>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Email Address</label>
              <input 
                type="email" 
                placeholder="you@example.com" 
                className="w-full border-2 border-gray-100 p-3 rounded-xl focus:outline-none focus:border-red-500 transition" 
                onChange={(e) => setEmail(e.target.value)} 
                required 
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Password</label>
              <input 
                type="password" 
                placeholder="••••••••" 
                className="w-full border-2 border-gray-100 p-3 rounded-xl focus:outline-none focus:border-red-500 transition" 
                onChange={(e) => setPassword(e.target.value)} 
                required 
              />
            </div>

            <button 
              type="submit" 
              className="w-full bg-red-600 text-white font-bold py-4 rounded-xl shadow-lg hover:bg-red-700 hover:shadow-red-200 transition-all transform hover:-translate-y-1 active:scale-95"
            >
              Sign In
            </button>
          </form>

          <div className="mt-8 text-center text-gray-600">
            Don't have an account? {' '}
            <Link to="/register" className="text-red-600 font-bold hover:underline">
              Create one for free
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;