"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import Swal from "sweetalert2";
import {
  Search,
  Heart,
  ShoppingCart,
  User,
  Menu,
  X,
  LogOut,
  LayoutDashboard,
} from "lucide-react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { data: session, status } = useSession();
  const pathname = usePathname();
  const cartItemCount = 3;
  const handleSignOut = async () => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You will be logged out of your session!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626", // red-600
      cancelButtonColor: "#000000", // black
      confirmButtonText: "Yes, logout!",
      background: "#fff",
      customClass: {
        popup: "rounded-[24px]",
        confirmButton: "rounded-xl px-6 py-2",
        cancelButton: "rounded-xl px-6 py-2",
      },
    });

    if (result.isConfirmed) {
      await signOut({ callbackUrl: "/", redirect: true });
    }
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "All Courses", href: "/allcourse" },
    { name: "Live Exam", href: "/liveexam" },
    { name: "About", href: "/about" },
  ];

  if (status === "loading") {
    return (
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center h-20 animate-pulse">
          <div className="w-32 h-8 bg-gray-200 rounded-md"></div>
          <div className="hidden md:flex space-x-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="w-16 h-6 bg-gray-100 rounded-md"></div>
            ))}
          </div>
          <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center gap-10">
            <Link href="/" className="flex-shrink-0">
              <h1 className="text-2xl font-black text-black tracking-tighter">
                Infinity<span className="text-red-600">Loop</span>
              </h1>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-bold transition-all duration-200 uppercase tracking-wide ${
                    pathname === link.href
                      ? "text-red-600  border-red-600"
                      : "text-black hover:text-red-600"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Right Side Icons */}
          <div className="hidden md:flex items-center space-x-5">
            {/* Search Bar */}
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-black transition-colors" />
              <input
                type="text"
                placeholder="Search..."
                className="w-48 pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-none text-xs focus:outline-none focus:border-black transition-all focus:w-64"
              />
            </div>

            {/* Wishlist */}
            {session?.user?.role === "user" && (
              <Link href="/">
                <button className="p-2 text-black hover:text-red-600 transition-colors relative">
                  <Heart className="w-5 h-5" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-600 rounded-full border border-white"></span>
                </button>
              </Link>
            )}

            {/* Cart */}
            <button className="p-2 text-black hover:text-red-600 transition-colors relative">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {cartItemCount}
              </span>
            </button>

            {/* User Session */}
            {session ? (
              <div className="relative">
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center gap-2 p-1 border border-black rounded-full hover:bg-black hover:text-white transition-all"
                >
                  <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-white text-xs font-bold">
                    {session.user?.name?.charAt(0) || "U"}
                  </div>
                  <span className="text-xs font-bold pr-2">
                    {session.user?.name?.split(" ")[1]}
                  </span>
                </button>

                {/* Dropdown */}
                {isProfileOpen && (
                  <div className="absolute right-0 mt-3 w-48 bg-white border border-black shadow-[8px_8px_0px_rgba(0,0,0,0.1)] py-2">
                    {session.user?.role === "admin" ? (
                      <Link
                        href="/dashboard"
                        className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-black hover:bg-gray-50"
                      >
                        <LayoutDashboard className="w-4 h-4" /> Dashboard
                      </Link>
                    ) : (
                      <Link
                        href="/profile"
                        className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-black hover:bg-gray-50"
                      >
                        <User className="w-4 h-4" /> Profile
                      </Link>
                    )}
                    <hr className="my-1 border-gray-100" />
                    <button
                      onClick={handleSignOut}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm font-bold text-red-600 hover:bg-red-50"
                    >
                      <LogOut className="w-4 h-4" /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href="/login"
                className="flex items-center space-x-2 bg-black text-white px-6 py-2.5 rounded-none font-bold hover:bg-red-600 transition-all duration-300"
              >
                <User className="w-4 h-4" />
                <span className="text-sm uppercase tracking-widest">Login</span>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-black"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-black p-4 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="block py-2 text-black font-black text-lg border-b border-gray-50"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          {session ? (
            <button
              onClick={handleSignOut}
              className="w-full py-3 bg-red-600 text-white font-bold uppercase tracking-widest"
            >
              Logout
            </button>
          ) : (
            <Link
              href="/login"
              className="block w-full text-center py-3 bg-black text-white font-bold uppercase tracking-widest"
              onClick={() => setIsMenuOpen(false)}
            >
              Login
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}