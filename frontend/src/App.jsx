import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ProtectedRoute from './components/ProtectedRoute'; 
import { useContext } from 'react';
import { CartContext } from './context/CartContext';
import AdminDashboard from './pages/AdminDashboard';
import Cart from './pages/Cart'; 
import Checkout from './pages/Checkout'; // Imported Checkout

const Navbar = () => {
  const isAuthenticated = !!localStorage.getItem('token');
  const role = localStorage.getItem('role');

  const { cart } = useContext(CartContext); 

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    window.location.href = '/login'; 
  };

  return (
    <nav className="bg-blue-600 p-4 text-white shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold tracking-wider">BookStore</Link>
        <div className="space-x-4 font-medium flex items-center">
          
          {isAuthenticated ? (
            <>
              <Link to="/" className="hover:text-blue-200 transition mr-4">Home</Link>
              
              <Link to="/cart" className="font-bold text-yellow-300 hover:text-yellow-100 transition mr-4">
                Cart ({cart.length})
              </Link>

              {role === 'admin' && (
                <Link to="/admin" className="bg-blue-800 px-3 py-1 rounded text-sm mr-2 hover:bg-blue-900 transition shadow">
                  Admin Dashboard
                </Link>
              )}
              
              <button onClick={handleLogout} className="hover:text-red-200 transition">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-blue-200 transition">Login</Link>
              <Link to="/register" className="bg-white text-blue-600 px-4 py-2 rounded shadow hover:bg-gray-100 transition">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Navbar />
        <main className="flex-grow container mx-auto px-4 pb-12">
          <Routes>
            <Route 
              path="/" 
              element={
                <ProtectedRoute>
                  <Home />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/cart" 
              element={
                <ProtectedRoute>
                  <Cart />
                </ProtectedRoute>
              } 
            />

            {/* ADDED THE CHECKOUT ROUTE HERE! */}
            <Route 
              path="/checkout" 
              element={
                <ProtectedRoute>
                  <Checkout />
                </ProtectedRoute>
              } 
            />

            <Route 
              path="/admin" 
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              } 
            />
            
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;