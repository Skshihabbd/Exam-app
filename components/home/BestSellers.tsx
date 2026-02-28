import { ShoppingCart, Star, Heart, Users, BookOpen, ArrowRight, Clock } from 'lucide-react';
import Link from 'next/link';

const courses = [
  {
    id: 1,
    name: 'Full Stack Web Development with Next.js',
    price: 4999,
    rating: 4.9,
    students: '1.2k',
    image: '💻',
    badge: 'Bestseller',
    instructor: 'John Doe',
    theme: 'bg-blue-50',
    iconColor: 'text-blue-600'
  },
  {
    id: 2,
    name: 'Mastering UI/UX Design with Figma',
    price: 2500,
    rating: 4.8,
    students: '850',
    image: '🎨',
    badge: 'New',
    instructor: 'Jane Smith',
    theme: 'bg-red-50',
    iconColor: 'text-red-600'
  },
  {
    id: 3,
    name: 'Digital Marketing & Growth Hacking',
    price: 1800,
    rating: 4.7,
    students: '2.1k',
    image: '📈',
    badge: 'Popular',
    instructor: 'Alex R.',
    theme: 'bg-yellow-50',
    iconColor: 'text-yellow-700'
  },
  {
    id: 4,
    name: 'Cyber Security: Ethical Hacking 101',
    price: 3500,
    rating: 5.0,
    students: '450',
    image: '🛡️',
    badge: 'Trending',
    instructor: 'Robert Fox',
    theme: 'bg-green-50',
    iconColor: 'text-green-600'
  }
];

export default function BestSellers() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Google-style Minimal Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 tracking-tight mb-3">
              Most popular <span className="text-red-600">courses</span>
            </h2>
            <p className="text-lg text-gray-500 font-normal">
              Learn from the best. Join our most loved programs today.
            </p>
          </div>
          <Link href="/courses" className="mt-6 md:mt-0 text-blue-600 font-bold hover:underline underline-offset-8 transition-all flex items-center gap-2">
            View all courses <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {courses.map((course) => (
            <div
              key={course.id}
              className="group bg-white border border-gray-200 rounded-[2rem] overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-gray-200 flex flex-col h-full"
            >
              {/* Image / Thumbnail Area - Inspired by Google Education Cards */}
              <div className={`relative ${course.theme} h-48 flex items-center justify-center overflow-hidden transition-colors`}>
                <span className="text-6xl group-hover:scale-110 transition-transform duration-700">
                  {course.image}
                </span>

                {course.badge && (
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm border border-gray-100 text-gray-800 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm">
                    {course.badge}
                  </div>
                )}

                <button className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm p-2 rounded-full text-gray-400 hover:text-red-600 transition-colors shadow-sm">
                  <Heart className="w-4 h-4" />
                </button>
              </div>

              {/* Content Area */}
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-3 mb-4">
                   <div className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-md text-[10px] font-bold text-gray-600 uppercase">
                      <Clock className="w-3 h-3" /> 24h Left
                   </div>
                   <div className="flex items-center gap-1 text-[10px] font-bold text-blue-600 uppercase">
                      <BookOpen className="w-3 h-3" /> 12 Modules
                   </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 leading-snug mb-4 line-clamp-2 group-hover:text-red-600 transition-colors">
                  {course.name}
                </h3>

                <div className="mt-auto">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-1.5">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span className="text-sm font-bold text-gray-700">{course.rating}</span>
                      <span className="text-xs text-gray-400 font-medium">({course.students})</span>
                    </div>
                    <p className="text-xs font-semibold text-gray-400">By {course.instructor}</p>
                  </div>

                  <div className="flex items-center justify-between pt-5 border-t border-gray-50">
                    <div className="flex flex-col">
                       <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Price</span>
                       <span className="text-2xl font-black text-gray-900">৳{course.price}</span>
                    </div>

                    <button className="bg-red-600 text-white p-3.5 rounded-2xl hover:bg-black transition-all shadow-lg shadow-red-100 active:scale-95">
                      <ShoppingCart className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}