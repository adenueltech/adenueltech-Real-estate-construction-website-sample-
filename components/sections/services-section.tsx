'use client';

import {
  Building2,
  Home,
  Hammer,
  ShieldCheck,
  Users,
  Zap,
} from 'lucide-react';
import { useEffect, useState } from 'react';

const services = [
  {
    icon: Building2,
    title: 'Commercial Construction',
    description:
      'Modern office spaces, retail centers, and industrial facilities built to the highest standards.',
    gradient: 'from-blue-600 to-blue-700',
  },
  {
    icon: Home,
    title: 'Residential Development',
    description:
      'Luxury apartments, villas, and housing projects designed for contemporary living.',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Hammer,
    title: 'Renovation & Remodeling',
    description:
      'Transform existing spaces with expert renovation and modernization services.',
    gradient: 'from-yellow-500 to-yellow-600',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Assurance',
    description:
      'Rigorous inspections and compliance checks ensure premium quality throughout.',
    gradient: 'from-blue-400 to-blue-600',
  },
  {
    icon: Users,
    title: 'Consultation & Advisory',
    description:
      'Expert guidance for project planning, budgeting, and feasibility studies.',
    gradient: 'from-yellow-400 to-yellow-600',
  },
  {
    icon: Zap,
    title: 'Project Management',
    description:
      'End-to-end management ensuring timely delivery and optimal resource allocation.',
    gradient: 'from-blue-500 to-blue-700',
  },
];

export function ServicesSection() {
  const [visibleCards, setVisibleCards] = useState<boolean[]>([]);

  useEffect(() => {
    setVisibleCards(new Array(services.length).fill(false));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(
              entry.target.getAttribute('data-index') || '0'
            );
            setVisibleCards((prev) => {
              const newState = [...prev];
              newState[index] = true;
              return newState;
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = document.querySelectorAll('[data-index]');
    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-background to-muted/30 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-block mb-6">
            <div className="glass-premium px-6 py-3 rounded-full">
              <span className="text-primary font-semibold text-sm">Our Expertise</span>
            </div>
          </div>
          <h2 className="text-4xl sm:text-6xl font-bold mb-6 text-balance">
            <span className="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
              Comprehensive Services
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            From planning to execution, we deliver excellence across all aspects
            of construction and real estate development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                data-index={index}
                className={`transform transition-all duration-700 ${
                  visibleCards[index]
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-12 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="relative h-full p-8 glass-card-premium group cursor-pointer hover:scale-105 transition-all duration-500">
                  {/* Gradient glow effect */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-500`} />
                  
                  {/* Animated border gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-20 rounded-3xl blur-xl transition-opacity duration-500`} />
                  
                  <div className="relative">
                    {/* Icon container with gradient */}
                    <div className={`mb-6 p-4 bg-gradient-to-br ${service.gradient} rounded-2xl w-fit group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}>
                      <Icon className="text-white" size={28} />
                    </div>
                    
                    <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                      {service.title}
                    </h3>
                    
                    <p className="text-muted-foreground leading-relaxed group-hover:text-foreground transition-colors duration-300">
                      {service.description}
                    </p>
                  </div>

                  {/* Hover shine effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 rounded-3xl" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
