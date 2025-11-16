import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronDown, Menu, X } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const workingProfessionalLinks = [
    { category: 'Domain', items: ['Data Analytics', 'Generative AI', 'Full Stack Development'] },
    { 
      category: 'Certification with IIT', 
      items: [
        'Professional Certification in Data Analytics with GenAI',
        'PG Certification in Data Analytics with GenAI'
      ] 
    },
    { 
      category: 'Job Bootcamp', 
      items: ['Data Analytics Job Bootcamp with GenAI'] 
    }
  ];

  const collegeStudentLinks = [
    'Campus Programs',
    'Student Courses',
    'Interview Preparation',
    'Competitive Programming'
  ];

  return (
    <>
      {/* Top slim banner */}
  <div className="w-full bg-linear-to-r from-pink-50 via-amber-50 to-sky-50 border-b border-transparent">
    <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="h-12 flex items-center justify-center text-sm text-gray-800">
            <span className="mr-2">✨</span>
            <span className="font-medium">Become AI ready</span>
            <a href="#" className="ml-2 underline font-semibold text-[#FF6B00]">check our AI courses</a>
          </div>
        </div>
      </div>

      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-3 items-center h-16">
            {/* Logo (left) */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#FF6B00] rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">EHA</span>
              </div>
              <span className="text-xl font-bold text-gray-900">
                ehack<span className="text-[#FF6B00]">ACADEMY</span>
              </span>
            </div>

            {/* Center nav (links) */}
            <div className="flex justify-center items-center gap-6">
              <div className="hidden md:flex items-center gap-4 whitespace-nowrap">
                <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center gap-1 text-gray-700 hover:text-[#FF6B00] transition-colors font-medium cursor-pointer whitespace-nowrap">
                    For working professionals
                    <ChevronDown className="w-4 h-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-[600px] p-6">
                    <div className="grid grid-cols-3 gap-6">
                      {workingProfessionalLinks.map((section, idx) => (
                        <div key={idx}>
                          <h4 className="font-semibold text-sm text-gray-900 mb-3">
                            {section.category}
                          </h4>
                          <div className="space-y-2">
                            {section.items.map((item, itemIdx) => (
                              <DropdownMenuItem 
                                key={itemIdx}
                                className="text-sm text-gray-600 hover:text-[#FF6B00] cursor-pointer"
                              >
                                {item}
                              </DropdownMenuItem>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center gap-1 text-gray-700 hover:text-[#FF6B00] transition-colors font-medium cursor-pointer whitespace-nowrap">
                    For College Students
                    <ChevronDown className="w-4 h-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-64 p-4">
                    <div className="space-y-2">
                      {collegeStudentLinks.map((item, idx) => (
                        <DropdownMenuItem 
                          key={idx}
                          className="text-sm text-gray-600 hover:text-[#FF6B00] cursor-pointer"
                        >
                          {item}
                        </DropdownMenuItem>
                      ))}
                    </div>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {/* Mobile Menu Button (centered) */}
              <div className="md:hidden">
                <button
                  className="text-gray-700 hover:text-[#FF6B00] transition-colors"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                  {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>

            {/* Right (login) */}
            <div className="flex justify-end items-center">
              <div className="hidden md:block">
                <Button className="bg-[#FF6B00] hover:bg-[#ff7d1a] text-white px-6 rounded-lg font-semibold transition-all duration-300">
                  Login
                </Button>
              </div>
            </div>
          </div>

          {/* Mobile Menu (below) */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-200">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">For working professionals</h4>
                  <div className="pl-4 space-y-2">
                    <p className="text-sm text-gray-600">Data Analytics</p>
                    <p className="text-sm text-gray-600">Generative AI</p>
                    <p className="text-sm text-gray-600">Full Stack Development</p>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">For College Students</h4>
                  <div className="pl-4 space-y-2">
                    {collegeStudentLinks.map((item, idx) => (
                      <p key={idx} className="text-sm text-gray-600">{item}</p>
                    ))}
                  </div>
                </div>
                <Button className="w-full bg-[#FF6B00] hover:bg-[#ff7d1a] text-white rounded-lg font-semibold">
                  Login
                </Button>
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
}