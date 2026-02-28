/* eslint-disable react/no-unescaped-entities */
"use client";
import Link from 'next/link';
import { Home, ArrowLeft, Ghost, Search, Gift } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-[#FFFBFB] flex items-center justify-center px-6 py-24 relative overflow-hidden">
      
      {/* Decorative Background Elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-rose-100 rounded-full blur-[120px] opacity-50"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-amber-100 rounded-full blur-[120px] opacity-50"></div>

      <div className="max-w-2xl w-full text-center relative z-10">
        
        {/* Animated Icon Section */}
        <div className="relative mb-8 inline-block">
          <div className="bg-gradient-to-br from-amber-50 to-rose-50 p-12 rounded-[40px] shadow-inner border border-white">
             {/* 404 with floating animation */}
             <div className="flex items-center justify-center gap-4 animate-bounce duration-[2000ms]">
                <span className="text-8xl font-black text-amber-500/20">4</span>
                <div className="w-24 h-24 bg-gradient-to-tr from-amber-400 to-rose-400 rounded-3xl rotate-12 flex items-center justify-center shadow-xl">
                   <Gift className="w-12 h-12 text-white" />
                </div>
                <span className="text-8xl font-black text-rose-500/20">4</span>
             </div>
          </div>
          
          {/* Small Floating Icons */}
          <Search className="absolute -top-4 -right-4 w-10 h-10 text-rose-300 animate-pulse" />
          <Ghost className="absolute -bottom-6 -left-6 w-12 h-12 text-amber-300 animate-bounce" />
        </div>

        {/* Text Content */}
        <div className="space-y-4">
          <h2 className="text-4xl md:text-5xl font-black text-gray-800 tracking-tight">
            Oops! This gift is <br />
            <span className="bg-gradient-to-r from-amber-600 to-rose-500 bg-clip-text text-transparent">nowhere to be found.</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-md mx-auto leading-relaxed">
            The page you're looking for might have been moved, deleted, or never existed in our collection.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link 
            href="/" 
            className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-rose-400 text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-rose-100 hover:scale-105 transition-all w-full sm:w-auto justify-center"
          >
            <Home className="w-5 h-5" />
            Back to Home
          </Link>
          
          <button 
            onClick={() => window.history.back()}
            className="flex items-center gap-2 bg-white text-gray-700 border border-amber-100 px-8 py-4 rounded-2xl font-bold hover:bg-amber-50 transition-all w-full sm:w-auto justify-center shadow-sm"
          >
            <ArrowLeft className="w-5 h-5" />
            Go Back
          </button>
        </div>

        {/* Help Link */}
        <p className="mt-12 text-sm text-gray-400">
          Need help finding something? <Link href="/contact" className="text-rose-400 font-bold hover:underline">Contact Support</Link>
        </p>
      </div>

      {/* CSS Animation for subtle movements */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </div>
  );
};

export default NotFoundPage;