'use client';

import React from "react"

import { useState } from 'react';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <>
      <Header />
      <main className="pt-24 pb-12">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-primary to-accent py-16 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl font-bold mb-4 text-balance">
              Get in Touch
            </h1>
            <p className="text-xl text-white/90">
              We're here to help and answer any questions you might have.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* Contact Info Cards */}
            <div className="glass-card p-8 group hover:glass-card-dark transition-all duration-500 hover:scale-105">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gradient-to-br from-primary/40 to-accent/30 rounded-xl group-hover:from-primary/60 group-hover:to-accent/50 transition-all duration-300">
                  <Phone className="text-primary group-hover:scale-110 transition-transform" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-foreground mb-1">
                    Phone
                  </h3>
                  <p className="text-muted-foreground">+1 (555) 123-4567</p>
                </div>
              </div>
            </div>

            <div className="p-8 border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Mail className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-foreground mb-1 group-hover:text-primary transition-colors">
                    Phone
                  </h3>
                  <p className="text-muted-foreground/80 group-hover:text-foreground/90 transition-colors">+1 (555) 123-4567</p>
                </div>
              </div>
            </div>

            <div className="glass-card p-8 group hover:glass-card-dark transition-all duration-500 hover:scale-105">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gradient-to-br from-primary/40 to-accent/30 rounded-xl group-hover:from-primary/60 group-hover:to-accent/50 transition-all duration-300">
                  <Mail className="text-primary group-hover:scale-110 transition-transform" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-foreground mb-1 group-hover:text-primary transition-colors">
                    Email
                  </h3>
                  <p className="text-muted-foreground/80 group-hover:text-foreground/90 transition-colors">info@buildcraft.com</p>
                </div>
              </div>
            </div>

            <div className="glass-card p-8 group hover:glass-card-dark transition-all duration-500 hover:scale-105">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gradient-to-br from-primary/40 to-accent/30 rounded-xl group-hover:from-primary/60 group-hover:to-accent/50 transition-all duration-300">
                  <MapPin className="text-primary group-hover:scale-110 transition-transform" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-foreground mb-1 group-hover:text-primary transition-colors">
                    Address
                  </h3>
                  <p className="text-muted-foreground/80 group-hover:text-foreground/90 transition-colors">
                    Downtown District, City 12345
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Send us a Message
              </h2>

              {submitted && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg animate-fade-in-up">
                  <p className="text-green-700 font-semibold">
                    ✓ Thank you! Your message has been sent successfully.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/40 backdrop-blur border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white/60 transition-all"
                    placeholder="John Doe"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/40 backdrop-blur border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white/60 transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white/40 backdrop-blur border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white/60 transition-all"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/40 backdrop-blur border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white/60 transition-all"
                    placeholder="Project Inquiry"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-white/40 backdrop-blur border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white/60 transition-all resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 h-12 text-base font-semibold"
                >
                  Send Message
                </Button>
              </form>
            </div>

            {/* Additional Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">
                  Business Hours
                </h2>
                <div className="glass-card p-8">
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-foreground font-semibold">
                        Monday - Friday
                      </span>
                      <span className="text-muted-foreground">9:00 - 18:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-foreground font-semibold">
                        Saturday
                      </span>
                      <span className="text-muted-foreground">10:00 - 16:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-foreground font-semibold">
                        Sunday
                      </span>
                      <span className="text-muted-foreground">Closed</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">
                  Why Choose Us?
                </h2>
                <ul className="space-y-3">
                  {[
                    'Experienced professionals',
                    'Timely project delivery',
                    '24/7 customer support',
                    'Competitive pricing',
                    'Quality guarantees',
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <span className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                        ✓
                      </span>
                      <span className="text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link href="/booking">
                <Button
                  size="lg"
                  className="w-full bg-primary hover:bg-primary/90 h-12 text-base"
                >
                  Book a Consultation Instead
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
