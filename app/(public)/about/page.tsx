/* eslint-disable react/no-unescaped-entities */
/* eslint-disable @next/next/no-img-element */
import { Heart, Globe, Sparkles, ShieldCheck, BookOpen, Users, Award, ChevronRight, Target, Bookmark } from 'lucide-react';
import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "About Us | Infinity Loop",
  description: "Learn about Bangladesh's leading job preparation and academic platform.",
};

const AboutPage = () => {
  const stats = [
    { label: 'Active Learners', value: '50K+', icon: Users, color: "text-red-600" },
    { label: 'Question Bank', value: '100K+', icon: Bookmark, color: "text-black" },
    { label: 'Success Ratio', value: '92%', icon: Award, color: "text-red-600" },
  ];

  const values = [
    {
      title: "Authentic Content",
      desc: "বিসিএস এবং সরকারি চাকরির প্রস্তুতির জন্য আমরা প্রদান করি নির্ভুল এবং আপ-টু-ডেট তথ্য যা অভিজ্ঞ মেন্টরদের দ্বারা যাচাইকৃত।",
      icon: ShieldCheck,
      color: "bg-red-50 text-red-600"
    },
    {
      title: "Student Success",
      desc: "আমাদের লক্ষ্য শুধুমাত্র শিক্ষা দেওয়া নয়, বরং শিক্ষার্থীদের কাঙ্খিত চাকুরি বা অ্যাডমিশনে সাফল্যের দ্বারপ্রান্তে পৌঁছে দেওয়া।",
      icon: Target,
      color: "bg-gray-100 text-black"
    },
    {
      title: "Affordable Resources",
      desc: "সেরা মানের ই-বুক এবং লেকচার শিট আমরা সবার কাছে পৌঁছে দিচ্ছি অত্যন্ত সাশ্রয়ী মূল্যে।",
      icon: BookOpen,
      color: "bg-red-50 text-red-600"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      
      {/* 1. Hero Section - Bold & Authoritative */}
      <section className="relative py-24 md:py-32 overflow-hidden border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-black text-white px-5 py-2 rounded-none text-xs font-black uppercase tracking-widest mb-6">
            <Sparkles className="w-4 h-4 text-red-600" />
            Our Mission
          </div>
          <h1 className="text-4xl md:text-7xl font-black text-black mb-8 leading-[1.1] tracking-tighter">
            গড়ছি আগামীর <br />
            <span className="text-red-600 underline decoration-black underline-offset-8">সফল ক্যারিয়ার।</span>
          </h1>
          <p className="text-gray-500 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed font-bold uppercase tracking-tight">
            বিসিএস, সরকারি চাকরি এবং একাডেমিক প্রস্তুতির এক অনন্য ডিজিটাল প্ল্যাটফর্ম। আমরা বিশ্বাস করি সঠিক দিকনির্দেশনাই সাফল্যের মূল চাবিকাঠি।
          </p>
        </div>
        
        {/* Abstract Background Element */}
        <div className="absolute top-0 right-0 w-1/4 h-full bg-red-600/5 -skew-x-12 translate-x-20"></div>
      </section>

      {/* 2. Stats Section - Neo-Brutalist Style */}
      <section className="py-16 -mt-12 relative z-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, idx) => (
              <div key={idx} className="bg-white border-2 border-black rounded-none p-10 shadow-[10px_10px_0px_rgba(220,38,38,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all duration-300 text-center">
                <stat.icon className={`w-10 h-10 mx-auto mb-4 ${stat.color}`} />
                <h3 className="text-4xl font-black text-black mb-1 tracking-tighter">{stat.value}</h3>
                <p className="text-gray-500 font-black uppercase text-xs tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Story Section - Split Layout */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 relative">
            <div className="relative z-10 rounded-none overflow-hidden border-4 border-black shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800" 
                alt="Preparation" 
                className="w-full h-[500px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            {/* Red accents */}
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-red-600 -z-10 shadow-lg"></div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-black -z-10 shadow-lg"></div>
          </div>
          
          <div className="flex-1 space-y-8">
            <h2 className="text-4xl md:text-5xl font-black text-black leading-tight uppercase tracking-tighter">
              কেন আমরা <br />
              <span className="text-red-600 italic">ব্যতিক্রম?</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed font-medium">
              প্রথাগত মুখস্থ বিদ্যার বাইরে এসে আমরা শিক্ষার্থীদের শেখাই টেকনিক এবং স্ট্র্যাটেজি। বিসিএস থেকে শুরু করে ক্লাস ৯-১০ এর একাডেমিক পড়াশোনা—প্রতিটি ধাপে আমরা দিচ্ছি স্পেশাল মেন্টরশিপ।
            </p>
            <div className="space-y-4">
               {['সম্পূর্ণ নির্ভুল প্রশ্নব্যাংক', 'লাইভ এক্সাম এবং রিয়েল-টাইম র‍্যাংকিং', 'পিডিএফ নোট এবং ই-বুক লাইব্রেরি'].map((item, i) => (
                 <div key={i} className="flex items-center gap-3">
                   <div className="w-6 h-6 bg-red-600 flex items-center justify-center">
                     <ChevronRight className="w-4 h-4 text-white" />
                   </div>
                   <span className="font-black text-sm uppercase tracking-tight text-black">{item}</span>
                 </div>
               ))}
            </div>
            <div className="pt-6">
              <Link href="/courses" className="inline-flex items-center gap-3 bg-black text-white px-10 py-5 font-bold hover:bg-red-600 transition-all shadow-[8px_8px_0px_rgba(0,0,0,0.2)]">
                এক্সাম শুরু করুন
                <ChevronRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Values Section */}
      <section className="py-24 bg-gray-50/50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-black mb-4 tracking-tighter uppercase">Our Core Values</h2>
            <div className="h-2 w-24 bg-red-600 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((val, idx) => (
              <div key={idx} className="bg-white p-10 border border-gray-200 hover:border-red-600 transition-all duration-300 group shadow-sm">
                <div className={`w-16 h-16 ${val.color} flex items-center justify-center mb-8 group-hover:-rotate-6 transition-transform`}>
                  <val.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-black text-black mb-4 uppercase">{val.title}</h3>
                <p className="text-gray-500 leading-relaxed font-bold text-sm">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-red-600 p-12 md:p-24 text-center text-white relative overflow-hidden">
            {/* Design elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-black/10 rounded-full blur-3xl"></div>
            
            <h2 className="text-4xl md:text-6xl font-black mb-8 relative z-10 leading-tight uppercase tracking-tighter">
              আজই শুরু করুন আপনার <br /> স্বপ্নের <span className="text-black underline decoration-white underline-offset-4">প্রস্তুতি।</span>
            </h2>
            <p className="text-white/80 mb-12 text-lg md:text-xl max-w-2xl mx-auto relative z-10 font-bold uppercase tracking-widest">
              ৫০০০০+ শিক্ষার্থীর সাথে যোগ দিন এবং আপনার লক্ষ্য জয় করুন।
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center relative z-10">
              <button className="bg-black text-white px-12 py-5 font-bold text-lg hover:bg-white hover:text-black transition-all shadow-2xl uppercase tracking-tighter">
                Register Now
              </button>
              <button className="bg-transparent border-2 border-white text-white px-12 py-5 font-bold text-lg hover:bg-white hover:text-black transition-all uppercase tracking-tighter">
                View E-books
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      {/* <footer className="py-12 text-center bg-black text-white">
        <p className="text-gray-400 font-black uppercase tracking-[0.3em] text-[10px]">
          © 2026 Infinity Loop. Leading Job Bank & Prep Portal in Bangladesh.
        </p>
      </footer> */}
    </div>
  );
};

export default AboutPage;