'use client';

import { useEffect, useState } from 'react';

const partners = [
  { name: 'GreenBuild', category: 'Sustainable Materials' },
  { name: 'TechConstruct', category: 'Smart Building Tech' },
  { name: 'SafeGuard', category: 'Safety Solutions' },
  { name: 'ArchDesign', category: 'Architectural Design' },
  { name: 'InnovaEngineering', category: 'Engineering' },
  { name: 'EcoDevs', category: 'Environmental Services' },
];

export function PartnersSection() {
  const [visiblePartners, setVisiblePartners] = useState<boolean[]>([]);

  useEffect(() => {
    setVisiblePartners(new Array(partners.length).fill(false));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = parseInt(
            entry.target.getAttribute('data-partner-index') || '0'
          );
          setVisiblePartners((prev) => {
            const newState = [...prev];
            newState[index] = true;
            return newState;
          });
        }
      });
    });

    const cards = document.querySelectorAll('[data-partner-index]');
    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-20 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Partnerships
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">
            Trusted Partners & Associates
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We collaborate with industry leaders to deliver exceptional results.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {partners.map((partner, index) => (
            <div
              key={index}
              data-partner-index={index}
              className={`transform transition-all duration-700 ${
                visiblePartners[index]
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-12 opacity-0'
              }`}
            >
              <div className="glass group p-8 hover:glass-card transition-all duration-500 hover:scale-105 cursor-pointer">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center text-white font-bold text-2xl mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  {partner.name[0]}
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                  {partner.name}
                </h3>
                <p className="text-sm text-muted-foreground/80 group-hover:text-foreground/90 transition-colors duration-300">
                  {partner.category}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
