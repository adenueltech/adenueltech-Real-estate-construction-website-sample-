'use client';

import { useEffect, useState } from 'react';

import { Building2, Clock, Users, Star } from 'lucide-react';

const stats = [
  { value: '500+', label: 'Completed Projects', icon: Building2 },
  { value: '15+', label: 'Years of Experience', icon: Clock },
  { value: '1000+', label: 'Happy Clients', icon: Users },
  { value: '99%', label: 'Client Satisfaction', icon: Star },
];

export function StatsSection() {
  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Animate counters
          const animations = stats.map((stat) => {
            const target = parseInt(stat.value);
            return target;
          });

          let currentCounts = [...counts];
          const interval = setInterval(() => {
            let finished = true;
            currentCounts = currentCounts.map((count, index) => {
              const increment = Math.max(1, animations[index] / 30);
              const newCount = count + increment;
              if (newCount < animations[index]) {
                finished = false;
                return newCount;
              }
              return animations[index];
            });

            setCounts(currentCounts);

            if (finished) {
              clearInterval(interval);
            }
          }, 50);

          return () => clearInterval(interval);
        }
      });
    });

    const statsElement = document.getElementById('stats-section');
    if (statsElement) {
      observer.observe(statsElement);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="stats-section"
      className="py-24 bg-gradient-to-br from-primary via-accent to-primary relative overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="glass-dark text-center transform transition-all duration-500 hover:scale-110 hover:glass-card-dark group p-8 rounded-2xl"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex justify-center mb-4">
                  <Icon className="w-12 h-12 text-white group-hover:scale-125 transition-transform duration-300" />
                </div>
                <p className="text-5xl sm:text-6xl font-bold text-white mb-2 group-hover:text-accent transition-colors duration-300">
                  {Math.floor(counts[index])}{stat.value.includes('+') ? '+' : stat.value.includes('%') ? '%' : ''}
                </p>
                <p className="text-white/90 text-lg group-hover:text-white transition-colors duration-300">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
