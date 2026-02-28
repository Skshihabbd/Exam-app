"use client";
import { ArrowRight, Code2, PenTool, TrendingUp, ShieldAlert, Database, Laptop, ChevronRight } from 'lucide-react';

const learningPaths = [
  {
    name: "Web Development",
    icon: Code2,
    bgColor: 'bg-blue-50',
    iconColor: 'text-blue-600',
    courses: '45+ Courses',
    description: 'From HTML to Fullstack Next.js'
  },
  {
    name: "UI/UX Design",
    icon: PenTool,
    bgColor: 'bg-red-50',
    iconColor: 'text-red-600',
    courses: '30+ Courses',
    description: 'Master Figma and User Psychology'
  },
  {
    name: 'Digital Marketing',
    icon: TrendingUp,
    bgColor: 'bg-yellow-50',
    iconColor: 'text-yellow-700',
    courses: '25+ Courses',
    description: 'SEO, Ads and Content Strategy'
  },
  {
    name: 'Cyber Security',
    icon: ShieldAlert,
    bgColor: 'bg-green-50',
    iconColor: 'text-green-600',
    courses: '15+ Courses',
    description: 'Ethical Hacking & Network Safety'
  },
  {
    name: 'Data Science',
    icon: Database,
    bgColor: 'bg-purple-50',
    iconColor: 'text-purple-600',
    courses: '20+ Courses',
    description: 'Python, AI and Machine Learning'
  },
  {
    name: 'Software Engineering',
    icon: Laptop,
    bgColor: 'bg-indigo-50',
    iconColor: 'text-indigo-600',
    courses: '35+ Courses',
    description: 'System Design & DSA Mastery'
  }
];

export default function Occasions() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Google-Style Minimal Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 tracking-tight mb-4">
              Explore your <span className="text-blue-600">learning path</span>
            </h2>
            <p className="text-lg text-gray-500 font-normal">
              Structured learning tracks designed by industry experts to take you from zero to hero.
            </p>
          </div>
          <button className="flex items-center gap-2 text-blue-600 font-semibold hover:underline decoration-2 underline-offset-4 transition-all">
            See all paths <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Learning Paths Grid - Clean & Soft Design */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {learningPaths.map((path, index) => {
            const Icon = path.icon;
            return (
              <div
                key={index}
                className="group relative bg-white border border-gray-200 rounded-[2rem] p-8 transition-all duration-300 hover:shadow-xl hover:shadow-gray-100 cursor-pointer flex flex-col h-full"
              >
                {/* Icon Container - Soft Pastel Colors */}
                <div className={`w-14 h-14 ${path.bgColor} ${path.iconColor} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-7 h-7" strokeWidth={1.5} />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {path.name}
                  </h3>
                  <p className="text-blue-600 text-xs font-bold mb-4 uppercase tracking-widest">
                    {path.courses}
                  </p>
                  <p className="text-gray-500 text-sm leading-relaxed mb-8">
                    {path.description}
                  </p>
                </div>

                {/* Action Link - Bottom Aligned */}
                <div className="pt-6 border-t border-gray-50 flex items-center justify-between mt-auto">
                  <span className="text-gray-900 font-bold text-sm">Start Learning</span>
                  <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}