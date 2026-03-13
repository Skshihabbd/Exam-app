"use client";

import React, { useState } from "react";
import { SessionProvider, signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  BookOpen, 
  Trophy, 
  FileText, 
  User, 
  LogOut, 
  Menu, 
  X, 
  Bell,
  Settings,
  ChevronRight
} from "lucide-react";

// --- ড্যাশবোর্ড নেভিগেশন লিংকসমূহ ---
const sidebarLinks = [
  { name: "Overview", href: "/studentdashboard", icon: LayoutDashboard },
  { name: "My Courses", href: "/dashboard/courses", icon: BookOpen },
  { name: "Live Exams", href: "/dashboard/exams", icon: Trophy },
  { name: "Question Bank", href: "/dashboard/questions", icon: FileText },
  { name: "Profile", href: "/dashboard/profile", icon: User },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

const DashboardContent = ({ children }: { children: React.ReactNode }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { data: session } = useSession();
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* 1. Sidebar (Desktop & Mobile) */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-black text-white transform transition-transform duration-300 ease-in-out border-r-4 border-red-600
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0 md:static md:inset-0
      `}>
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="h-20 flex items-center justify-between px-6 border-b border-gray-800">
            <Link href="/" className="text-xl font-black tracking-tighter">
              INFINITY<span className="text-red-600">LOOP</span>
            </Link>
            <button className="md:hidden text-white" onClick={() => setIsSidebarOpen(false)}>
              <X size={24} />
            </button>
          </div>

          {/* User Info (Sidebar) */}
          <div className="p-6 bg-red-600/5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-none bg-red-600 flex items-center justify-center font-black">
                {session?.user?.name?.charAt(0) || "S"}
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-black truncate">{session?.user?.name || "Student"}</p>
                <p className="text-[10px] uppercase font-bold text-gray-400">Student Portal</p>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
            {sidebarLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsSidebarOpen(false)}
                  className={`
                    flex items-center justify-between px-4 py-3 font-bold text-sm uppercase tracking-widest transition-all
                    ${isActive 
                      ? "bg-red-600 text-white shadow-[4px_4px_0px_rgba(255,255,255,0.2)]" 
                      : "text-gray-400 hover:bg-gray-900 hover:text-white"
                    }
                  `}
                >
                  <div className="flex items-center gap-3">
                    <link.icon size={18} />
                    {link.name}
                  </div>
                  {isActive && <ChevronRight size={14} />}
                </Link>
              );
            })}
          </nav>

          {/* Logout Button */}
          <div className="p-4 border-t border-gray-800">
            <button 
              onClick={() => signOut({ callbackUrl: "/" })}
              className="flex items-center gap-3 w-full px-4 py-3 text-gray-400 font-bold hover:text-red-600 transition-colors uppercase text-xs tracking-widest"
            >
              <LogOut size={18} /> Logout
            </button>
          </div>
        </div>
      </aside>

      {/* 2. Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* Top Bar */}
        <header className="h-20 bg-white border-b-2 border-black flex items-center justify-between px-4 md:px-8 sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <button 
              className="md:hidden p-2 bg-black text-white" 
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu size={20} />
            </button>
            <h2 className="hidden md:block text-lg font-black uppercase tracking-tighter text-black">
              Student Dashboard
            </h2>
          </div>

          <div className="flex items-center gap-3 md:gap-6">
            {/* Notification */}
            <button className="relative p-2 text-gray-400 hover:text-red-600 transition-colors">
              <Bell size={22} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-600 rounded-full border-2 border-white"></span>
            </button>

            {/* Profile Dropdown Placeholder */}
            <div className="flex items-center gap-3 border-l pl-4 md:pl-6 border-gray-200">
              <div className="text-right hidden sm:block">
                <p className="text-[10px] font-black text-gray-400 uppercase leading-none">Welcome back,</p>
                <p className="text-xs font-black text-black uppercase">{session?.user?.name?.split(" ")[0]}</p>
              </div>
              <div className="w-10 h-10 border-2 border-black flex items-center justify-center font-black bg-white shadow-[3px_3px_0px_rgba(0,0,0,1)]">
                 {session?.user?.name?.charAt(0) || "U"}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
};

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <SessionProvider>
      <DashboardContent>{children}</DashboardContent>
    </SessionProvider>
  );
};

export default Layout;