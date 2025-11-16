import React from 'react';
import { Zap, Users, Award, Target, BookOpen, Briefcase } from 'lucide-react';

const benefits = [
  {
    icon: Zap,
    title: 'Industry-Ready Curriculum',
    description: 'Learn from curated courses designed by industry experts with real-world projects and case studies.'
  },
  {
    icon: Users,
    title: '1:1 Doubt Support',
    description: 'Get personalized mentorship and instant doubt resolution from experienced instructors 24/7.'
  },
  {
    icon: Briefcase,
    title: 'Placement Assistance',
    description: 'Access to exclusive job opportunities with 1000+ hiring partners and dedicated career support.'
  }
];

export default function BenefitsSection() {
  return (
    <section className="py-20 lg:py-28 bg-[#F9F9F9]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Why Choose <span className="text-[#FF6B00]">Us</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Empowering learners with the skills and support needed to thrive in the tech industry
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-400 group cursor-pointer border border-gray-100"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-400">
                <benefit.icon className="w-8 h-8 text-[#FF6B00]" />
              </div>
              <h3 className="text-xl font-bold text-[#111] mb-3 group-hover:text-[#FF6B00] transition-colors duration-400">
                {benefit.title}
              </h3>
              <p className="text-[#555] leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}