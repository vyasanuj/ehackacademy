import React, { useEffect, useRef } from 'react';
import { Users, GraduationCap, Briefcase } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: Users,
    title: 'Fastest 1:1 doubt support',
    description: 'Get instant answers from expert mentors available 24/7 to resolve your queries',
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&h=600&fit=crop'
  },
  {
    icon: GraduationCap,
    title: 'Stanford/IIT/MAANG faculty',
    description: 'Learn from world-class instructors with years of industry experience',
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&h=600&fit=crop'
  },
  {
    icon: Briefcase,
    title: 'Placement assistance',
    description: 'Dedicated career support with curated job openings and industry referrals',
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=600&fit=crop'
  }
];

export default function FeaturesShowcase() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const cardsRef = useRef([]);
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation with glow effect
      gsap.from(headingRef.current, {
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 80%',
          end: 'top 50%',
          toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: 50,
        scale: 0.9,
        duration: 1,
        ease: 'power3.out'
      });

      // Pin the section while cards flip
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'center center',
        end: '+=120%',
        pin: true,
        pinSpacing: true,
      });

      // Card flip animations - middle first, then sides
      cardsRef.current.forEach((card, index) => {
        if (!card) return;

        const cardInner = card.querySelector('.card-inner');
        
        // Initial state - cards are face down
        gsap.set(cardInner, { rotateY: 180 });

        // Define flip order: middle (index 1) first, then left (0), then right (2)
        let flipOrder;
        if (index === 1) flipOrder = 0; // Middle flips first - scroll 1
        else if (index === 0) flipOrder = 1; // Left flips second - scroll 2
        else flipOrder = 2; // Right flips third - scroll 3

        // Each card flips during its own scroll segment
        // Faster flipping with tighter scroll segments
        
        gsap.to(cardInner, {
          rotateY: 0,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'center center',
            end: '+=120%',
            scrub: 0.5,
            onUpdate: (self) => {
              const progress = self.progress;
              const segmentDuration = 0.12; // Each flip takes 12% of scroll
              const startProgress = flipOrder * 0.15; // Start at 0%, 15%, 30%
              const endProgress = startProgress + segmentDuration;
              
              if (progress >= startProgress && progress < endProgress) {
                // Currently flipping this card
                const localProgress = (progress - startProgress) / segmentDuration;
                const rotation = 180 - (localProgress * 180);
                gsap.set(cardInner, { rotateY: rotation });
              } else if (progress >= endProgress) {
                // Flip complete
                gsap.set(cardInner, { rotateY: 0 });
              } else {
                // Not yet flipping
                gsap.set(cardInner, { rotateY: 180 });
              }
            }
          },
          ease: 'power2.inOut',
        });

        // Glow pulse animation
        const glow = card.querySelector('.card-glow');
        gsap.to(glow, {
          opacity: 0.4,
          scale: 1.05,
          duration: 2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: index * 0.3
        });
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-20 lg:py-32 bg-[#222] text-white overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        {/* Heading */}
        <div ref={headingRef} className="text-center mb-16 lg:mb-24">
          <h2 className="text-5xl lg:text-7xl font-bold mb-4">
            <span className="relative inline-block text-[#FF6B00]">
              WHY CHOOSE US
            </span>
          </h2>
          <p className="text-gray-400 text-lg lg:text-xl max-w-2xl mx-auto mt-6">
            Discover what makes us stand out from the rest
          </p>
        </div>

        {/* Cards Container */}
        <div ref={containerRef} className="relative flex justify-center items-start gap-6 lg:gap-8 perspective-1000">
          {features.map((feature, index) => (
            <div
              key={index}
              ref={el => cardsRef.current[index] = el}
              className={`card-container relative z-10 w-64 lg:w-72 ${
                index === 1 ? '' : 'mt-12 lg:mt-16'
              }`}
            >
              {/* Card */}
              <div className="card-inner relative w-full transition-transform duration-1000" style={{ transformStyle: 'preserve-3d' }}>
                {/* Card Front */}
                <div className="card-front relative bg-gray-900 rounded-2xl overflow-hidden border-2 border-[#FF6B00] shadow-2xl" style={{ backfaceVisibility: 'hidden' }}>
                  {/* Decorative corners */}
                  <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-[#FF6B00] rounded-tl-2xl"></div>
                  <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-[#FF6B00] rounded-tr-2xl"></div>
                  <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-[#FF6B00] rounded-bl-2xl"></div>
                  <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-[#FF6B00] rounded-br-2xl"></div>

                  {/* Geometric pattern overlay */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                      backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, #FF6B00 10px, #FF6B00 11px)`
                    }}></div>
                  </div>

                  {/* Image Section - Playing card proportion */}
                  <div className="relative h-72 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-gray-900 z-10"></div>
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Content Section */}
                  <div className="relative p-5 lg:p-6">
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-1 bg-gradient-to-r from-transparent via-[#FF6B00] to-transparent"></div>
                    
                    <h3 className="text-lg lg:text-xl font-bold mb-2 text-center text-white">
                      {feature.title}
                    </h3>
                    <p className="text-gray-400 text-xs lg:text-sm text-center leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>

                {/* Card Back (initially visible) */}
                <div className="card-back absolute inset-0 bg-[#FF6B00] rounded-2xl overflow-hidden border-2 border-orange-400 shadow-2xl" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute inset-0" style={{
                      backgroundImage: `radial-gradient(circle at 30% 50%, transparent 20%, rgba(0,0,0,0.5) 21%, rgba(0,0,0,0.5) 34%, transparent 35%, transparent), radial-gradient(circle at 70% 70%, transparent 20%, rgba(0,0,0,0.5) 21%, rgba(0,0,0,0.5) 34%, transparent 35%, transparent)`
                    }}></div>
                  </div>
                  <div className="relative h-full flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="text-6xl font-bold text-white/30">?</div>
                    </div>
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