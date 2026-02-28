/* eslint-disable react/no-unescaped-entities */
"use client";
import { useState } from 'react';
import { ShoppingCart, Star, Search, SlidersHorizontal, BookOpen, Users, PlayCircle } from 'lucide-react';

const allCourses = [
  { id: 1, name: 'Fullstack Next.js Mastery', price: 89.99, rating: 4.9, students: '12k', image: '🚀', badge: 'Bestseller', category: 'Dev', lessons: 45 },
  { id: 2, name: 'Advanced UI/UX Design', price: 49.99, rating: 4.8, students: '8k', image: '🎨', badge: 'New', category: 'Design', lessons: 32 },
  { id: 3, name: 'Python for Data Science', price: 34.99, rating: 5.0, students: '15k', image: '📊', badge: 'Popular', category: 'Data', lessons: 56 },
  { id: 4, name: 'Ethical Hacking Bootcamp', price: 79.99, rating: 4.7, students: '5k', image: '🛡️', badge: null, category: 'Cyber', lessons: 28 },
  { id: 5, name: 'Digital Marketing Strategy', price: 59.99, rating: 4.9, students: '10k', image: '📈', badge: 'Premium', category: 'Market', lessons: 40 },
  { id: 6, name: 'System Design Interview', price: 129.99, rating: 4.8, students: '3k', image: '⚙️', badge: null, category: 'Eng', lessons: 22 },
  { id: 7, name: 'Mobile App Dev (Flutter)', price: 64.99, rating: 4.9, students: '7k', image: '📱', badge: 'Trending', category: 'Dev', lessons: 50 },
  { id: 8, name: 'AI & Machine Learning', price: 94.99, rating: 4.7, students: '9k', image: '🤖', badge: null, category: 'Data', lessons: 65 },
];

export default function AllCoursesPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Development', 'Design', 'Data Science', 'Marketing'];

  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="bg-[#F8F9FA] pt-12 md:pt-20 pb-10 md:pb-16 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-2 tracking-tight">
              Master New <span className="text-blue-600">Skills</span>
            </h1>
            <p className="text-gray-500 text-sm md:text-lg max-w-xl font-normal">
              World-class curriculum designed for your dream job.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-8 md:py-12">
        
        {/* Search & Filters */}
        <div className="space-y-4 mb-10">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition-all whitespace-nowrap border ${
                  activeCategory === cat 
                  ? 'bg-blue-600 text-white border-blue-600' 
                  : 'bg-white text-gray-500 border-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search courses..." 
                className="w-full pl-9 pr-4 py-3 bg-gray-50 border border-transparent rounded-xl text-sm focus:bg-white focus:border-blue-600 outline-none transition-all"
              />
            </div>
            <button className="p-3 bg-white border border-gray-200 rounded-xl text-gray-600">
              <SlidersHorizontal className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Courses Grid - 2 columns on mobile (grid-cols-2) */}
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-8">
          {allCourses.map((course) => (
            <div
              key={course.id}
              className="group bg-white rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col"
            >
              {/* Image Area */}
              <div className="relative aspect-square md:aspect-[4/3] flex items-center justify-center bg-[#F8F9FA] overflow-hidden">
                <span className="text-4xl md:text-7xl group-hover:scale-110 transition-transform duration-500">
                  {course.image}
                </span>

                {course.badge && (
                  <div className="absolute top-2 left-2 md:top-4 md:left-4 bg-white/90 backdrop-blur px-1.5 md:px-3 py-0.5 md:py-1.5 rounded-lg shadow-sm">
                    <p className="text-[8px] md:text-[10px] font-black text-red-600 uppercase tracking-tighter">
                      {course.badge}
                    </p>
                  </div>
                )}

                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <PlayCircle className="w-8 h-8 md:w-12 md:h-12 text-white fill-black/20" />
                </div>
              </div>

              {/* Course Info */}
              <div className="p-3 md:p-6 flex flex-col flex-1">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-0.5 md:gap-1 text-yellow-600">
                    <Star className="w-2.5 h-2.5 md:w-3 md:h-3 fill-current" />
                    <span className="text-[10px] md:text-xs font-bold">{course.rating}</span>
                  </div>
                  <span className="text-[8px] md:text-[10px] font-bold text-gray-400 uppercase tracking-widest">{course.category}</span>
                </div>

                <h3 className="text-xs md:text-lg font-bold text-gray-900 mb-3 line-clamp-2 leading-tight group-hover:text-blue-600">
                  {course.name}
                </h3>

                <div className="hidden md:flex items-center gap-3 text-gray-400 mb-4">
                   <div className="flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span className="text-xs">{course.lessons} L</span>
                   </div>
                   <div className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" />
                      <span className="text-xs">{course.students}</span>
                   </div>
                </div>

                {/* Price & Cart */}
                <div className="mt-auto pt-3 border-t border-gray-50 flex items-center justify-between">
                  <p className="text-sm md:text-2xl font-black text-gray-900">
                    ${course.price}
                  </p>
                  <button className="w-8 h-8 md:w-12 md:h-12 bg-black text-white rounded-lg md:rounded-2xl hover:bg-red-600 transition-colors flex items-center justify-center">
                    <ShoppingCart className="w-4 h-4 md:w-5 md:h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-12 flex justify-center items-center gap-2">
          <button className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center text-xs font-bold">1</button>
          <button className="w-8 h-8 rounded-lg border border-gray-200 text-gray-500 text-xs font-bold">2</button>
          <button className="w-8 h-8 rounded-lg border border-gray-200 text-gray-500 text-xs font-bold">Next</button>
        </div>
      </div>
    </div>
  );
}