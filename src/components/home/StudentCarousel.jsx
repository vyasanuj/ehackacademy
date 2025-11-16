import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const students = [
  {
    name: 'Priya Sharma',
    company: 'Google',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
    role: 'Software Engineer'
  },
  {
    name: 'Rahul Verma',
    company: 'Amazon',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
    role: 'Full Stack Developer'
  },
  {
    name: 'Ananya Gupta',
    company: 'Microsoft',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
    role: 'Data Scientist'
  },
  {
    name: 'Arjun Patel',
    company: 'Meta',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
    role: 'Frontend Engineer'
  },
  {
    name: 'Neha Singh',
    company: 'Netflix',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop',
    role: 'ML Engineer'
  },
  {
    name: 'Vikram Reddy',
    company: 'Apple',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop',
    role: 'iOS Developer'
  }
];

export default function StudentCarousel() {
  const [isPaused, setIsPaused] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer || isPaused) return;

    const scrollSpeed = 1;
    let animationFrame;

    const scroll = () => {
      if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth / 2) {
        scrollContainer.scrollLeft = 0;
      } else {
        scrollContainer.scrollLeft += scrollSpeed;
      }
      animationFrame = requestAnimationFrame(scroll);
    };

    animationFrame = requestAnimationFrame(scroll);

    return () => cancelAnimationFrame(animationFrame);
  }, [isPaused]);

  return (
    <section className="py-20 lg:py-28 bg-[#0D1B2A] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-12">
        <div className="text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-gray-400">9 years of</span>
            <br />
            transforming tech careers
          </h2>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex gap-6 overflow-x-hidden px-6"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {[...students, ...students].map((student, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-72 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 border border-gray-700 hover:border-[#FF6B00] transition-all duration-400 group cursor-pointer"
          >
            <div className="relative mb-4">
              <img
                src={student.image}
                alt={student.name}
                className="w-full h-64 object-cover rounded-xl"
              />
              <div className="absolute bottom-3 left-3 bg-white text-gray-900 px-4 py-2 rounded-lg shadow-lg font-semibold text-sm">
                {student.company}
              </div>
            </div>
            <h3 className="text-xl font-bold text-white mb-1">{student.name}</h3>
            <p className="text-gray-400">{student.role}</p>
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 mt-16">
        <div className="text-center">
          <h3 className="text-5xl lg:text-6xl font-bold mb-2">1.5 Lacs+ learners</h3>
          <p className="text-gray-400 text-xl">placed in top tech companies</p>
        </div>
      </div>
    </section>
  );
}