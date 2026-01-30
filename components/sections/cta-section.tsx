'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Zap, Shield, Clock } from 'lucide-react';

export function CTASection() {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 animate-gradient-x" style={{ backgroundSize: '200% 200%' }} />
      
      {/* Animated orbs */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-blue-400/40 rounded-full blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-yellow-500/30 rounded-full blur-[120px] animate-pulse-slow" style={{ animationDelay: '1s' }} />
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)', backgroundSize: '50px 50px' }} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Main content with glassmorphism */}
        <div className="glass-card-premium p-12 sm:p-16">
          <div className="inline-block mb-6">
            <div className="glass-premium px-6 py-2 rounded-full">
              <span className="text-white font-semibold text-sm flex items-center gap-2">
                <Zap className="w-4 h-4 text-yellow-300" />
                Limited Time Offer
              </span>
            </div>
          </div>

          <h2 className="text-4xl sm:text-6xl font-bold mb-6 text-white text-balance animate-blur-in">
            Ready to Transform Your{' '}
            <span className="bg-gradient-to-r from-yellow-300 via-yellow-200 to-white bg-clip-text text-transparent">
              Project?
            </span>
          </h2>
          
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto text-balance animate-blur-in" style={{ animationDelay: '0.2s' }}>
            Let's discuss your vision and create something extraordinary together. Get a free consultation today.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 animate-blur-in" style={{ animationDelay: '0.4s' }}>
            <Link href="/booking">
              <Button className="group relative bg-white text-blue-600 hover:bg-white/90 h-14 px-10 text-base rounded-2xl shadow-2xl hover:scale-105 transition-all duration-300 overflow-hidden">
                <span className="relative z-10 flex items-center gap-2 font-semibold">
                  Book a Consultation
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-100 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                variant="outline"
                className="glass-premium border-2 border-white/40 text-white hover:bg-white/20 h-14 px-10 text-base rounded-2xl backdrop-blur-xl hover:scale-105 transition-all duration-300"
              >
                Get in Touch
              </Button>
            </Link>
          </div>

          {/* Feature highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-12 border-t border-white/20 animate-blur-in" style={{ animationDelay: '0.6s' }}>
            <div className="glass-stat group hover:scale-105 transition-all duration-300">
              <Clock className="w-8 h-8 text-blue-300 mb-3 mx-auto group-hover:rotate-12 transition-transform" />
              <p className="text-3xl font-bold text-white mb-2">24/7</p>
              <p className="text-white/70 text-sm">Customer Support</p>
            </div>
            <div className="glass-stat group hover:scale-105 transition-all duration-300">
              <Shield className="w-8 h-8 text-yellow-300 mb-3 mx-auto group-hover:rotate-12 transition-transform" />
              <p className="text-3xl font-bold text-white mb-2">100%</p>
              <p className="text-white/70 text-sm">Professional Team</p>
            </div>
            <div className="glass-stat group hover:scale-105 transition-all duration-300">
              <Zap className="w-8 h-8 text-blue-200 mb-3 mx-auto group-hover:rotate-12 transition-transform" />
              <p className="text-3xl font-bold text-white mb-2">On-Time</p>
              <p className="text-white/70 text-sm">Project Delivery</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
