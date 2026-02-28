"use client"; // এরর এড়াতে এটি ব্যবহার করা জরুরি

import { GraduationCap, Code, Briefcase, Globe, Database, PencilRuler, ArrowRight } from 'lucide-react';

const paths = [
  {
    name: "Web Development",
    icon: Code,
    color: 'bg-red-600',
    stats: '50+ Courses',
    description: 'Master Frontend & Backend'
  },
  {
    name: "UI/UX Design",
    icon: PencilRuler,
    color: 'bg-black',
    stats: '30+ Courses',
    description: 'Master Figma & Wireframing'
  },
  {
    name: 'Career Guidance',
    icon: Briefcase,
    color: 'bg-red-700',
    stats: '20+ Mentors',
    description: 'Interview & CV Prep'
  },
  {
    name: 'Language Club',
    icon: Globe,
    color: 'bg-black',
    stats: '15+ Languages',
    description: 'Fluent in 3 Months'
  },
  {
    name: 'Data Science',
    icon: Database,
    color: 'bg-red-600',
    stats: '25+ Courses',
    description: 'Python & Machine Learning'
  },
  {
    name: 'Degree Programs',
    icon: GraduationCap,
    color: 'bg-black',
    stats: 'Undergrad & Masters',
    description: 'Certified Online Degrees'
  }
];

export default function Occasions() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Section */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-black uppercase tracking-tighter">
            Choose Your <span className="text-red-600">Track</span>
          </h2>
          <div className="w-20 h-2 bg-red-600 mt-4"></div>
        </div>

        {/* Learning Paths Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {paths.map((path, index) => {
            const Icon = path.icon;
            return (
              <div
                key={index}
                className="group relative bg-white border-4 border-black p-8 transition-all duration-300 hover:bg-black cursor-pointer shadow-[8px_8px_0px_rgba(220,38,38,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1"
              >
                <div className="flex flex-col h-full">
                  {/* Icon Container */}
                  <div className={`w-16 h-16 ${path.color} text-white flex items-center justify-center mb-6 group-hover:bg-white group-hover:text-black transition-colors shadow-[4px_4px_0px_rgba(0,0,0,0.2)]`}>
                    <Icon className="w-8 h-8" strokeWidth={2.5} />
                  </div>

                  {/* Text Content */}
                  <div className="flex-1">
                    <h3 className="text-2xl font-black text-black group-hover:text-white transition-colors uppercase italic mb-2">
                      {path.name}
                    </h3>
                    <p className="text-red-600 font-bold text-sm mb-4 group-hover:text-red-400">
                      {path.stats}
                    </p>
                    <p className="text-gray-500 font-medium group-hover:text-gray-400 transition-colors mb-6">
                      {path.description}
                    </p>
                  </div>

                  {/* Action Link */}
                  <div className="flex items-center gap-2 text-black font-black uppercase tracking-widest text-xs group-hover:text-red-600 transition-colors">
                    <span>Explore Track</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>

                {/* Corner Decoration */}
                <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-100 group-hover:text-white">
                  <div className="w-4 h-4 border-t-2 border-r-2 border-current"></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}