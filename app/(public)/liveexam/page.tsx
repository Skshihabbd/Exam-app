/* eslint-disable react/no-unescaped-entities */
"use client";

import { useState } from "react";
import Image from "next/image"; // Next.js Image Component
import { FaSearch, FaArrowRight, FaPlayCircle } from "react-icons/fa";

const examCategories = [
  {
    id: 1,
    name: "Job Math Preparation",
    // গণিত ও ক্যালকুলেশন রিলেটেড প্রফেশনাল ইমেজ
    image: "https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?q=80&w=800&auto=format&fit=crop",
    color: "from-blue-500 to-indigo-600",
    questions: "1,200+ MCQ",
    description: "বিগত বছরের বিসিএস ও ব্যাংক জব পরীক্ষার গণিত সমাধান ও লাইভ টেস্ট।",
    tag: "Competitive Exam"
  },
  {
    id: 2,
    name: "Class 11 - Higher Math",
    // একাডেমিক ম্যাথ ও জ্যামিতি রিলেটেড ইমেজ
    image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?q=80&w=800&auto=format&fit=crop",
    color: "from-red-500 to-rose-600",
    questions: "800+ Questions",
    description: "একাদশ-দ্বাদশ শ্রেণীর উচ্চতর গণিত প্রথম ও দ্বিতীয় পত্রের অধ্যায় ভিত্তিক পরীক্ষা।",
    tag: "Academic"
  },
  {
    id: 3,
    name: "Physics - Admission Hotspot",
    // ফিজিক্স ল্যাব বা সায়েন্স রিলেটেড ইমেজ
    image: "https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?q=80&w=800&auto=format&fit=crop",
    color: "from-blue-400 to-blue-600",
    questions: "500+ Questions",
    description: "ইঞ্জিনিয়ারিং ও ভার্সিটি এডমিশন স্পেশাল ফিজিক্স কুইজ ও সল্ভ ক্লাস।",
    tag: "Admission"
  },
  {
    id: 4,
    name: "Chemistry - Organic Special",
    // কেমিস্ট্রি ল্যাবরেটরি ও মলিকিউল রিলেটেড ইমেজ
    image: "https://images.unsplash.com/photo-1532187863486-abf51ad990c5?q=80&w=800&auto=format&fit=crop",
    color: "from-red-400 to-rose-500",
    questions: "450+ MCQ",
    description: "জৈব রসায়ন ও রাসায়নিক পরিবর্তন বিষয়ক জটিল প্রশ্নের সহজ সমাধান।",
    tag: "Academic"
  },
  {
    id: 5,
    name: "General English",
    // লাইব্রেরি বা বই রিলেটেড ইমেজ
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=800&auto=format&fit=crop",
    color: "from-gray-700 to-black",
    questions: "1,500+ MCQ",
    description: "Grammar, Vocabulary এবং Comprehension এর ওপর পূর্ণাঙ্গ লাইভ মডেল টেস্ট।",
    tag: "Universal"
  },
  {
    id: 6,
    name: "Programming & ICT",
    // কোডিং ও মডার্ন টেকনোলজি রিলেটেড ইমেজ
    image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=800&auto=format&fit=crop",
    color: "from-blue-600 to-blue-800",
    questions: "300+ Test Sets",
    description: "HSC ICT এবং বেসিক প্রোগ্রামিং লজিকের ওপর দক্ষতা যাচাই করার সেরা মাধ্যম।",
    tag: "Skills"
  }
];
export default function ExamCategories() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredExams = examCategories.filter(exam =>
    exam.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        
        {/* Header Section */}
        <div className="text-center space-y-6 mb-20">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest">
            <FaPlayCircle className="animate-pulse" /> Live Exam Portal
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tight">
            Choose Your <br />
            <span className="text-blue-600 underline decoration-red-600 underline-offset-8">Subject to Start</span>
          </h1>

          {/* Search Box */}
          <div className="pt-8 flex justify-center">
            <div className="relative w-full max-w-xl group">
              <FaSearch className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors z-10" />
              <input
                type="text"
                placeholder="Search subject (e.g. Math, Physics)..."
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-16 pr-8 py-5 bg-gray-50 border-2 border-transparent focus:bg-white focus:border-blue-600 rounded-[2rem] shadow-sm focus:outline-none focus:ring-4 focus:ring-blue-50 transition-all font-bold text-gray-700"
              />
            </div>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredExams.map((exam) => (
            <div
              key={exam.id}
              className="group relative bg-white border border-gray-100 rounded-[3.5rem] p-8 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] transition-all duration-500 cursor-pointer flex flex-col h-full overflow-hidden"
            >
              <div className="relative z-10 flex-1">
                {/* Image Container instead of Icon */}
                <div className="relative w-full h-48 mb-8 rounded-[2.5rem] overflow-hidden bg-gray-100">
                   <Image 
                    src={exam.image} 
                    alt={exam.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    sizes="(max-w-768px) 100vw, 33vw"
                  />
                  {/* Overlay Gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-t ${exam.color} opacity-20 group-hover:opacity-40 transition-opacity`}></div>
                </div>

                <div className="space-y-4 px-2">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 bg-gray-100 text-gray-500 rounded-lg">
                    {exam.tag}
                  </span>
                  <h3 className="text-2xl font-black text-gray-900 group-hover:text-blue-600 transition-colors">
                    {exam.name}
                  </h3>
                  <p className="text-gray-500 leading-relaxed font-medium text-sm line-clamp-2">
                    {exam.description}
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="relative z-10 mt-10 pt-6 border-t border-gray-50 flex items-center justify-between px-2">
                <span className="text-xs font-black text-blue-600 bg-blue-50 px-4 py-2 rounded-xl">
                  {exam.questions}
                </span>

                <div className="flex items-center gap-2 text-black font-black uppercase text-[10px] tracking-widest group-hover:gap-4 group-hover:text-red-600 transition-all">
                  <span>Start Exam</span>
                  <FaArrowRight className="text-sm" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}