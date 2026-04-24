import { useState, useEffect } from 'react';
import axios from 'axios';
import { Search } from 'lucide-react';

const UserDashboard = () => {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('name');
  const [order, setOrder] = useState('ASC');

  useEffect(() => {
    fetchStores();
  }, [search, sort, order]);

  const fetchStores = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/user/stores?search=${search}&sort=${sort}&order=${order}`);
      setStores(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleRate = async (storeId, score) => {
    try {
      await axios.post('http://localhost:5000/api/user/rate', { storeId, score });
      fetchStores(); // Refresh
    } catch (err) {
      alert(err.response?.data?.message || 'Error rating store');
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Browse Stores</h2>
      
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 text-gray-400" size={18} />
          <input type="text" placeholder="Search by name or address..."
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select value={sort} onChange={e => setSort(e.target.value)} className="border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
          <option value="name">Sort by Name</option>
          <option value="rating">Sort by Rating</option>
        </select>
        <select value={order} onChange={e => setOrder(e.target.value)} className="border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
          <option value="ASC">Ascending</option>
          <option value="DESC">Descending</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stores.map(store => (
          <div key={store.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <h3 className="text-xl font-bold text-gray-800">{store.name}</h3>
            <p className="text-gray-500 text-sm mt-1">{store.address}</p>
            <div className="mt-4 flex items-center justify-between">
              <div>
                <span className="block text-xs font-semibold text-gray-400 uppercase">Overall</span>
                <span className="text-lg font-bold text-indigo-600">{store.rating ? store.rating.toFixed(1) : 'No Rating'}</span>
              </div>
              <div>
                <span className="block text-xs font-semibold text-gray-400 uppercase">Your Rating</span>
                <span className="text-lg font-bold text-gray-700">{store.userSubmittedRating || 'None'}</span>
              </div>
            </div>
            
            <div className="mt-6">
              <span className="text-sm font-semibold text-gray-600 mb-2 block">{store.userSubmittedRating ? 'Modify Rating' : 'Submit Rating'}</span>
              <div className="flex space-x-2">
                {[1, 2, 3, 4, 5].map(num => (
                  <button key={num} onClick={() => handleRate(store.id, num)}
                    className={`h-10 w-10 rounded-full font-bold transition-all ${store.userSubmittedRating === num ? 'bg-indigo-600 text-white shadow-lg' : 'bg-gray-100 text-gray-600 hover:bg-indigo-100'}`}>
                    {num}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserDashboard;
