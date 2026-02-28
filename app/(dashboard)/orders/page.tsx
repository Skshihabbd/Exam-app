"use client";
import React, { useState } from 'react';
import { 
  ShoppingBag, Clock, User, DollarSign, 
  ChevronRight, Filter, Search, Calendar,
  CheckCircle2, Truck, AlertCircle
} from 'lucide-react';

const OrderPage = () => {
  // Mock Data: প্রতিদিনের অর্ডার আলাদা করার জন্য ডাটা স্ট্রাকচার
  const orderGroups = [
    {
      date: "Today, 11 Feb 2026",
      orders: [
        { id: "#ORD-9921", customer: "Arif Ahmed", items: 3, total: 120.50, time: "10:30 AM", status: "Processing", avatar: "AA" },
        { id: "#ORD-9922", customer: "Sadia Islam", items: 1, total: 45.00, time: "09:15 AM", status: "Pending", avatar: "SI" },
      ]
    },
    {
      date: "Yesterday, 10 Feb 2026",
      orders: [
        { id: "#ORD-9915", customer: "Rakib Hasan", items: 2, total: 89.99, time: "08:45 PM", status: "Shipped", avatar: "RH" },
        { id: "#ORD-9914", customer: "Tania Sultana", items: 5, total: 210.00, time: "04:20 PM", status: "Delivered", avatar: "TS" },
        { id: "#ORD-9913", customer: "Kamal Hossain", items: 2, total: 55.40, time: "11:00 AM", status: "Delivered", avatar: "KH" },
      ]
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'Shipped': return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'Processing': return 'bg-amber-50 text-amber-600 border-amber-100';
      default: return 'bg-rose-50 text-rose-600 border-rose-100';
    }
  };

  return (
    <div className="space-y-8 pb-10">
      {/* Header & Stats */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-gray-900">Orders Central</h2>
          <p className="text-gray-500 font-medium">Monitor and manage your daily gift deliveries</p>
        </div>
        
        <div className="flex gap-2 bg-white p-1.5 rounded-2xl border border-gray-100 shadow-sm">
          <div className="px-4 py-2 bg-amber-50 rounded-xl text-center">
            <p className="text-[10px] uppercase font-black text-amber-600">Pending</p>
            <p className="text-xl font-black text-gray-800">12</p>
          </div>
          <div className="px-4 py-2 bg-rose-50 rounded-xl text-center">
            <p className="text-[10px] uppercase font-black text-rose-600">Ready</p>
            <p className="text-xl font-black text-gray-800">08</p>
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search by Order ID or Customer name..."
            className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-[20px] focus:ring-2 focus:ring-amber-200 outline-none transition-all shadow-sm"
          />
        </div>
        <button className="flex items-center justify-center gap-2 bg-white border border-gray-100 px-6 py-4 rounded-[20px] font-bold text-gray-700 hover:bg-gray-50 shadow-sm">
          <Filter className="w-5 h-5" /> Filters
        </button>
      </div>

      {/* Orders List Grouped by Date */}
      <div className="space-y-10">
        {orderGroups.map((group, idx) => (
          <div key={idx} className="space-y-4">
            <div className="flex items-center gap-4">
               <div className="h-px flex-1 bg-gray-100"></div>
               <span className="flex items-center gap-2 text-sm font-black text-gray-400 uppercase tracking-widest bg-gray-50 px-4 py-1 rounded-full border border-gray-100">
                  <Calendar className="w-4 h-4" /> {group.date}
               </span>
               <div className="h-px flex-1 bg-gray-100"></div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {group.orders.map((order) => (
                <div 
                  key={order.id} 
                  className="group bg-white border border-gray-100 p-5 rounded-[30px] hover:shadow-xl hover:shadow-rose-100/50 transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  {/* Left: Customer Info */}
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-amber-100 to-rose-100 rounded-2xl flex items-center justify-center text-amber-700 font-black text-lg border border-white shadow-sm">
                      {order.avatar}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-black text-gray-800 text-lg leading-none">{order.customer}</h3>
                        <span className="text-[10px] bg-gray-900 text-white px-2 py-0.5 rounded-md font-bold">{order.id}</span>
                      </div>
                      <div className="flex items-center gap-3 mt-2 text-sm text-gray-400 font-medium">
                        <span className="flex items-center gap-1"><ShoppingBag className="w-3.5 h-3.5" /> {order.items} Items</span>
                        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {order.time}</span>
                      </div>
                    </div>
                  </div>

                  {/* Middle: Status & Price */}
                  <div className="flex flex-row md:flex-col items-center md:items-end justify-between gap-2">
                    <span className="text-2xl font-black text-gray-900">${order.total.toFixed(2)}</span>
                    <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] font-black uppercase tracking-wider ${getStatusColor(order.status)}`}>
                       {order.status === 'Delivered' && <CheckCircle2 className="w-3 h-3" />}
                       {order.status === 'Shipped' && <Truck className="w-3 h-3" />}
                       {order.status === 'Processing' && <Clock className="w-3 h-3" />}
                       {order.status === 'Pending' && <AlertCircle className="w-3 h-3" />}
                       {order.status}
                    </div>
                  </div>

                  {/* Right: Actions */}
                  <div className="flex items-center gap-2 border-t md:border-t-0 pt-4 md:pt-0">
                    <button className="flex-1 md:flex-none px-6 py-3 bg-gray-50 hover:bg-amber-500 hover:text-white text-gray-700 rounded-2xl font-bold text-sm transition-all">
                      View Details
                    </button>
                    <button className="p-3 bg-gray-50 hover:bg-rose-50 rounded-2xl text-gray-400 hover:text-rose-500 transition-all">
                       <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderPage;