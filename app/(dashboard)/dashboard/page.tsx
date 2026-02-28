/* eslint-disable react/no-unescaped-entities */
import React from 'react';

import { ShoppingBag, Users, DollarSign, Package, Plus } from 'lucide-react';

import DashboardLayout from '../layout';
import StatsCard from '@/components/dashboard/StatCards';
import ProductCard from '@/components/dashboard/ProductCard';
import Link from 'next/link';

const Dashboard: React.FC = () => {
  // Mock Data
  const sampleProducts = [
    { name: "Crystal Rose Lamp", price: 45, stock: 12, category: "Home Decor", image: "https://images.unsplash.com/photo-1534073828943-f801091bb18c?auto=format&fit=crop&q=80&w=400" },
    { name: "Handmade Scented Candle", price: 25, stock: 0, category: "Wellness", image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=400" },
    { name: "Couple's Initial Necklace", price: 89, stock: 5, category: "Jewelry", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=400" },
    { name: "Crystal Rose Lamp", price: 45, stock: 12, category: "Home Decor", image: "https://images.unsplash.com/photo-1534073828943-f801091bb18c?auto=format&fit=crop&q=80&w=400" },
    { name: "Handmade Scented Candle", price: 25, stock: 0, category: "Wellness", image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=400" },
    { name: "Couple's Initial Necklace", price: 89, stock: 5, category: "Jewelry", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=400" },
  ];

  return (
     
      <div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Welcome Back, Admin! ✨</h2>
          <p className="text-gray-500">Here's what's happening in your shop today.</p>
        </div>
        <Link href="/products/create" >
        <button className="flex items-center cursor-pointer justify-center gap-2 bg-gradient-to-r from-amber-500 to-rose-400 text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-rose-100 hover:scale-105 transition-transform">
          <Plus className="w-5 h-5" />
          <span>Add New Gift</span>
        </button></Link>
      </div>

      {/* 2. Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatsCard 
          title="Revenue" 
          value="$12,840" 
          icon={DollarSign} 
          color="bg-amber-100 text-amber-600" 
          trend="+15% vs last month"
        />
        <StatsCard 
          title="Orders" 
          value="342" 
          icon={ShoppingBag} 
          color="bg-rose-100 text-rose-600" 
          trend="+8% from yesterday"
        />
        <StatsCard 
          title="Customers" 
          value="1,120" 
          icon={Users} 
          color="bg-orange-100 text-orange-600" 
          trend="+12% growth"
        />
        <StatsCard 
          title="Total Stock" 
          value="2,450" 
          icon={Package} 
          color="bg-rose-100 text-rose-500" 
          trend="50 items low stock"
        />
      </div>

      {/* 3. Featured Products Grid Section */}
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-xl font-bold text-gray-800">New Arrivals</h3>
        <button className="text-rose-500 font-semibold text-sm hover:underline">View All Inventory</button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {sampleProducts.map((product, idx) => (
          <ProductCard key={idx} {...product} />
        ))}
      </div>
      </div>
   
  );
};

export default Dashboard;