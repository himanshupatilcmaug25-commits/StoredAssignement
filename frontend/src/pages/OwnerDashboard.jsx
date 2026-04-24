import { useState, useEffect } from 'react';
import axios from 'axios';
import { Store, Star, Users } from 'lucide-react';

const OwnerDashboard = () => {
  const [data, setData] = useState({ storeDetails: null, ratings: [] });
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/owner/dashboard');
      setData(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Error fetching dashboard');
    }
  };

  if (error) return <div className="p-8 text-red-600 text-center font-bold">{error}</div>;
  if (!data.storeDetails) return <div className="p-8 text-center text-gray-600">Loading...</div>;

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-8 rounded-2xl text-white shadow-lg">
          <div className="flex items-center space-x-3 mb-2">
            <Store className="opacity-80" />
            <h2 className="text-2xl font-bold">{data.storeDetails.name}</h2>
          </div>
          <p className="opacity-80 mt-4">Welcome to your store dashboard.</p>
        </div>
        
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-gray-500 font-semibold mb-1">Average Rating</p>
            <h3 className="text-4xl font-extrabold text-gray-800">{data.storeDetails.averageRating?.toFixed(1) || '0.0'}</h3>
          </div>
          <div className="bg-yellow-100 p-4 rounded-full text-yellow-600">
            <Star size={32} fill="currentColor" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden mt-8">
        <div className="px-6 py-5 border-b border-gray-100 flex items-center space-x-2">
          <Users size={20} className="text-gray-400" />
          <h3 className="text-lg font-bold text-gray-800">User Ratings</h3>
        </div>
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left font-semibold text-gray-600">User Name</th>
              <th className="px-6 py-3 text-left font-semibold text-gray-600">Email</th>
              <th className="px-6 py-3 text-left font-semibold text-gray-600">Score</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.ratings.length === 0 && (
               <tr><td colSpan="3" className="px-6 py-4 text-center text-gray-500">No ratings yet.</td></tr>
            )}
            {data.ratings.map(r => (
              <tr key={r.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-800">{r.User?.name}</td>
                <td className="px-6 py-4 text-gray-600">{r.User?.email}</td>
                <td className="px-6 py-4 font-bold text-indigo-600">{r.score} <Star size={14} className="inline mb-1" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OwnerDashboard;
