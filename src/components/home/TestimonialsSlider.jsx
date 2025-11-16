import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';

const testimonials = [
  {
    quote: "The curriculum was perfectly aligned with industry standards. The mentors were incredibly supportive and helped me land my dream job at Google.",
    name: "Priya Sharma",
    role: "Software Engineer",
    company: "Google",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop"
  },
  {
    quote: "From zero coding knowledge to a full-stack developer role at Amazon. The structured learning path and hands-on projects made all the difference.",
    name: "Rahul Verma",
    role: "Full Stack Developer",
    company: "Amazon",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop"
  },
  {
    quote: "The placement assistance was phenomenal. Regular mock interviews and resume reviews helped me crack multiple FAANG interviews.",
    name: "Ananya Gupta",
    role: "Data Scientist",
    company: "Microsoft",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop"
  }
];

export default function TestimonialsSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            What Our <span className="text-[#FF6B00]">Students Say</span>
          </h2>
          <p className="text-gray-600 text-lg">Real success stories from our alumni</p>
        </div>

        <div className="relative">
          <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-12 lg:p-16 shadow-xl border border-gray-100">
            <Quote className="w-16 h-16 text-[#FF6B00] opacity-20 mb-6" />
            
            <div className="mb-10">
              <p className="text-2xl lg:text-3xl font-medium text-gray-800 leading-relaxed">
                "{testimonials[currentIndex].quote}"
              </p>
            </div>

            <div className="flex items-center gap-6">
              <img
                src={testimonials[currentIndex].image}
                alt={testimonials[currentIndex].name}
                className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-lg"
              />
              <div>
                <h4 className="text-xl font-bold text-gray-900">
                  {testimonials[currentIndex].name}
                </h4>
                <p className="text-gray-600">
                  {testimonials[currentIndex].role} at {testimonials[currentIndex].company}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prev}
              className="rounded-full w-12 h-12 border-2 hover:border-[#FF6B00] hover:text-[#FF6B00] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-400 ${
                    index === currentIndex
                      ? 'bg-[#FF6B00] w-8'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={next}
              className="rounded-full w-12 h-12 border-2 hover:border-[#FF6B00] hover:text-[#FF6B00] transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}