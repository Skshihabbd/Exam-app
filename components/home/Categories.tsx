/* eslint-disable react/no-unescaped-entities */
import { 
  Code, 
  Palette, 
  BarChart, 
  Globe, 
  Cpu, 
  ShieldCheck, 
  ArrowRight,
  ExternalLink
} from 'lucide-react';

const categories = [
  {
    name: 'Web Development',
    icon: Code,
    description: 'Learn React, Next.js, and Modern Backend.',
    count: '45+ Courses',
    bgColor: 'bg-blue-50',
    iconColor: 'text-blue-600'
  },
  {
    name: 'Graphic Design',
    icon: Palette,
    description: 'Master UI/UX, Photoshop, and Figma.',
    count: '32+ Courses',
    bgColor: 'bg-red-50',
    iconColor: 'text-red-600'
  },
  {
    name: 'Digital Marketing',
    icon: BarChart,
    description: 'SEO, Social Media, and Ads Strategy.',
    count: '28+ Courses',
    bgColor: 'bg-yellow-50',
    iconColor: 'text-yellow-600'
  },
  {
    name: 'Language Learning',
    icon: Globe,
    description: 'English, German, and Professional Communication.',
    count: '15+ Courses',
    bgColor: 'bg-green-50',
    iconColor: 'text-green-600'
  },
  {
    name: 'Data Science',
    icon: Cpu,
    description: 'Python, Machine Learning, and Big Data.',
    count: '22+ Courses',
    bgColor: 'bg-purple-50',
    iconColor: 'text-purple-600'
  },
  {
    name: 'Cyber Security',
    icon: ShieldCheck,
    description: 'Network Security and Ethical Hacking.',
    count: '12+ Courses',
    bgColor: 'bg-gray-100',
    iconColor: 'text-gray-700'
  }
];

export default function Categories() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Google-style Minimal Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-16">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 tracking-tight mb-4">
              Explore by <span className="text-blue-600">category</span>
            </h2>
            <p className="text-lg text-gray-500 font-normal">
              Pick a domain and start your journey with our professional-grade curriculum.
            </p>
          </div>
          <div className="mt-6 md:mt-0">
            <button className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:underline decoration-2 underline-offset-4 transition-all">
              View all categories <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Categories Grid - Clean Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className="group relative p-8 bg-white border border-gray-200 rounded-3xl hover:shadow-xl hover:shadow-gray-100 transition-all duration-300 cursor-pointer flex flex-col h-full"
              >
                {/* Icon Container - Soft Pastel Colors */}
                <div className={`w-14 h-14 ${category.bgColor} ${category.iconColor} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-7 h-7" strokeWidth={1.5} />
                </div>

                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6">
                    {category.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-gray-50 flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                    {category.count}
                  </span>
                  
                  <div className="text-blue-600 flex items-center gap-1 font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>Explore</span>
                    <ArrowRight className="w-4 h-4" />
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