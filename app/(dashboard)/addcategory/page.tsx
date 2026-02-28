"use client";
import React, { useState, ChangeEvent } from 'react';
import { Tag, Plus, Search, Trash2, Edit3, Layers, Sparkles } from 'lucide-react';

const CategoryPage = () => {
  const [categoryName, setCategoryName] = useState('');
  const [slug, setSlug] = useState('');
  const [icon, setIcon] = useState('');

  // ক্যাটাগরি নাম থেকে অটোমেটিক স্লাগ তৈরি করার ফাংশন
  const handleNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    setCategoryName(name);

    // Slug Logic: ছোট হাতের অক্ষর, স্পেসের বদলে হাইফেন এবং স্পেশাল ক্যারেক্টার রিমুভ
    const generatedSlug = name
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '') // স্পেশাল ক্যারেক্টার রিমুভ
      .replace(/[\s_-]+/g, '-') // স্পেস বা আন্ডারস্কোর থাকলে হাইফেন
      .replace(/^-+|-+$/g, '');  // শুরুতে বা শেষে হাইফেন থাকলে রিমুভ

    setSlug(generatedSlug);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-10 px-4">
      <div>
        <h2 className="text-3xl font-black text-gray-900">Categories</h2>
        <p className="text-gray-500 font-medium">Create beautiful collections for your gift shop</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side: Add Category Form */}
        <div className="lg:col-span-5">
          <div className="bg-white p-8 rounded-[35px] border border-gray-100 shadow-sm sticky top-24">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-amber-100 rounded-2xl text-amber-600">
                <Plus className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black text-gray-800">Add New Category</h3>
            </div>

            <form className="space-y-6">
              {/* Category Name */}
              <div>
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Category Name</label>
                <div className="relative mt-2">
                  <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input 
                    type="text" 
                    value={categoryName}
                    onChange={handleNameChange}
                    placeholder="e.g. Chocolate Box"
                    className="w-full pl-11 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-amber-200 outline-none transition-all font-medium"
                  />
                </div>
              </div>

              {/* Auto Generated Slug */}
              <div>
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">
                  Slug (Auto-generated URL)
                </label>
                <div className="mt-2 p-4 bg-rose-50/30 border border-dashed border-rose-100 rounded-2xl">
                  <p className="text-rose-600 font-mono text-sm break-all">
                    yourshop.com/category/<span className="font-black underline">{slug || '...'}</span>
                  </p>
                </div>
                {/* হিডেন বা রিড-অনলি ইনপুট যা ডাটাবেসে যাবে */}
                <input 
                  type="hidden" 
                  name="slug" 
                  value={slug} 
                />
              </div>

              {/* Icon / Emoji Selection */}
              <div>
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Category Icon</label>
                <div className="relative mt-2">
                  <Sparkles className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input 
                    type="text" 
                    value={icon}
                    onChange={(e) => setIcon(e.target.value)}
                    placeholder="e.g. 🍫"
                    className="w-full pl-11 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-amber-200 outline-none transition-all"
                  />
                </div>
              </div>

              <button 
                type="button"
                className="w-full py-4 bg-gray-900 text-white rounded-2xl font-black hover:bg-gray-800 transition-all shadow-lg active:scale-95 disabled:bg-gray-300"
                disabled={!categoryName}
              >
                Create Category
              </button>
            </form>
          </div>
        </div>

        {/* Right Side: Preview/Info */}
        <div className="lg:col-span-7 space-y-6">
           {/* ক্যাটাগরি কেন দরকার তার একটা ছোট গাইডলাইন দিতে পারেন এখানে */}
           <div className="bg-gradient-to-br from-amber-500 to-rose-400 p-8 rounded-[40px] text-white shadow-xl">
              <Layers className="w-10 h-10 mb-4 opacity-80" />
              <h3 className="text-2xl font-black mb-2">Category Preview</h3>
              <p className="opacity-90 text-sm leading-relaxed mb-6">
                আপনার স্টোরের প্রোডাক্টগুলোকে সুন্দরভাবে সাজাতে ক্যাটাগরি ব্যবহার করুন। এটি কাস্টমারদের দ্রুত প্রোডাক্ট খুঁজে পেতে সাহায্য করে।
              </p>
              
              {/* Real-time Card Preview */}
              <div className="bg-white/20 backdrop-blur-md rounded-[30px] p-6 flex items-center gap-6 border border-white/30">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-4xl shadow-inner">
                  {icon || '📁'}
                </div>
                <div>
                  <h4 className="text-xl font-black">{categoryName || 'Category Title'}</h4>
                  <p className="text-xs font-medium opacity-80">slug: /{slug || 'waiting...'}</p>
                </div>
              </div>
           </div>

           <div className="p-6 bg-white rounded-[30px] border border-gray-100 text-center">
             <p className="text-gray-400 text-sm font-medium">
                অ্যাডমিন প্যানেল থেকে আপনি চাইলে পরে স্লাগ এডিট করতে পারবেন।
             </p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;