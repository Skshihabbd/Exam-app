/* eslint-disable react/no-unescaped-entities */
import { Star, Quote, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Full Stack Student',
    avatar: 'https://i.pravatar.cc/150?u=sarah',
    rating: 5,
    review: 'এই প্ল্যাটফর্মের শেখানোর ধরণ অসাধারণ। বিশেষ করে নেক্সট জেএস কোর্সটি করে আমি এখন আত্মবিশ্বাসের সাথে প্রজেক্ট করতে পারছি। মেন্টরদের সাপোর্ট টিমের রেসপন্স অনেক দ্রুত!',
    date: '২ সপ্তাহ আগে'
  },
  {
    name: 'Michael Chen',
    role: 'UI/UX Designer',
    avatar: 'https://i.pravatar.cc/150?u=michael',
    rating: 5,
    review: 'গুগল ক্লাসরুমের মতো এতো ক্লিন ইন্টারফেস আমি অন্য কোথাও দেখিনি। কোর্সের কন্টেন্টগুলো খুব সুন্দরভাবে সাজানো। বিগিনারদের জন্য এটি সেরা একটি লার্নিং প্ল্যাটফর্ম।',
    date: '১ মাস আগে'
  },
  {
    name: 'Emily Rodriguez',
    role: 'Digital Marketer',
    avatar: 'https://i.pravatar.cc/150?u=emily',
    rating: 5,
    review: 'আমি এখান থেকে এসইও কোর্সটি করেছি। থিওরির চেয়ে প্রাকটিক্যাল কাজের ওপর বেশি জোর দেওয়া হয়েছে যা আমার ক্যারিয়ারে অনেক সাহায্য করেছে। সার্টিফিকেশন প্রসেসটিও খুব সহজ।',
    date: '৩ সপ্তাহ আগে'
  },
  {
    name: 'David Thompson',
    role: 'Software Engineer',
    avatar: 'https://i.pravatar.cc/150?u=david',
    rating: 4,
    review: 'ডেটা সায়েন্স কোর্সের মডিউলগুলো বেশ আপডেটেড। রিয়েল-ওয়ার্ল্ড ডেটাসেট নিয়ে কাজ করার সুযোগ পেয়েছি। সাপোর্ট গ্রুপে অন্যদের সাথে আলোচনা করার সিস্টেমটি দারুণ।',
    date: '১ সপ্তাহ আগে'
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Minimal Header */}
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-medium text-gray-900 tracking-tight mb-4">
            Hear from our <span className="text-blue-600">successful students</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto font-normal">
            Join thousands of learners who have transformed their careers through our structured paths.
          </p>
        </div>

        {/* Testimonials Grid - Google Card Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white border border-gray-100 rounded-[2rem] p-8 shadow-xl shadow-gray-50 hover:shadow-2xl hover:shadow-blue-50/50 transition-all duration-300 relative group"
            >
              <div className="absolute top-8 right-8 text-blue-50 group-hover:text-blue-100 transition-colors">
                <Quote className="w-16 h-16" fill="currentColor" />
              </div>

              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative">
                    <img 
                      src={testimonial.avatar} 
                      alt={testimonial.name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-md"
                    />
                    <div className="absolute -bottom-1 -right-1 bg-blue-600 text-white p-0.5 rounded-full border-2 border-white">
                      <CheckCircle2 className="w-3 h-3" />
                    </div>
                  </div>

                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 text-lg tracking-tight">
                      {testimonial.name}
                    </h4>
                    <p className="text-blue-600 text-xs font-bold uppercase tracking-widest">
                      {testimonial.role}
                    </p>
                  </div>

                  <div className="flex items-center gap-0.5 bg-yellow-50 px-3 py-1 rounded-full">
                    <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                    <span className="text-xs font-bold text-yellow-700">{testimonial.rating}.0</span>
                  </div>
                </div>

                <p className="text-gray-600 leading-relaxed mb-6 font-medium italic">
                  "{testimonial.review}"
                </p>

                <div className="text-xs text-gray-400 font-bold uppercase tracking-tighter">
                  {testimonial.date}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Social Proof Footer */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 bg-[#F8F9FA] border border-gray-100 px-8 py-4 rounded-full shadow-sm hover:shadow-md transition-shadow">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <Image 
                  key={i}
                  height={32}
                  width={32}
                  src={`https://i.pravatar.cc/100?img=${i+20}`} 
                  className="w-8 h-8 rounded-full border-2 border-white"
                  alt="user"
                />
              ))}
              <div className="w-8 h-8 bg-blue-600 rounded-full border-2 border-white flex items-center justify-center text-[10px] text-white font-bold">
                +2k
              </div>
            </div>
            <span className="text-gray-700 font-bold text-sm tracking-tight">
              Join <span className="text-blue-600">50,000+</span> happy learners today
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}