import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  // Check if the user has a token in their browser storage
  const isAuthenticated = !!localStorage.getItem('token');

  // If they are not logged in, instantly redirect them to the /login page
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // If they are logged in, render the page they were trying to visit (the "children")
  return children;
};

export default ProtectedRoute;