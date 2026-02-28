/* eslint-disable react/no-unescaped-entities */

import { 
  Users, Search, MoreVertical, Mail, 
  MapPin, Calendar, ShieldCheck, UserX, 
  Edit2, ExternalLink, Filter 
} from 'lucide-react';

const UserManagementPage = () => {
  // কাস্টমার ডাটা লিস্ট
  const users = [
    { id: 1, name: 'Arif Ahmed', email: 'arif@example.com', location: 'Dhaka, BD', joined: 'Jan 20, 2026', orders: 12, spent: 450.50, status: 'Active', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Arif' },
    { id: 2, name: 'Sadia Islam', email: 'sadia@example.com', location: 'Chittagong, BD', joined: 'Feb 05, 2026', orders: 4, spent: 120.00, status: 'Active', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sadia' },
    { id: 3, name: 'Rakib Hasan', email: 'rakib@example.com', location: 'Sylhet, BD', joined: 'Dec 15, 2025', orders: 25, spent: 1250.75, status: 'Blocked', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rakib' },
    { id: 4, name: 'Tania Sultana', email: 'tania@example.com', location: 'Khulna, BD', joined: 'Feb 08, 2026', orders: 1, spent: 45.00, status: 'Active', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Tania' },
  ];

  return (
    <div className="space-y-8 pb-10">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-gray-900 flex items-center gap-3">
            <Users className="text-amber-500" /> Customers
          </h2>
          <p className="text-gray-500 font-medium">Manage and view your store's growing community</p>
        </div>
        <div className="bg-white p-2 rounded-2xl border border-gray-100 flex items-center gap-6 px-6 shadow-sm">
           <div className="text-center">
              <p className="text-[10px] font-black text-gray-400 uppercase">Total Users</p>
              <p className="text-xl font-black text-gray-800">1,248</p>
           </div>
           <div className="w-px h-8 bg-gray-100"></div>
           <div className="text-center">
              <p className="text-[10px] font-black text-emerald-500 uppercase">New Today</p>
              <p className="text-xl font-black text-gray-800">+14</p>
           </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search by name, email or location..."
            className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-[22px] focus:ring-2 focus:ring-amber-200 outline-none shadow-sm transition-all"
          />
        </div>
        <button className="flex items-center justify-center gap-2 bg-white border border-gray-100 px-6 py-4 rounded-[22px] font-bold text-gray-600 hover:bg-gray-50 shadow-sm">
          <Filter className="w-5 h-5" /> Filters
        </button>
      </div>

      {/* User Table Card */}
      <div className="bg-white rounded-[35px] border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 text-gray-400 text-[11px] uppercase tracking-widest font-black border-b border-gray-50">
                <th className="px-8 py-5">Customer</th>
                <th className="px-6 py-5">Activity</th>
                <th className="px-6 py-5">Total Spent</th>
                <th className="px-6 py-5">Status</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-rose-50/10 transition-colors group">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl overflow-hidden border-2 border-white shadow-sm">
                        <img src={user.avatar} alt={user.name} className="w-full h-full object-cover bg-amber-50" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-800">{user.name}</p>
                        <p className="text-xs text-gray-400 flex items-center gap-1">
                          <Mail className="w-3 h-3" /> {user.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-gray-700">{user.orders} Orders</p>
                      <p className="text-[10px] text-gray-400 flex items-center gap-1 font-medium">
                        <Calendar className="w-3 h-3" /> Joined {user.joined}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className="text-sm font-black text-gray-900">${user.spent.toFixed(2)}</span>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${
                      user.status === 'Active' 
                      ? 'bg-emerald-50 text-emerald-600 border-emerald-100' 
                      : 'bg-rose-50 text-rose-600 border-rose-100'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button title="View Profile" className="p-2.5 bg-gray-50 text-gray-400 hover:text-amber-500 hover:bg-amber-50 rounded-xl transition-all">
                        <ExternalLink className="w-4 h-4" />
                      </button>
                      <button title="Edit User" className="p-2.5 bg-gray-50 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-xl transition-all">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button title={user.status === 'Active' ? 'Block User' : 'Unblock User'} className="p-2.5 bg-gray-50 text-gray-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all">
                        <UserX className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Info */}
        <div className="p-6 bg-gray-50/50 border-t border-gray-50 flex flex-col sm:flex-row justify-between items-center gap-4">
           <p className="text-xs font-bold text-gray-400 uppercase tracking-tighter">
             Showing 4 of 1,248 customers
           </p>
           <div className="flex gap-2">
             <button className="px-4 py-2 text-sm font-bold text-gray-500 bg-white border border-gray-100 rounded-xl hover:bg-gray-50 transition-all">Previous</button>
             <button className="px-4 py-2 text-sm font-bold text-white bg-gray-900 rounded-xl shadow-lg transition-all">Next</button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default UserManagementPage;