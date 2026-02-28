"use client"
import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Navbar from '@/components/dashboard/Navbar';
import Sidebar from '@/components/dashboard/SideBar';
import { SessionProvider } from 'next-auth/react';

interface LayoutProps {
  children: React.ReactNode;
}

const DashboardLayout: React.FC<LayoutProps> = ({ children }) => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  // ইউআরএল থেকে অটোমেটিক পেজ টাইটেল বের করা
  // যেমন: /dashboard/products -> Products
  const getPageTitle = () => {
    if (pathname === '/dashboard') return 'Dashboard';
    const path = pathname.split('/').pop();
    return path ? path.charAt(0).toUpperCase() + path.slice(1) : 'Admin';
  };

  // মোবাইল ভিউতে পেজ চেঞ্জ হলে সাইডবার অটো বন্ধ হবে
  useEffect(() => {
  const timer = setTimeout(() => setSidebarOpen(false), 0);
  return () => clearTimeout(timer); // cleanup
}, [pathname]);


  return (
     <SessionProvider>
    <div className="flex min-h-screen bg-[#FFFBFB] selection:bg-rose-100 selection:text-rose-600">
      
      {/* 1. Mobile Overlay */}
      <div 
        className={`fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300 ${
          isSidebarOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* 2. Sidebar - Fixed width for stability */}
      <div className={`
        fixed inset-y-0 left-0 z-50 transform lg:relative lg:translate-x-0 transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <Sidebar 
          isOpen={isSidebarOpen} 
          setOpen={setSidebarOpen} 
          activePage={getPageTitle()} 
        />
      </div>

      {/* 3. Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        
        {/* Navbar */}
        <Navbar 
          title={getPageTitle()} 
          toggleSidebar={() => setSidebarOpen(!isSidebarOpen)} 
        />
        
        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden">
          <div className="p-4 md:p-8 max-w-[1600px] mx-auto w-full animate-in fade-in duration-500">
           
             {children}
           
          </div>
        </main>
      </div>

    </div>
     </SessionProvider>
  );
};

export default DashboardLayout;