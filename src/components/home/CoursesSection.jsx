
import React, { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Clock } from 'lucide-react';

const courses = [
  {
    id: 1,
    title: 'Professional Certification in Data Analytics with GenAI',
    institution: 'Vishlesan i-hub, IIT Patna',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=250&fit=crop',
    badge: 'Certification with IIT',
    badgeColor: 'bg-amber-100 text-amber-800',
    duration: '6 months',
    category: ['all', 'data-analytics', 'generative-ai'],
    icon: '🎓'
  },
  {
    id: 2,
    title: 'PG Certification in Data Analytics with GenAI',
    institution: 'E&ICT Academy, IIT Guwahati',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=400&h=250&fit=crop',
    badge: 'Certification with IIT',
    badgeColor: 'bg-amber-100 text-amber-800',
    duration: '6 months',
    category: ['all', 'data-analytics', 'generative-ai'],
    icon: '👤'
  },
  {
    id: 3,
    title: 'Data Analytics Job Bootcamp with GenAI',
    institution: 'Coding Ninjas',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop',
    badge: 'Job bootcamp',
    badgeColor: 'bg-blue-100 text-blue-800',
    duration: '6 months',
    category: ['all', 'data-analytics'],
    icon: '😊'
  },
  {
    id: 4,
    title: 'Full Stack Development Bootcamp',
    institution: 'Coding Ninjas',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=250&fit=crop',
    badge: 'Job bootcamp',
    badgeColor: 'bg-blue-100 text-blue-800',
    duration: '6 months',
    category: ['all', 'full-stack'],
    icon: '💻'
  },
  {
    id: 5,
    title: 'Advanced Machine Learning Course',
    institution: 'Coding Ninjas',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=250&fit=crop',
    badge: 'Certification',
    badgeColor: 'bg-purple-100 text-purple-800',
    duration: '5 months',
    category: ['all', 'generative-ai'],
    icon: '🤖'
  }
];

const tabs = [
  { id: 'all', label: 'All' },
  { id: 'data-analytics', label: 'Data Analytics' },
  { id: 'generative-ai', label: 'Generative AI' },
  { id: 'full-stack', label: 'Full Stack Development' }
];

export default function CoursesSection() {
  const [activeTab, setActiveTab] = useState('all');

  const filteredCourses = courses.filter(course => 
    course.category.includes(activeTab)
  );

  return (
    <section className="py-20 lg:py-28 bg-white relative overflow-visible pt-32 lg:pt-40 mt-10">
      {/* Large background text */}
      <div className="absolute -top-12 left-0 right-0 text-center pointer-events-none z-0">
        <h2 className="text-[80px] lg:text-[120px] font-bold text-gray-300 tracking-wider opacity-100">
          OUR COURSES
        </h2>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-12">
        {/* Section heading */}
        <div className="mb-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-8">
            For working professionals
          </h3>

          {/* Tab navigation */}
          <div className="flex flex-wrap gap-3">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-gray-900 text-white shadow-lg'
                    : 'bg-white text-gray-700 border border-gray-300 hover:border-gray-400'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Horizontal scroll container */}
        <div className="relative -mx-6 lg:-mx-12">
          <div className="overflow-x-auto pb-4 px-6 lg:px-12 scrollbar-hide">
            <div className="flex gap-6" style={{ width: 'max-content' }}>
              {filteredCourses.map((course) => (
                <div
                  key={course.id}
                  className="w-[340px] flex-shrink-0 bg-white rounded-2xl border-2 border-gray-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-400 cursor-pointer group"
                >
                  {/* Course image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {/* Icon overlay */}
                    <div className="absolute bottom-3 left-3 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg text-2xl">
                      {course.icon}
                    </div>
                  </div>

                  {/* Course content */}
                  <div className="p-6 space-y-4">
                    <h4 className="text-xl font-bold text-gray-900 leading-tight group-hover:text-[#FF6B00] transition-colors">
                      {course.title}
                    </h4>

                    <p className="text-sm text-gray-600">
                      {course.institution}
                    </p>

                    <Badge className={`${course.badgeColor} border-0 font-medium px-3 py-1`}>
                      {course.badge}
                    </Badge>

                    {/* Course metadata */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 bg-blue-100 rounded flex items-center justify-center">
                          <span className="text-xs">▲</span>
                        </div>
                        <div className="w-6 h-6 bg-orange-100 rounded flex items-center justify-center">
                          <span className="text-xs">✦</span>
                        </div>
                        <div className="w-6 h-6 bg-yellow-100 rounded flex items-center justify-center">
                          <span className="text-xs">∞</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Clock className="w-4 h-4" />
                        <span>{course.duration}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}