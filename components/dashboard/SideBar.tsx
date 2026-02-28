"use client";
import React from "react";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Tags,
  Users,
  BarChart3,
  Gift,
  Heart,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface SidebarProps {
  isOpen: boolean;
  setOpen: (open: boolean) => void;
  activePage: string;
}

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { name: "Live Exam", icon: Package, path: "/products" },
  { name: "Orders", icon: ShoppingCart, path: "/orders" },
  { name: "AddCategory", icon: Tags, path: "/addcategory" },
  { name: "AllUser", icon: Users, path: "alluser" },
  { name: "Analytics", icon: BarChart3, path: "/dashboard/analytics" },
  { name: "Offers", icon: Gift, path: "/dashboard/offers" },
];

const Sidebar: React.FC<SidebarProps> = ({ isOpen, setOpen, activePage }) => {
  const router = useRouter();

  const handleNavigation = (path: string) => {
    router.push(path);
    setOpen(false); // Mobile view: close sidebar on navigation
  };

  return (
    <aside
      className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-amber-100 
        transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 h-screen
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        flex flex-col justify-between
      `}
    >
      {/* Logo + Mobile Close Button */}
      <div className="p-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-amber-500 to-rose-400 p-2.5 rounded-2xl shadow-lg shadow-amber-200">
            <Heart className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-black text-gray-800 tracking-tight">
           <Link href={"/"}> Giftly.</Link>
          </span>
        </div>
        <button
          onClick={() => setOpen(false)}
          className="lg:hidden p-2 text-gray-400 hover:text-gray-700"
        >
          <X />
        </button>
      </div>

      {/* Menu Items */}
      <nav className="px-4 mt-6 flex-1 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = activePage.toLowerCase() === item.name.toLowerCase();
          return (
            <button
              key={item.name}
              onClick={() => handleNavigation(item.path)}
              className={`
                w-full flex items-center cursor-pointer gap-4 px-6 py-4 rounded-2xl transition-all duration-300
                ${isActive
                  ? "bg-gradient-to-r from-amber-50 to-rose-50 text-amber-600 font-bold shadow-sm"
                  : "text-gray-500 hover:bg-rose-50/50 hover:text-rose-500"
                }
              `}
            >
              <item.icon className={`w-5 h-5 ${isActive ? "text-amber-500" : ""}`} />
              <span className="text-sm tracking-wide">{item.name}</span>
              {isActive && <div className="ml-auto w-1.5 h-6 bg-amber-400 rounded-full" />}
            </button>
          );
        })}
      </nav>

      {/* Pro Plan Card */}
      <div className="px-4 pb-8">
        <div className="bg-gradient-to-br from-rose-50 to-amber-50 p-6 rounded-3xl border border-white">
          <p className="text-xs font-bold text-amber-800 uppercase mb-2">Pro Plan</p>
          <p className="text-xs text-amber-600/80 mb-4">
            Unlock advanced analytics and bulk orders.
          </p>
          <button className="w-full py-2 bg-white text-amber-600 rounded-xl text-xs font-bold shadow-sm border border-amber-100 hover:bg-amber-50">
            Upgrade Now
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
