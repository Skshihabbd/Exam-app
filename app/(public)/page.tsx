/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React from "react";
import Link from "next/link";
import { 
  BookOpen, 
  Trophy, 
  FileText, 
  GraduationCap, 
  
  ArrowRight, 
  Download,
  CheckCircle
} from "lucide-react";

const HomePage = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* 1. Hero Section */}
      <section className="relative bg-black text-white py-20 px-4 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-red-600/10 skew-x-12 transform translate-x-20"></div>
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center relative z-10">
          <span className="bg-red-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6 animate-bounce">
            Standard Education Platform in BD
          </span>
          <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
            আপনার প্রস্তুতির পূর্ণাঙ্গ <br /> 
            <span className="text-red-600">ডিজিটাল পার্টনার</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mb-10">
            বিসিএস, সরকারি চাকরি এবং একাডেমিক অ্যাডমিশন প্রস্তুতির জন্য বাংলাদেশের সবচেয়ে নির্ভরযোগ্য প্ল্যাটফর্ম। 
            পড়ুন, পরীক্ষা দিন এবং নিজেকে এগিয়ে রাখুন।
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/studentdashboard" className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 font-bold rounded-none transition-all flex items-center gap-2">
              শুরু করুন <ArrowRight size={20} />
            </Link>
            <Link href="/ebooks" className="border-2 border-white hover:bg-white hover:text-black text-white px-8 py-4 font-bold rounded-none transition-all flex items-center gap-2">
              ই-বুক লাইব্রেরি <FileText size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Stats Section */}
      <div className="max-w-7xl mx-auto px-4 -mt-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-white p-8 shadow-2xl border-b-4 border-red-600">
          {[
            { label: "Active Students", value: "50K+", icon: <GraduationCap className="text-red-600"/> },
            { label: "Question Bank", value: "100K+", icon: <BookOpen className="text-red-600"/> },
            { label: "Mock Exams", value: "500+", icon: <Trophy className="text-red-600"/> },
            { label: "E-Books", value: "200+", icon: <Download className="text-red-600"/> },
          ].map((item, idx) => (
            <div key={idx} className="text-center flex flex-col items-center border-r last:border-0 border-gray-100">
              <div className="mb-2">{item.icon}</div>
              <h3 className="text-2xl font-black text-black">{item.value}</h3>
              <p className="text-gray-500 text-xs uppercase font-bold tracking-tighter">{item.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Categories Section */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-black text-black uppercase tracking-tighter inline-block border-b-4 border-red-600 pb-2">
            আপনি কি প্রস্তুতি নিচ্ছেন?
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Govt Jobs & BCS */}
          <CategoryCard 
            title="BCS & Govt. Jobs"
            desc="বিসিএস প্রিলিমিনারি এবং অন্যান্য সরকারি চাকরির জন্য স্পেশাল কোর্স ও মডেল টেস্ট।"
            features={["BCS Question Bank", "Daily Live Exam", "Job Solution PDF"]}
            color="bg-black"
            btnColor="bg-red-600"
          />
          
          {/* Academic 9-12 */}
          <CategoryCard 
            title="Class 9 - 12"
            desc="নবম থেকে দ্বাদশ শ্রেণীর একাডেমিক প্রস্তুতি এবং বোর্ড পরীক্ষার শর্ট সিলেবাস কোর্স।"
            features={["Chapter-wise Note", "Board Questions", "Video Lessons"]}
            color="bg-white border-2 border-black"
            btnColor="bg-black"
            darkText={true}
          />

          {/* Admission Preparation */}
          <CategoryCard 
            title="Admission Prep"
            desc="মেডিকেল, ইঞ্জিনিয়ারিং এবং বিশ্ববিদ্যালয় ভর্তি পরীক্ষার পূর্ণাঙ্গ গাইডলাইন।"
            features={["University Admission", "Medical Question Bank", "Engineering Prep"]}
            color="bg-red-600"
            btnColor="bg-black"
          />
        </div>
      </section>

      {/* 4. Latest Updates / Notice */}
      <section className="bg-gray-50 py-16 px-4 border-t border-gray-200">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="md:w-1/2">
            <h2 className="text-4xl font-black mb-6 uppercase tracking-tighter leading-none">
              সেরা সব <span className="text-red-600">ই-বুক</span> এবং স্টাডি মেটেরিয়াল
            </h2>
            <p className="text-gray-600 mb-8">
              আমাদের আর্কাইভে পাবেন ১০,০০০ এরও বেশি ফ্রি এবং প্রিমিয়াম স্টাডি মেটেরিয়াল যা আপনার প্রস্তুতিকে করবে আরও সহজ।
            </p>
            <ul className="space-y-3 mb-8">
              {["Exclusive PDF Notes", "Recent Job Solutions", "Model Test Sheets"].map((item, i) => (
                <li key={i} className="flex items-center gap-2 font-bold text-sm">
                  <CheckCircle size={18} className="text-red-600" /> {item}
                </li>
              ))}
            </ul>
            <button className="bg-black text-white px-8 py-3 font-bold hover:bg-red-600 transition-all uppercase tracking-widest text-sm">
              ব্রাউজ লাইব্রেরি
            </button>
          </div>
          <div className="md:w-1/2 grid grid-cols-2 gap-4">
            <div className="h-64 bg-gray-200 animate-pulse border-4 border-black"></div>
            <div className="h-64 bg-red-600 flex items-center justify-center p-6 text-white font-black text-2xl text-center">
               E-BOOK <br/> STORE
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Helper Component for Cards
const CategoryCard = ({ title, desc, features, color, btnColor, darkText = false }: any) => (
  <div className={`${color} p-8 shadow-[12px_12px_0px_rgba(0,0,0,0.1)] hover:shadow-none transition-all duration-300 flex flex-col justify-between`}>
    <div>
      <h3 className={`text-2xl font-black mb-4 uppercase ${darkText ? 'text-black' : 'text-white'}`}>{title}</h3>
      <p className={`mb-6 text-sm ${darkText ? 'text-gray-600' : 'text-gray-200'}`}>{desc}</p>
      <ul className="mb-8 space-y-2">
        {features.map((f: string, i: number) => (
          <li key={i} className={`text-xs font-bold flex items-center gap-2 ${darkText ? 'text-black' : 'text-white'}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${darkText ? 'bg-red-600' : 'bg-white'}`}></span> {f}
          </li>
        ))}
      </ul>
    </div>
    <button className={`${btnColor} text-white w-full py-3 font-bold uppercase tracking-widest text-xs hover:scale-105 transition-transform`}>
      বিস্তারিত দেখুন
    </button>
  </div>
);

export default HomePage;