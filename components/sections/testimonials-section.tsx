'use client';

import { Star } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Property Owner',
    rating: 5,
    content:
      'BuildCraft transformed our vision into an exceptional home. Their professionalism and attention to detail were outstanding throughout the entire project.',
    initials: 'SJ',
    color: 'from-blue-400 to-blue-600',
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Business Owner',
    rating: 5,
    content:
      'We commissioned them for our office renovation, and they delivered beyond expectations. The project was completed on time and within budget.',
    initials: 'MC',
    color: 'from-purple-400 to-purple-600',
  },
  {
    id: 3,
    name: 'Emma Williams',
    role: 'Investor',
    rating: 5,
    content:
      'Outstanding portfolio of commercial projects. Their expertise in real estate development is unmatched. Highly recommended for serious investors.',
    initials: 'EW',
    color: 'from-cyan-400 to-cyan-600',
  },
  {
    id: 4,
    name: 'James Rodriguez',
    role: 'Developer',
    rating: 5,
    content:
      'Working with BuildCraft was a game-changer. Their innovative solutions and seamless execution made our project a great success.',
    initials: 'JR',
    color: 'from-indigo-400 to-indigo-600',
  },
  {
    id: 5,
    name: 'Lisa Anderson',
    role: 'Property Manager',
    rating: 5,
    content:
      'The quality of work is exceptional. They maintain excellent communication and ensure every detail is perfect from start to finish.',
    initials: 'LA',
    color: 'from-blue-500 to-cyan-500',
  },
];

export function TestimonialsSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    const container = scrollContainerRef.current;
    if (!container) return;

    setCanScrollLeft(container.scrollLeft > 0);
    setCanScrollRight(
      container.scrollLeft < container.scrollWidth - container.clientWidth - 10
    );
  };

  useEffect(() => {
    checkScroll();
    const container = scrollContainerRef.current;
    container?.addEventListener('scroll', checkScroll);
    window.addEventListener('resize', checkScroll);

    return () => {
      container?.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const scrollAmount = 380;
    const newScrollLeft =
      container.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount);

    container.scrollTo({
      left: newScrollLeft,
      behavior: 'smooth',
    });
  };

  return (
    <section className="py-20 bg-gradient-to-b from-background via-secondary/30 to-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4 animate-fade-in">
            Social Proof
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance animate-fade-in-up">
            What Our Clients Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in-up">
            Real feedback from satisfied clients who trust us with their projects.
          </p>
        </div>

        {/* Testimonials Scroll Container */}
        <div className="relative">
          {/* Left Gradient Overlay */}
          {canScrollLeft && (
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          )}

          {/* Right Gradient Overlay */}
          {canScrollRight && (
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
          )}

          {/* Scroll Container */}
          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto scroll-smooth pb-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style]:none [overflow-y]:hidden"
          >
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className="flex-shrink-0 w-96 animate-blur-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="glass-card h-full p-8 hover:glass-card-dark transition-all duration-500 hover:scale-105 group">
                  {/* Stars */}
                  <div className="flex gap-1 mb-6">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star
                        key={i}
                        size={20}
                        className="fill-primary text-primary group-hover:scale-110 transition-transform duration-300"
                        style={{ transitionDelay: `${i * 50}ms` }}
                      />
                    ))}
                  </div>

                  {/* Content */}
                  <p className="text-foreground/90 mb-6 leading-relaxed text-sm group-hover:text-foreground transition-colors duration-300">
                    "{testimonial.content}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4 pt-6 border-t border-white/20">
                    <div
                      className={`w-14 h-14 bg-gradient-to-br ${testimonial.color} rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110`}
                    >
                      {testimonial.initials}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                        {testimonial.name}
                      </p>
                      <p className="text-sm text-muted-foreground/80">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Scroll Controls */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={() => scroll('left')}
              disabled={!canScrollLeft}
              className={`p-3 rounded-full transition-all duration-300 ${
                canScrollLeft
                  ? 'bg-primary hover:bg-primary/90 text-white shadow-lg hover:shadow-xl'
                  : 'bg-muted text-muted-foreground cursor-not-allowed opacity-50'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => scroll('right')}
              disabled={!canScrollRight}
              className={`p-3 rounded-full transition-all duration-300 ${
                canScrollRight
                  ? 'bg-primary hover:bg-primary/90 text-white shadow-lg hover:shadow-xl'
                  : 'bg-muted text-muted-foreground cursor-not-allowed opacity-50'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
