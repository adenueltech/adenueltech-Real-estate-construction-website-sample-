'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ChevronDown, Sparkles, Award, Users, TrendingUp } from 'lucide-react';
import { useEffect, useState } from 'react';

export function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsLoaded(true);
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 20,
        y: (e.clientY / window.innerHeight) * 20,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      id="home"
      className="relative w-full h-screen min-h-[700px] overflow-hidden pt-20"
    >
      {/* Animated Background with Parallax */}
      <div className="absolute inset-0">
        <Image
          src="/hero-bg.jpg"
          alt="Modern construction site"
          fill
          className="object-cover scale-110 transition-transform duration-[3000ms]"
          style={{
            transform: `translate(${mousePosition.x * 0.5}px, ${mousePosition.y * 0.5}px) scale(1.1)`,
          }}
          priority
          quality={90}
        />
        {/* Multi-layer gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/60 via-blue-800/40 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        
        {/* Animated gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/30 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-500/20 rounded-full blur-[120px] animate-pulse-slow" style={{ animationDelay: '1s' }} />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/40 rounded-full animate-float-particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className={`transform transition-all duration-1000 delay-200 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
              {/* Badge with shimmer effect */}
              <div className="mb-8 inline-block">
                <div className="glass-premium px-6 py-3 rounded-full inline-flex items-center gap-2 group hover:scale-105 transition-transform duration-300">
                  <Sparkles className="w-4 h-4 text-yellow-300 animate-pulse" />
                  <span className="text-white font-semibold text-sm bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                    Building Excellence Since 2010
                  </span>
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer-slow" />
                </div>
              </div>

              {/* Main heading with gradient */}
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-[1.1] text-balance">
                <span className="block text-white animate-blur-in">Transform Your</span>
                <span className="block bg-gradient-to-r from-blue-400 via-blue-300 to-yellow-400 bg-clip-text text-transparent animate-gradient-x animate-blur-in" style={{ animationDelay: '0.2s' }}>
                  Vision Into Reality
                </span>
              </h1>

              <p className="text-lg text-white/90 mb-10 max-w-xl leading-relaxed animate-blur-in" style={{ animationDelay: '0.4s' }}>
                Premium construction and real estate development services for residential, commercial, and institutional projects. Your dream space awaits.
              </p>

              {/* CTA Buttons with enhanced styling */}
              <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-blur-in" style={{ animationDelay: '0.6s' }}>
                <Link href="/booking">
                  <Button
                    size="lg"
                    className="group relative bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white text-base h-14 px-10 w-full sm:w-auto rounded-2xl shadow-2xl shadow-blue-500/50 hover:shadow-blue-500/70 transition-all duration-300 hover:scale-105 overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      Get Started
                      <TrendingUp className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  size="lg"
                  className="glass-premium border-2 border-white/30 text-white hover:bg-white/20 text-base h-14 px-10 w-full sm:w-auto rounded-2xl backdrop-blur-xl hover:scale-105 transition-all duration-300"
                >
                  Learn More
                </Button>
              </div>

              {/* Enhanced Stats with glassmorphism */}
              <div className="grid grid-cols-3 gap-4 animate-blur-in" style={{ animationDelay: '0.8s' }}>
                <div className="glass-stat group hover:scale-105 transition-all duration-300 cursor-pointer">
                  <Award className="w-6 h-6 text-blue-400 mb-2 group-hover:rotate-12 transition-transform" />
                  <p className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-blue-300 bg-clip-text text-transparent">500+</p>
                  <p className="text-white/70 text-xs mt-1">Projects Completed</p>
                </div>
                <div className="glass-stat group hover:scale-105 transition-all duration-300 cursor-pointer">
                  <Users className="w-6 h-6 text-yellow-400 mb-2 group-hover:rotate-12 transition-transform" />
                  <p className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-300 bg-clip-text text-transparent">15+</p>
                  <p className="text-white/70 text-xs mt-1">Years Experience</p>
                </div>
                <div className="glass-stat group hover:scale-105 transition-all duration-300 cursor-pointer">
                  <Sparkles className="w-6 h-6 text-blue-300 mb-2 group-hover:rotate-12 transition-transform" />
                  <p className="text-3xl font-bold bg-gradient-to-r from-blue-300 to-yellow-400 bg-clip-text text-transparent">99%</p>
                  <p className="text-white/70 text-xs mt-1">Client Satisfaction</p>
                </div>
              </div>
            </div>

            {/* Right Visual - Enhanced Floating Cards */}
            <div className={`hidden lg:block relative h-[500px] transform transition-all duration-1000 delay-400 ${isLoaded ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0'}`}>
              {/* Card 1 */}
              <div 
                className="absolute top-0 right-0 w-72 glass-card-premium p-8 transform hover:scale-105 hover:rotate-1 transition-all duration-500 animate-float-slow group cursor-pointer"
                style={{ 
                  animationDelay: '0s',
                  transform: `translate(${mousePosition.x * -0.5}px, ${mousePosition.y * -0.5}px)`,
                }}
              >
                <div className="absolute top-4 right-4 w-12 h-12 bg-gradient-to-br from-blue-500/30 to-blue-400/30 rounded-full blur-xl group-hover:blur-2xl transition-all" />
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">On-Time Delivery</h3>
                  <p className="text-white/80 text-sm leading-relaxed">Every project completed on schedule with premium quality standards</p>
                </div>
              </div>

              {/* Card 2 - Featured */}
              <div 
                className="absolute top-32 right-24 w-72 glass-card-premium-featured p-8 transform hover:scale-105 hover:rotate-1 transition-all duration-500 animate-float-slow group cursor-pointer"
                style={{ 
                  animationDelay: '0.5s',
                  transform: `translate(${mousePosition.x * -0.3}px, ${mousePosition.y * -0.3}px)`,
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/40 to-yellow-600/30 rounded-3xl" />
                <div className="absolute top-4 right-4 w-16 h-16 bg-gradient-to-br from-blue-400/40 to-yellow-400/30 rounded-full blur-2xl group-hover:blur-3xl transition-all" />
                <div className="relative">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-xl rounded-2xl flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">Expert Team</h3>
                  <p className="text-white/90 text-sm leading-relaxed">Certified professionals with decades of combined experience</p>
                </div>
              </div>

              {/* Card 3 */}
              <div 
                className="absolute bottom-0 right-8 w-72 glass-card-premium p-8 transform hover:scale-105 hover:rotate-1 transition-all duration-500 animate-float-slow group cursor-pointer"
                style={{ 
                  animationDelay: '1s',
                  transform: `translate(${mousePosition.x * -0.7}px, ${mousePosition.y * -0.7}px)`,
                }}
              >
                <div className="absolute top-4 right-4 w-12 h-12 bg-gradient-to-br from-yellow-500/30 to-yellow-400/30 rounded-full blur-xl group-hover:blur-2xl transition-all" />
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-2xl flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-yellow-300 transition-colors">Affordable Pricing</h3>
                  <p className="text-white/80 text-sm leading-relaxed">Competitive rates without compromising on quality</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-10 animate-bounce-slow">
        <div className="glass-premium p-3 rounded-full">
          <ChevronDown className="text-white w-6 h-6" />
        </div>
      </div>
    </section>
  );
}
