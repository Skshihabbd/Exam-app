/* eslint-disable react/no-unescaped-entities */
import { BookOpen, Award, Zap, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';

const features = [
  {
    icon: BookOpen,
    title: 'Expert Content',
    description: 'Curated curriculum designed by industry professionals.',
    iconColor: 'text-blue-600',
    bgColor: 'bg-blue-50'
  },
  {
    icon: Award,
    title: 'Verified Certificates',
    description: 'Get recognized globally with our course completion certificates.',
    iconColor: 'text-red-600',
    bgColor: 'bg-red-50'
  },
  {
    icon: Zap,
    title: 'Lifetime Access',
    description: 'Learn at your own pace with unlimited lifetime access.',
    iconColor: 'text-yellow-600',
    bgColor: 'bg-yellow-50'
  },
  {
    icon: ShieldCheck,
    title: 'Secure Learning',
    description: '100% safe environment with dedicated student support.',
    iconColor: 'text-green-600',
    bgColor: 'bg-green-50'
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Google-style Header: Left Aligned & Clean */}
        <div className="flex flex-col md:flex-row items-start justify-between mb-20 gap-8">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 tracking-tight mb-4">
              A better way to <span className="text-blue-600">learn and grow</span>
            </h2>
            <p className="text-lg text-gray-500 font-normal leading-relaxed">
              We focus on providing a structured, distraction-free environment to help you reach your career goals faster.
            </p>
          </div>
        </div>

        {/* Features Grid: Minimalist Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="group transition-all duration-300">
                <div className={`inline-flex p-4 ${feature.bgColor} ${feature.iconColor} rounded-2xl mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-7 h-7" strokeWidth={1.5} />
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Call to Action Banner: Google Classroom Task Style */}
        <div className="mt-24">
          <div className="bg-[#F8F9FA] border border-gray-200 rounded-[2rem] p-8 md:p-16 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-10">
            
            {/* Left Info */}
            <div className="relative z-10 max-w-xl">
              <div className="flex items-center gap-2 text-blue-600 font-bold text-sm mb-4 uppercase tracking-wider">
                <CheckCircle2 className="w-5 h-5" />
                Trusted by 50k+ Students
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 tracking-tight">
                Ready to transform your career?
              </h3>
              <p className="text-gray-600 text-lg mb-0">
                Start your first lesson today. No credit card required for orientation.
              </p>
            </div>

            {/* Right Buttons: Clean Material Design */}
            <div className="relative z-10 flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold text-md transition-all shadow-lg shadow-blue-100 flex items-center justify-center gap-2">
                Join for free <ArrowRight className="w-5 h-5" />
              </button>
              <button className="bg-white border border-gray-200 text-gray-700 px-8 py-4 rounded-xl font-bold text-md hover:bg-gray-50 transition-all shadow-sm">
                Contact support
              </button>
            </div>

            {/* Background Subtle Shapes */}
            <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-blue-100/40 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}