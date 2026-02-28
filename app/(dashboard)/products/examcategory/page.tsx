/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState } from 'react';
import { 
  ArrowLeft, Save, Image as ImageIcon, 
  Tag, Layers, Type, Hash 
} from 'lucide-react';
import Link from 'next/link';
import useAxiosSecure from '@/hooks/useAxiosSecure';

// ডাটা টাইপ ইন্টারফেস
interface CategoryFormData {
  name: string;
  image: string;
  color: string;
  questions: string;
  description: string;
  tag: string;
}

export default function AddCategoryForm() {
  const [formData, setFormData] = useState<CategoryFormData>({
    name: '',
    image: '',
    color: 'from-blue-500 to-indigo-600',
    questions: '',
    description: '',
    tag: 'Academic'
  });

  const [loading, setLoading] = useState(false);

  const axiosSecure=useAxiosSecure();
  // ইনপুট হ্যান্ডলার
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ফর্ম সাবমিট (Backend এ পাঠানোর জন্য)
  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);

  try {
    // secure axios instance use করে POST call
    const response = await axiosSecure.post("/api/addexam", formData);

    if (response.data.success) {
      alert("Category added successfully!");
      // সাকসেস হলে রিডিরেক্ট বা ফর্ম reset করতে পারো
      setFormData({
        name: '',
        image: '',
        color: 'from-blue-500 to-indigo-600',
        questions: '',
        description: '',
        tag: 'Academic'
      });
    } else {
      alert("Failed to add category: " + response.data.message);
    }
  } catch (error: any) {
    console.error("Error saving data:", error);
    alert("Error saving category: " + (error?.response?.data?.message || error.message));
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6">
      <div className="max-w-3xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <Link href="/dashboard" className="flex items-center gap-2 text-gray-500 hover:text-black transition-all font-bold text-sm">
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </Link>
          <h2 className="text-2xl font-black text-gray-900">Add New <span className="text-blue-600">Category</span></h2>
        </div>

        {/* Main Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-[2.5rem] p-8 md:p-12 border border-gray-100 shadow-2xl shadow-gray-200/50 space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Name Field */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">
                <Type className="w-3 h-3" /> Category Name
              </label>
              <input 
                required
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Job Math Preparation"
                className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-200 outline-none font-medium transition-all"
              />
            </div>

            {/* Tag Field */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">
                <Tag className="w-3 h-3" /> Tag Type
              </label>
              <select 
                name="tag"
                value={formData.tag}
                onChange={handleChange}
                className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-200 outline-none font-medium appearance-none"
              >
                <option value="Academic">Academic</option>
                <option value="Competitive Exam">Competitive Exam</option>
                <option value="Admission">Admission</option>
                <option value="Universal">Universal</option>
                <option value="Skills">Skills</option>
              </select>
            </div>

            {/* Questions/MCQ Count */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">
                <Hash className="w-3 h-3" /> Question Info
              </label>
              <input 
                required
                name="questions"
                value={formData.questions}
                onChange={handleChange}
                placeholder="e.g. 1,200+ MCQ"
                className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-200 outline-none font-medium"
              />
            </div>

            {/* Color Preset */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">
                <Layers className="w-3 h-3" /> Gradient Color
              </label>
              <select 
                name="color"
                value={formData.color}
                onChange={handleChange}
                className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-200 outline-none font-medium"
              >
                <option value="from-blue-500 to-indigo-600">Blue-Indigo</option>
                <option value="from-red-500 to-rose-600">Red-Rose</option>
                <option value="from-emerald-500 to-teal-600">Emerald-Teal</option>
                <option value="from-gray-700 to-black">Dark-Gray</option>
              </select>
            </div>
          </div>

          {/* Image URL Field */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">
              <ImageIcon className="w-3 h-3" /> Unsplash Image URL
            </label>
            <input 
              required
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="https://images.unsplash.com/..."
              className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-200 outline-none font-medium"
            />
          </div>

          {/* Description Field */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">
               Description
            </label>
            <textarea 
              required
              name="description"
              rows={4}
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe what this category covers..."
              className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-200 outline-none font-medium resize-none"
            />
          </div>

          {/* Submit Button */}
          <button 
            type="submit"
            disabled={loading}
            className={`w-full py-5 rounded-2xl font-black uppercase tracking-[0.3em] text-sm flex items-center justify-center gap-3 transition-all shadow-xl ${
              loading 
              ? "bg-gray-200 text-gray-400 cursor-not-allowed" 
              : "bg-black text-white hover:bg-blue-600 shadow-blue-200"
            }`}
          >
            <Save className="w-5 h-5" />
            {loading ? "Saving to Backend..." : "Publish Category"}
          </button>
        </form>

        {/* Preview Card (ইউজার টাইপ করার সময় নিচে প্রিভিউ দেখবে) */}
        <div className="mt-12 opacity-50">
           <p className="text-center text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 mb-6">Live Preview</p>
           <div className={`max-w-xs mx-auto p-6 rounded-[2rem] bg-gradient-to-br ${formData.color} text-white shadow-xl`}>
              <div className="w-12 h-12 bg-white/20 rounded-xl mb-4" />
              <h4 className="font-bold text-lg">{formData.name || "Category Name"}</h4>
              <p className="text-[10px] opacity-80 mt-2">{formData.questions || "0 MCQ"}</p>
           </div>
        </div>
      </div>
    </div>
  );
}