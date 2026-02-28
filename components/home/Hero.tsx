"use client"
import { BookOpen, ArrowRight, PlayCircle, Star, ShieldCheck, Sparkles, GraduationCap } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative bg-white overflow-hidden pt-16 pb-24 lg:pt-24 lg:pb-32">
      {/* Google-style Soft Background Orbs */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-red-50 rounded-full blur-3xl opacity-50 z-0"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-gray-50 rounded-full blur-3xl opacity-60 z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Content - Focused on Clarity */}
          <div className="space-y-10">
            <div className="inline-flex items-center gap-2 bg-red-50 border border-red-100 px-4 py-1.5 rounded-full">
              <Sparkles className="w-4 h-4 text-red-600" />
              <span className="text-red-700 text-sm font-bold tracking-tight">
                New for 2026: AI-Powered Learning
              </span>
            </div>

            <div className="space-y-6">
              <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-[1.1] tracking-tight">
                Education that <br />
                <span className="text-red-600">moves</span> you forward.
              </h1>

              <p className="text-xl text-gray-600 leading-relaxed max-w-xl font-medium">
                Access world-class instruction and professional tools. 
                Our platform combines Google-inspired simplicity with 
                industry-level depth.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link href="/courses">
                <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center gap-3 shadow-lg shadow-red-200">
                  Get Started for Free
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
              
              <Link href="/demo">
                <button className="flex items-center gap-3 px-8 py-4 bg-white border border-gray-200 text-gray-700 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all shadow-sm">
                  <PlayCircle className="w-6 h-6 text-red-600" />
                  See how it works
                </button>
              </Link>
            </div>

            {/* Subtle Social Proof */}
            <div className="flex items-center gap-6 pt-6">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden shadow-sm">
                     <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="user" />
                  </div>
                ))}
              </div>
              <div className="text-sm font-medium text-gray-500">
                <span className="text-black font-bold">12k+</span> students are already learning.
              </div>
            </div>
          </div>

          {/* Right Content - Inspired by the Cards in your Image */}
          <div className="relative">
            {/* Main Interactive Card */}
            <div className="relative z-20 bg-white border border-gray-100 rounded-[2.5rem] p-4 shadow-2xl shadow-gray-200/50">
              <div className="bg-[#E8F0FE] rounded-[2rem] aspect-[4/3] flex flex-col items-center justify-center relative overflow-hidden group">
                {/* Abstract Shapes like Google's design */}
                <div className="absolute top-10 right-10 w-20 h-20 bg-blue-400/20 rounded-full blur-xl animate-pulse"></div>
                <div className="absolute bottom-10 left-10 w-32 h-32 bg-red-400/10 rounded-full blur-2xl"></div>
                
                <GraduationCap className="w-44 h-44 text-[#1A73E8] opacity-90 group-hover:scale-105 transition-transform duration-700" strokeWidth={1.5} />
                
                {/* Floating "AI Guide" Badge */}
                <div className="absolute bottom-8 right-8 bg-white/90 backdrop-blur-md border border-white p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce-slow">
                  <div className="bg-red-600 p-2 rounded-lg">
                    <ShieldCheck className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Verified</p>
                    <p className="text-xs font-bold text-black italic">Quality Guaranteed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Secondary Background Card (Simulating Stack) */}
            <div className="absolute top-10 right-[-20px] w-full h-full border border-gray-100 bg-white/50 rounded-[2.5rem] z-10 translate-x-4 translate-y-4"></div>

            {/* Icon Badges */}
            <div className="absolute -top-6 -right-6 w-20 h-20 bg-yellow-100 rounded-3xl flex items-center justify-center rotate-12 shadow-lg z-30">
               <Star className="w-10 h-10 text-yellow-500 fill-yellow-500" />
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}