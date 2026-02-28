/* eslint-disable react/no-unescaped-entities */
import { Heart, Globe, Sparkles, ShieldCheck, BookOpen, Users, Award, ChevronRight } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "About | Infinity Loop",
  description: "About page",
};

const AboutPage = () => {
  const stats = [
    { label: 'Active Learners', value: '50K+', icon: Users, color: "text-blue-600" },
    { label: 'Courses Published', value: '150+', icon: BookOpen, color: "text-red-600" },
    { label: 'Global Mentors', value: '45+', icon: Globe, color: "text-blue-600" },
  ];

  const values = [
    {
      title: "Industry Excellence",
      desc: "Our curriculum is designed by industry experts to ensure you learn only what's relevant in the real world.",
      icon: Sparkles,
      color: "bg-blue-50 text-blue-600"
    },
    {
      title: "Student First",
      desc: "We believe education is a right, not a luxury. We provide personalized support to every single learner.",
      icon: Heart,
      color: "bg-red-50 text-red-600"
    },
    {
      title: "Verified Certification",
      desc: "Every course comes with a secure, shareable certificate that is trusted by top employers worldwide.",
      icon: ShieldCheck,
      color: "bg-gray-100 text-black"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      
      {/* 1. Hero Section - Minimal & Bold */}
      <section className="relative py-24 md:py-32 overflow-hidden border-b border-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest mb-6">
            <Award className="w-4 h-4" />
            Our Mission
          </div>
          <h1 className="text-4xl md:text-7xl font-black text-gray-900 mb-8 leading-[1.1] tracking-tight">
            Empowering the next <br />
            <span className="text-blue-600 underline decoration-red-600 underline-offset-8">generation of creators.</span>
          </h1>
          <p className="text-gray-500 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed font-medium">
            We are more than just an online school. We are a community of dreamers, 
            builders, and leaders dedicated to democratizing high-quality education.
          </p>
        </div>
        
        {/* Subtle Google-style background elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-blue-50/30 rounded-full blur-[120px] -z-10"></div>
      </section>

      {/* 2. Stats Section - Clean Cards */}
      <section className="py-16 -mt-12 relative z-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, idx) => (
              <div key={idx} className="bg-white border border-gray-100 rounded-[2.5rem] p-10 shadow-xl shadow-gray-100/50 text-center hover:scale-105 transition-transform duration-500">
                <stat.icon className={`w-10 h-10 mx-auto mb-4 ${stat.color}`} />
                <h3 className="text-4xl font-black text-gray-900 mb-1">{stat.value}</h3>
                <p className="text-gray-400 font-bold uppercase text-[10px] tracking-[0.2em]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Our Philosophy (Split Layout) */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <div className="flex-1 relative group">
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800" 
                alt="Our Students" 
                className="w-full h-[550px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-blue-600/10 mix-blend-multiply"></div>
            </div>
            {/* Geometric accents */}
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-red-600 rounded-[2rem] -z-10 animate-pulse"></div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-blue-600 rounded-full -z-10 opacity-20"></div>
          </div>
          
          <div className="flex-1 space-y-8">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight">
              Why We Built This <br />
              <span className="text-red-600 uppercase italic text-3xl">Learning Hub</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              In an era where technology evolves every minute, the traditional education system is struggling to keep up. We saw students graduating without the skills needed for today's market.
            </p>
            <div className="space-y-4">
               {['Expert-led practical curriculum', 'Career-focused projects', 'Lifetime access to community'].map((item, i) => (
                 <div key={i} className="flex items-center gap-3">
                   <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                     <ChevronRight className="w-4 h-4 text-white" />
                   </div>
                   <span className="font-bold text-gray-700">{item}</span>
                 </div>
               ))}
            </div>
            <div className="pt-6">
              <button className="bg-black text-white px-10 py-5 rounded-2xl font-bold hover:bg-red-600 transition-all flex items-center gap-3 shadow-2xl shadow-gray-200">
                Explore Courses
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Values Section - Google Grid Style */}
      <section className="py-24 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4 tracking-tight">The DNA of Our Academy</h2>
            <div className="h-1.5 w-24 bg-red-600 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((val, idx) => (
              <div key={idx} className="bg-white p-10 rounded-[3rem] border border-gray-100 hover:border-blue-600 transition-all duration-300 group">
                <div className={`w-16 h-16 ${val.color} rounded-2xl flex items-center justify-center mb-8 group-hover:rotate-6 transition-transform`}>
                  <val.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{val.title}</h3>
                <p className="text-gray-500 leading-relaxed font-medium">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA Section - Brand Gradient */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-black rounded-[4rem] p-12 md:p-24 text-center text-white relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 rounded-full blur-[150px] opacity-30"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-red-600 rounded-full blur-[100px] opacity-20"></div>

            <h2 className="text-4xl md:text-6xl font-black mb-8 relative z-10 leading-tight">
              Ready to redefine <br /> your <span className="text-blue-500 underline decoration-white">future?</span>
            </h2>
            <p className="text-gray-400 mb-12 text-lg md:text-xl max-w-2xl mx-auto relative z-10 font-medium">
              Join 50,000+ students already learning and building the next big thing.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center relative z-10">
              <button className="bg-blue-600 text-white px-12 py-5 rounded-2xl font-bold text-lg hover:bg-white hover:text-black transition-all shadow-xl">
                Get Started Now
              </button>
              <button className="bg-transparent border-2 border-white/20 text-white px-12 py-5 rounded-2xl font-bold text-lg hover:bg-white/10 transition-all">
                Meet the Mentors
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="py-12 text-center border-t border-gray-50">
        <p className="text-gray-400 font-bold uppercase tracking-[0.3em] text-[10px]">
          © 2026 YourAcademy. Part of Global Learning Initiative.
        </p>
      </footer>
    </div>
  );
};

export default AboutPage;