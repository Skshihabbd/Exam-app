/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useState } from 'react';
import { 
  FaUser, FaHeart, FaShoppingBag, FaSignOutAlt, 
  FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaCalendarAlt, FaChevronRight, FaCog 
} from 'react-icons/fa';
import { useSession, signOut } from 'next-auth/react';

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const { data: session } = useSession();

  // Mock Data
  const user = {
    name: session?.user?.name || "User Name",
    email: session?.user?.email || "user@example.com",
    phone: "+880 1712 345678",
    address: "House 12, Road 5, Dhanmondi, Dhaka",
    joined: "January 2024",
    avatar: session?.user?.name?.charAt(0) || "U"
  };

  const orders = [
    { id: "#ORD-7721", date: "10 Feb 2024", status: "Delivered", total: "$120.50" },
    { id: "#ORD-8842", date: "02 Feb 2024", status: "Processing", total: "$45.00" },
  ];

  const tabs = [
    { id: 'profile', label: 'Profile', icon: FaUser },
    { id: 'orders', label: 'Orders', icon: FaShoppingBag },
    { id: 'favorites', label: 'Wishlist', icon: FaHeart },
    { id: 'settings', label: 'Settings', icon: FaCog },
  ];

  return (
    <div className="min-h-screen bg-white">
      
      {/* 1. Header Section (Mobile Optimized) */}
      <div className="bg-gray-900 pt-10 pb-24 md:pb-32 px-4 relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-6 relative z-10">
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-[2.5rem] bg-blue-600 border-4 border-white/10 flex items-center justify-center text-white text-4xl font-black shadow-2xl">
            {user.avatar}
          </div>
          <div className="text-center md:text-left">
            <h1 className="text-3xl font-black text-white">{user.name}</h1>
            <p className="text-blue-400 font-bold uppercase text-xs tracking-widest">{user.email}</p>
          </div>
        </div>
        {/* Decorative Circles */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 rounded-full blur-[120px] opacity-20"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-red-600 rounded-full blur-[120px] opacity-10"></div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 md:-mt-16 pb-12 relative z-20">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* 2. TAB NAVIGATION (Sticky for Mobile) */}
          <div className="w-full lg:w-1/4">
            <div className="bg-white lg:bg-transparent lg:border-none border border-gray-100 rounded-[2rem] p-2 lg:p-0 sticky top-4 z-30 shadow-xl lg:shadow-none">
              <div className="flex lg:flex-col overflow-x-auto no-scrollbar gap-2 p-1">
                {tabs.map((tab) => (
                  <button 
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center justify-center lg:justify-start gap-3 px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all whitespace-nowrap flex-1 lg:flex-none ${
                      activeTab === tab.id 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' 
                      : 'bg-gray-50 text-gray-400 hover:bg-gray-100'
                    }`}
                  >
                    <tab.icon className="text-lg" />
                    <span className={`${activeTab === tab.id ? 'block' : 'hidden lg:block'}`}>{tab.label}</span>
                  </button>
                ))}
                
                <button 
                  onClick={() => signOut()}
                  className="flex lg:hidden items-center justify-center gap-3 px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest bg-red-50 text-red-500"
                >
                  <FaSignOutAlt className="text-lg" />
                </button>
              </div>

              {/* Desktop Logout */}
              <button 
                onClick={() => signOut()}
                className="hidden lg:flex w-full mt-4 items-center gap-3 px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest text-red-500 hover:bg-red-50 transition-all"
              >
                <FaSignOutAlt className="text-lg" /> Logout Account
              </button>
            </div>
          </div>

          {/* 3. Main Content Area */}
          <div className="flex-1">
            <div className="bg-white rounded-[2.5rem] border border-gray-100 p-6 md:p-10 shadow-sm min-h-[500px]">
              
              {/* Profile Tab */}
              {activeTab === 'profile' && (
                <div className="animate-in fade-in duration-500">
                  <h3 className="text-2xl font-black text-gray-900 mb-8 border-b border-gray-50 pb-4">Personal Info</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InfoCard icon={FaUser} label="Full Name" value={user.name} />
                    <InfoCard icon={FaEnvelope} label="Email Address" value={user.email} />
                    <InfoCard icon={FaPhoneAlt} label="Mobile" value={user.phone} />
                    <InfoCard icon={FaCalendarAlt} label="Joined Date" value={user.joined} />
                    <div className="md:col-span-2">
                      <InfoCard icon={FaMapMarkerAlt} label="Full Address" value={user.address} />
                    </div>
                  </div>
                </div>
              )}

              {/* Orders Tab */}
              {activeTab === 'orders' && (
                <div className="animate-in fade-in duration-500">
                  <h3 className="text-2xl font-black text-gray-900 mb-8">Course History</h3>
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-5 border border-gray-50 rounded-3xl hover:border-blue-100 transition-all group">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                            <FaShoppingBag />
                          </div>
                          <div>
                            <p className="font-black text-gray-900 text-sm md:text-base">{order.id}</p>
                            <p className="text-[10px] font-bold text-gray-400 uppercase">{order.date}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-black text-gray-900">{order.total}</p>
                          <span className="text-[9px] font-black uppercase px-2 py-1 bg-green-50 text-green-600 rounded-md">
                            {order.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Favorites Tab */}
              {activeTab === 'favorites' && (
                <div className="animate-in fade-in duration-500 text-center py-20">
                  <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <FaHeart className="text-3xl text-red-500 animate-bounce" />
                  </div>
                  <h3 className="text-xl font-black text-gray-900">Your wishlist is empty</h3>
                  <p className="text-gray-500 text-sm mt-2 mb-8">Start exploring and save courses you love.</p>
                  <button className="bg-black text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl hover:bg-blue-600 transition-all">
                    Browse Courses
                  </button>
                </div>
              )}

            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const InfoCard = ({ icon: Icon, label, value }: any) => (
  <div className="p-6 border border-gray-50 rounded-[2rem] bg-gray-50/30 hover:bg-white hover:border-blue-100 transition-all duration-300">
    <div className="flex items-center gap-2 mb-3">
      <Icon className="text-blue-600 text-sm" />
      <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{label}</span>
    </div>
    <p className="text-gray-900 font-bold text-sm md:text-base">{value || "Not Set"}</p>
  </div>
);

export default ProfilePage;