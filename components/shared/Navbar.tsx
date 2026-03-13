/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import Swal from "sweetalert2";
import { Heart, User, Menu, X, LogOut, LayoutDashboard } from "lucide-react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { data: session, status } = useSession();
  const pathname = usePathname();

  const handleSignOut = async () => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You will be logged out of your session!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#000000",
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
    { name: "About", href: "/about" },
    // আরও লিংক এখানে যোগ করতে পারেন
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
          {/* 1. Left: Logo */}
          <div className="flex-shrink-0 w-48">
            {" "}
            {/* Fixed width to balance center */}
            <Link href="/" className="flex-shrink-0">
              <h1 className="text-2xl font-black text-black tracking-tighter">
                Infinity<span className="text-red-600">Loop</span>
              </h1>
            </Link>
          </div>

          {/* 2. Middle: Desktop Navigation (Centering happens here) */}
          <div className="hidden md:flex flex-1 justify-center space-x-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-bold transition-all duration-200 uppercase tracking-widest relative group ${
                  pathname === link.href
                    ? "text-red-600"
                    : "text-black hover:text-red-600"
                }`}
              >
                {link.name}
                {/* Active Indicator */}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-red-600 transition-all duration-300 ${
                    pathname === link.href ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                ></span>
              </Link>
            ))}
          </div>

          {/* 3. Right: Icons & Profile */}
          <div className="hidden md:flex items-center justify-end space-x-5 w-48">
            {/* {session?.user?.role === "user" && (
              <Link href="/">
                <button className="p-2 text-black hover:text-red-600 transition-colors relative">
                  <Heart className="w-5 h-5" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-600 rounded-full border border-white"></span>
                </button>
              </Link>
            )} */}

            {session ? (
              <div className="relative">
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center gap-2 p-1 border-2 border-black rounded-full hover:bg-black hover:text-white transition-all overflow-hidden"
                >
                  <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-white text-xs font-bold">
                    {session.user?.name?.charAt(0) || "U"}
                  </div>
                  <span className="text-xs font-bold pr-2 max-w-[80px] truncate">
                    {session.user?.name?.split(" ")[0]}
                  </span>
                </button>

                {isProfileOpen && (
                  <div className="absolute right-0 mt-3 w-48 bg-white border-2 border-black shadow-[8px_8px_0px_rgba(0,0,0,1)] py-2">
                    {session.user?.role === "admin" ? (
                      <Link
                        href="/dashboard"
                        className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-black hover:bg-gray-50"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        <LayoutDashboard className="w-4 h-4" /> Dashboard
                      </Link>
                    ) : (
                      <Link
                        href="/studentdashboard"
                        className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-black hover:bg-gray-50"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        <User className="w-4 h-4" /> Profile
                      </Link>
                    )}
                    <hr className="my-1 border-gray-200" />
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
            {isMenuOpen ? (
              <X className="w-7 h-7" />
            ) : (
              <Menu className="w-7 h-7" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t-2 border-black p-4 space-y-4 animate-in slide-in-from-top duration-300">
          {/* User Info (Only if Session exists) */}
          {session && (
            <div className="flex items-center gap-3 p-3 bg-gray-50 border border-gray-100 mb-2">
              <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center text-white text-lg font-black">
                {session.user?.name?.charAt(0) || "U"}
              </div>
              <div>
                <p className="text-black font-black leading-none">
                  {session.user?.name}
                </p>
                <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mt-1">
                  {session.user?.role || "Student"}
                </p>
              </div>
            </div>
          )}

          {/* Regular Navigation Links */}
          <div className="space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`block py-3 px-2 font-black text-lg border-b border-gray-50 uppercase tracking-tighter ${
                  pathname === link.href ? "text-red-600" : "text-black"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Auth & Profile Specific Links */}
          <div className="pt-2 space-y-3">
            {session ? (
              <>
                {/* Dashboard or Profile Link with Icon */}
                {session.user?.role === "admin" ? (
                  <Link
                    href="/dashboard"
                    className="flex items-center gap-3 w-full py-3 px-4 bg-gray-100 text-black font-bold uppercase tracking-widest text-sm"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <LayoutDashboard className="w-5 h-5 text-red-600" />{" "}
                    Dashboard
                  </Link>
                ) : (
                  <Link
                    href="/studentdashboard"
                    className="flex items-center gap-3 w-full py-3 px-4 bg-gray-100 text-black font-bold uppercase tracking-widest text-sm"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <User className="w-5 h-5 text-red-600" /> My Profile
                  </Link>
                )}

                {/* Logout Button */}
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    handleSignOut();
                  }}
                  className="flex items-center justify-center gap-2 w-full py-4 bg-red-600 text-white font-black uppercase tracking-[0.2em] text-sm shadow-[4px_4px_0px_rgba(0,0,0,1)]"
                >
                  <LogOut className="w-5 h-5" /> Logout
                </button>
              </>
            ) : (
              /* Login Button for Guests */
              <Link
                href="/login"
                className="flex items-center justify-center gap-2 w-full py-4 bg-black text-white font-black uppercase tracking-[0.2em] text-sm"
                onClick={() => setIsMenuOpen(false)}
              >
                <User className="w-5 h-5" /> Login to Platform
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
