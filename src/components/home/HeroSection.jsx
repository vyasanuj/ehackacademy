import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, BadgeCheck } from 'lucide-react';

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // defer the state change to avoid sync setState-in-effect lint error
    const t = setTimeout(() => setIsVisible(true), 0);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative bg-[#222] text-white overflow-hidden">
      {/* Background pattern overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      ></div>

      <div className="relative max-w-6xl mx-auto px-6 lg:px-12 py-12 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Content */}
          <div
            className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
          >
            <div className="space-y-4">
              <p className="text-gray-400 text-sm tracking-wider uppercase font-medium">
                Restricted by opportunities?
              </p>
              <h1 className="text-5xl lg:text-6xl xl:text-5xl font-bold leading-tight">
                Get the tech career you deserve.{' '}
                <span className="text-[#FF6B00]">Faster.</span>
              </h1>
            </div>

            <div className="space-y-6">
              {[
                { title: '128% average hike', desc: 'via our placement cell' },
                { title: '1.5 Lacs+ learners', desc: 'cracked top tech companies' },
                { title: '1,400+ alumni in MAANG', desc: '& 103 unicorn startups' },
              ].map((item, idx) => (
                <div key={idx} className="relative group">
                  {/* Corner-crossing frame decorations */}
                  <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
                    {/* Top-left corner */}
                    <div className="absolute top-0 left-0 w-8 h-8">
                      <div className="absolute top-0 left-0 w-full h-px bg-gray-500/40"></div>
                      <div className="absolute top-0 left-0 w-px h-full bg-gray-500/40"></div>
                      <div className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-gray-400/60"></div>
                    </div>

                    {/* Top-right corner */}
                    <div className="absolute top-0 right-0 w-8 h-8">
                      <div className="absolute top-0 right-0 w-full h-px bg-gray-500/40"></div>
                      <div className="absolute top-0 right-0 w-px h-full bg-gray-500/40"></div>
                      <div className="absolute -top-1 -right-1 w-2 h-2 border-t border-r border-gray-400/60"></div>
                    </div>

                    {/* Bottom-left corner */}
                    <div className="absolute bottom-0 left-0 w-8 h-8">
                      <div className="absolute bottom-0 left-0 w-full h-px bg-gray-500/40"></div>
                      <div className="absolute bottom-0 left-0 w-px h-full bg-gray-500/40"></div>
                      <div className="absolute -bottom-1 -left-1 w-2 h-2 border-b border-l border-gray-400/60"></div>
                    </div>

                    {/* Bottom-right corner */}
                    <div className="absolute bottom-0 right-0 w-8 h-8">
                      <div className="absolute bottom-0 right-0 w-full h-px bg-gray-500/40"></div>
                      <div className="absolute bottom-0 right-0 w-px h-full bg-gray-500/40"></div>
                      <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-gray-400/60"></div>
                    </div>
                  </div>

                  {/* Main card */}
                  <div className="bg-[#0b0b0b] border border-gray-600 rounded-lg p-4 flex items-center gap-4 hover:shadow-[0_6px_24px_rgba(0,0,0,0.45)] transition-all duration-300 relative">
                    <div className="w-10 h-10 flex items-center justify-center shrink-0">
                      <BadgeCheck className="w-5 h-5 text-[#FF6B00]" />
                    </div>

                    <div className="text-left">
                      <p className="text-gray-300 text-lg">
                        <span className="font-bold text-white">{item.title}</span>{' '}
                        <span className="text-gray-300">{item.desc}</span>
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>


          </div>

          {/* Right Content - Hero Image/Form */}
          <div
            className={`relative transition-all duration-1000 delay-300 flex justify-center ${isVisible ? 'opacity-100 translate-x-0 translate-y-0' : 'opacity-0 translate-x-10 translate-y-10'
              }`}
          >
            {/* Desktop MacBook-like frame (shown on large screens) */}
            <div className="hidden lg:block">
              <div className="bg-[#0b0b0b] rounded-lg p-2 ring-2 ring-amber-200/20 shadow-[0_0_28px_rgba(255,215,99,0.12)] lg:max-w-[560px] mx-auto">
                {/* laptop bezel / rectangular screen */}
                <div className="bg-white rounded-none border border-gray-200 overflow-hidden shadow-sm">
                  <div className="px-6 py-6 bg-white flex flex-col justify-start items-start w-full">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      Let&apos;s find the right course for you
                    </h3>

                    <div className="space-y-5 w-full">
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-3 block">Experience</label>
                        <div className="space-y-3">
                          {[
                            
                            'Working Professional',
                            'College Student',
                            'Others'
                          ].map((option, idx) => (
                            <label key={idx} className="flex items-center gap-3 cursor-pointer group">
                              <input
                                type="radio"
                                name={`experience-desktop`}
                                className="w-4 h-4 text-[#FF6B00] focus:ring-[#FF6B00]"
                                defaultChecked={idx === 1}
                              />
                              <span className="text-gray-700 group-hover:text-gray-900 transition-colors">
                                {option}
                              </span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Select topic of interest</label>
                        <select className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#FF6B00] focus:border-transparent transition-all text-sm">
                          <option>Select your options/choices</option>
                          <option>Data Science</option>
                          <option>Full Stack Development</option>
                          <option>Machine Learning</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Name</label>
                        <input
                          type="text"
                          placeholder="Enter name"
                          className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#FF6B00] focus:border-transparent transition-all text-sm"
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Phone Number</label>
                        <input
                          type="tel"
                          placeholder="Enter phone number"
                          className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#FF6B00] focus:border-transparent transition-all text-sm"
                        />
                      </div>

                      {/* <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Email</label>
                        <input
                          type="email"
                          placeholder="Enter email"
                          className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#FF6B00] focus:border-transparent transition-all text-sm"
                        />
                      </div> */}

                      <Button className="w-full bg-[#FF6B00] hover:bg-[#ff7d1a] text-white py-3 text-lg font-semibold rounded-md transition-all duration-400">
                        Find your course
                      </Button>

                      <p className="text-[11px] text-gray-400 mt-3">I authorise Ehackacademy to contact me with course updates & offers via Email/SMS/Whatsapp/Call. I have read and agree to <a href="#" className="underline">Privacy Policy</a> & <a href="#" className="underline">Terms of use</a></p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Plain card for small and medium screens (laptop shell only on lg+) */}
            <div className="block lg:hidden">
              <div className="w-full max-w-xs mx-auto bg-white rounded-2xl p-2 shadow-lg border border-gray-100 flex flex-col justify-start items-start">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Let&apos;s find the right course for you</h3>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Experience</label>
                    <div className="space-y-2">
                      {[
                        
                        'Working Professional' ,
                        'College Student',
                        'Others'
                      ].map((option, idx) => (
                        <label key={idx} className="flex items-center gap-3 cursor-pointer group">
                          <input type="radio" name={`experience-mobile`} className="w-4 h-4 text-[#FF6B00] focus:ring-[#FF6B00]" defaultChecked={idx === 1} />
                          <span className="text-gray-700 group-hover:text-gray-900 transition-colors text-sm">{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Select topic of interest</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF6B00] focus:border-transparent transition-all text-sm">
                      <option>Select your option/choices</option>
                      <option>Data Science</option>
                      <option>Full Stack Development</option>
                      <option>Machine Learning</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Name</label>
                    <input type="text" placeholder="Enter name" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF6B00] focus:border-transparent transition-all text-sm" />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Phone Number</label>
                    <input type="tel" placeholder="Enter phone number" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF6B00] focus:border-transparent transition-all text-sm" />
                  </div>

                  <Button className="w-full bg-[#FF6B00] hover:bg-[#ff7d1a] text-white py-3 text-base font-semibold rounded-lg transition-all duration-400">Get Started</Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}