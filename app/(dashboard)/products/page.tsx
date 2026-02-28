import React from 'react';
import Link from 'next/link'; // Next.js Link import
import { ArrowUpRight } from 'lucide-react';

const cards = [
  { id: 1, name: 'Add Category', link: '/products/examcategory', borderColor: 'border-blue-600' },
  { id: 2, name: 'Materials', link: '/materials', borderColor: 'border-red-600' },
  { id: 3, name: 'Announcements', link: '/announcements', borderColor: 'border-black' },
  { id: 4, name: 'Grades', link: '/grades', borderColor: 'border-blue-600' },
];

const LinkCards = () => {
  return (
    <div className="p-8 bg-white min-h-screen">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => (
          /* Link component use kora hoyeche fast navigation-er jonno */
          <Link 
            key={card.id} 
            href={card.link}
            className={`group relative block p-6 bg-white border-t-[6px] ${card.borderColor} shadow-sm border-x border-b border-gray-200 rounded-lg hover:shadow-lg transition-all duration-300 ease-in-out`}
          >
            <div className="flex justify-between items-start">
              <h3 className="text-xl font-bold text-black group-hover:text-blue-600 transition-colors">
                {card.name}
              </h3>
              <div className="p-2 rounded-full group-hover:bg-blue-50 transition-colors">
                <ArrowUpRight className="w-5 h-5 text-black group-hover:text-blue-600" />
              </div>
            </div>
            
            <div className="mt-12 flex items-center">
              <span className="text-sm font-semibold text-blue-600">
                View Details
              </span>
              <div className="ml-2 h-[1px] w-0 group-hover:w-10 bg-blue-600 transition-all duration-300"></div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default LinkCards;