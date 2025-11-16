"use client";
import React from 'react';
import Navbar from '../components/home/Navbar';
import HeroSection from '../components/home/HeroSection';
import CoursesSection from '../components/home/CoursesSection';
import LogoGrid from '../components/home/LogoGrid';
import StudentCarousel from '../components/home/StudentCarousel';
import FeaturesShowcase from '../components/home/FeaturesShowcase';
import TestimonialsSlider from '../components/home/TestimonialsSlider';
import Footer from '../components/home/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <CoursesSection />
      <LogoGrid />
      <StudentCarousel />
      <FeaturesShowcase />
      <TestimonialsSlider />
      <Footer />
    </div>
  );
}