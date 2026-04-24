import { useState, useEffect } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ totalUsers: 0, totalStores: 0, totalRatings: 0 });
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);
  
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '', address: '', role: 'Normal User' });
  const [newStore, setNewStore] = useState({ name: '', email: '', address: '', ownerId: '' });

  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('name');

  useEffect(() => {
    fetchStats();
    fetchUsers();
    fetchStores();
  }, [search, sort]);

  const fetchStats = async () => {
    const res = await axios.get('http://localhost:5000/api/admin/dashboard/stats');
    setStats(res.data);
  };

  const fetchUsers = async () => {
    const res = await axios.get(`http://localhost:5000/api/admin/users?search=${search}&sort=${sort}`);
    setUsers(res.data);
  };

  const fetchStores = async () => {
    const res = await axios.get(`http://localhost:5000/api/admin/stores?search=${search}&sort=${sort}`);
    setStores(res.data);
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/admin/users', newUser);
      alert('User added');
      fetchUsers(); fetchStats();
      setNewUser({ name: '', email: '', password: '', address: '', role: 'Normal User' });
    } catch (err) { alert(err.response?.data?.message || 'Error adding user'); }
  };

  const handleAddStore = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/admin/stores', newStore);
      alert('Store added');
      fetchStores(); fetchStats();
      setNewStore({ name: '', email: '', address: '', ownerId: '' });
    } catch (err) { alert(err.response?.data?.message || 'Error adding store'); }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm text-center">
          <p className="text-gray-500 font-semibold mb-2">Total Users</p>
          <p className="text-4xl font-black text-indigo-600">{stats.totalUsers}</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm text-center">
          <p className="text-gray-500 font-semibold mb-2">Total Stores</p>
          <p className="text-4xl font-black text-purple-600">{stats.totalStores}</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm text-center">
          <p className="text-gray-500 font-semibold mb-2">Total Ratings</p>
          <p className="text-4xl font-black text-pink-600">{stats.totalRatings}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Add User Form */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="text-lg font-bold mb-4">Add User</h3>
          <form onSubmit={handleAddUser} className="space-y-3">
            <input type="text" placeholder="Name" required value={newUser.name} onChange={e => setNewUser({...newUser, name: e.target.value})} className="w-full border p-2 rounded" />
            <input type="email" placeholder="Email" required value={newUser.email} onChange={e => setNewUser({...newUser, email: e.target.value})} className="w-full border p-2 rounded" />
            <input type="password" placeholder="Password" required value={newUser.password} onChange={e => setNewUser({...newUser, password: e.target.value})} className="w-full border p-2 rounded" />
            <input type="text" placeholder="Address" value={newUser.address} onChange={e => setNewUser({...newUser, address: e.target.value})} className="w-full border p-2 rounded" />
            <select value={newUser.role} onChange={e => setNewUser({...newUser, role: e.target.value})} className="w-full border p-2 rounded">
              <option value="Normal User">Normal User</option>
              <option value="System Administrator">Admin</option>
              <option value="Store Owner">Store Owner</option>
            </select>
            <button className="w-full bg-indigo-600 text-white font-bold p-2 rounded hover:bg-indigo-700">Submit User</button>
          </form>
        </div>

        {/* Add Store Form */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="text-lg font-bold mb-4">Add Store</h3>
          <form onSubmit={handleAddStore} className="space-y-3">
            <input type="text" placeholder="Store Name" required value={newStore.name} onChange={e => setNewStore({...newStore, name: e.target.value})} className="w-full border p-2 rounded" />
            <input type="email" placeholder="Store Email" required value={newStore.email} onChange={e => setNewStore({...newStore, email: e.target.value})} className="w-full border p-2 rounded" />
            <input type="text" placeholder="Store Address" value={newStore.address} onChange={e => setNewStore({...newStore, address: e.target.value})} className="w-full border p-2 rounded" />
            <input type="text" placeholder="Owner User ID" required value={newStore.ownerId} onChange={e => setNewStore({...newStore, ownerId: e.target.value})} className="w-full border p-2 rounded" />
            <button className="w-full bg-purple-600 text-white font-bold p-2 rounded hover:bg-purple-700">Submit Store</button>
          </form>
        </div>
      </div>

      {/* Directory Listings */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold">Directory Listings</h3>
          <div className="flex space-x-2">
            <input type="text" placeholder="Filter..." value={search} onChange={e => setSearch(e.target.value)} className="border p-2 rounded-lg" />
            <select value={sort} onChange={e => setSort(e.target.value)} className="border p-2 rounded-lg">
              <option value="name">Sort by Name</option>
              <option value="email">Sort by Email</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-gray-600 mb-3 uppercase text-sm">Users</h4>
            <div className="space-y-3">
              {users.map(u => (
                <div key={u.id} className="p-4 border rounded-lg hover:shadow-sm">
                  <p className="font-bold text-gray-800">{u.name} <span className="text-xs ml-2 bg-indigo-100 text-indigo-800 px-2 py-1 rounded-full">{u.role}</span></p>
                  <p className="text-sm text-gray-500 mt-1">{u.email} | {u.address}</p>
                  {u.role === 'Store Owner' && <p className="text-sm text-purple-600 font-semibold mt-1">Provider Rating: {u.storeRating?.toFixed(1) || '0.0'}</p>}
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-gray-600 mb-3 uppercase text-sm">Stores</h4>
            <div className="space-y-3">
              {stores.map(s => (
                <div key={s.id} className="p-4 border rounded-lg hover:shadow-sm">
                  <p className="font-bold text-gray-800">{s.name} <span className="text-xs ml-2 bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">★ {s.rating?.toFixed(1) || '0.0'}</span></p>
                  <p className="text-sm text-gray-500 mt-1">{s.email} | {s.address}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
