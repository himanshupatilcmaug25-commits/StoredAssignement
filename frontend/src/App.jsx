import { Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AdminDashboard from './pages/AdminDashboard';
import OwnerDashboard from './pages/OwnerDashboard';
import UserDashboard from './pages/UserDashboard';
import Navbar from './components/Navbar';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useContext(AuthContext);
  if (!user) return <Navigate to="/" />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/" />;
  return children;
};

function App() {
  const { user } = useContext(AuthContext);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {user && <Navbar />}
      <div className="flex-grow">
        <Routes>
          <Route path="/" element={!user ? <Login /> : <Navigate to={user.role === 'System Administrator' ? '/admin' : user.role === 'Store Owner' ? '/owner' : '/user'} />} />
          <Route path="/signup" element={<Signup />} />
          
          <Route path="/admin" element={
            <ProtectedRoute allowedRoles={['System Administrator']}>
              <AdminDashboard />
            </ProtectedRoute>
          } />
          
          <Route path="/owner" element={
            <ProtectedRoute allowedRoles={['Store Owner']}>
              <OwnerDashboard />
            </ProtectedRoute>
          } />
          
          <Route path="/user" element={
            <ProtectedRoute allowedRoles={['Normal User']}>
              <UserDashboard />
            </ProtectedRoute>
          } />
        </Routes>
      </div>
    </div>
  );
}

export default App;
