import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { LogOut, User as UserIcon } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  if (!user) return null;

  return (
    <nav className="bg-white shadow border-b border-gray-100 flex items-center justify-between px-6 py-4 sticky top-0 z-50">
      <div className="flex items-center space-x-2">
        <div className="bg-indigo-600 text-white rounded-lg p-2">
          <UserIcon size={20} />
        </div>
        <div>
          <h1 className="text-xl font-bold text-gray-800 tracking-tight leading-none">Store Ratings</h1>
          <p className="text-xs text-indigo-600 font-semibold">{user.role}</p>
        </div>
      </div>
      <button onClick={logout} className="flex items-center space-x-2 text-gray-600 hover:text-red-600 transition-colors bg-gray-50 hover:bg-red-50 px-4 py-2 rounded-lg font-medium border border-gray-200 hover:border-red-200">
        <LogOut size={18} />
        <span>Logout</span>
      </button>
    </nav>
  );
};

export default Navbar;
