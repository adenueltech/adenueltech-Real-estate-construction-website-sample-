'use client';

import React from "react"

import { useState } from 'react';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    serviceType: '',
    projectType: '',
    timeline: '',
    budget: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    description: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(step + 1);
  };

  const handlePrevious = () => {
    setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setStep(1);
      setFormData({
        serviceType: '',
        projectType: '',
        timeline: '',
        budget: '',
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        description: '',
      });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <>
      <Header />
      <main className="pt-24 pb-12 bg-secondary/50 min-h-screen">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-primary to-accent py-12 text-white mb-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl font-bold mb-3">Book a Consultation</h1>
            <p className="text-lg text-white/90">
              Schedule your project consultation with our expert team
            </p>
          </div>
        </div>

        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          {submitted && (
            <div className="mb-8 p-6 bg-green-50 border-2 border-green-300 rounded-lg animate-fade-in-up">
              <p className="text-green-700 font-bold text-lg">
                ✓ Booking Confirmed!
              </p>
              <p className="text-green-600 mt-2">
                We'll contact you shortly to confirm your consultation time.
              </p>
            </div>
          )}

          {!submitted && (
            <>
              {/* Progress Indicator */}
              <div className="mb-8">
                <div className="flex justify-between mb-4">
                  {[1, 2, 3].map((stepNum) => (
                    <div key={stepNum} className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
                          stepNum <= step
                            ? 'bg-primary text-white'
                            : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        {stepNum}
                      </div>
                      {stepNum < 3 && (
                        <div
                          className={`flex-grow h-1 transition-all duration-300 ${
                            stepNum < step
                              ? 'bg-primary'
                              : 'bg-muted'
                          }`}
                        />
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Project Details</span>
                  <span>Timeline & Budget</span>
                  <span>Personal Info</span>
                </div>
              </div>

              {/* Form Card */}
              <Card className="p-8 border-0 shadow-lg">
                <form onSubmit={step === 3 ? handleSubmit : handleNext}>
                  {/* Step 1: Project Details */}
                  {step === 1 && (
                    <div className="space-y-6 animate-fade-in-up">
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-3">
                          Service Type
                        </label>
                        <div className="space-y-3">
                          {[
                            { value: 'construction', label: 'Construction' },
                            {
                              value: 'real-estate',
                              label: 'Real Estate Consultation',
                            },
                            { value: 'renovation', label: 'Renovation' },
                            {
                              value: 'consultation',
                              label: 'General Consultation',
                            },
                          ].map((option) => (
                            <label
                              key={option.value}
                              className="flex items-center gap-3 p-3 border-2 border-border rounded-lg cursor-pointer hover:border-primary transition-all"
                            >
                              <input
                                type="radio"
                                name="serviceType"
                                value={option.value}
                                checked={formData.serviceType === option.value}
                                onChange={handleChange}
                                required
                                className="w-4 h-4"
                              />
                              <span className="text-foreground font-medium">
                                {option.label}
                              </span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-3">
                          Project Type
                        </label>
                        <select
                          name="projectType"
                          value={formData.projectType}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary transition-all"
                        >
                          <option value="">Select a project type</option>
                          <option value="residential">Residential</option>
                          <option value="commercial">Commercial</option>
                          <option value="mixed">Mixed Use</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-3">
                          Project Description
                        </label>
                        <textarea
                          name="description"
                          value={formData.description}
                          onChange={handleChange}
                          required
                          rows={5}
                          className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary transition-all resize-none"
                          placeholder="Describe your project in detail..."
                        />
                      </div>
                    </div>
                  )}

                  {/* Step 2: Timeline & Budget */}
                  {step === 2 && (
                    <div className="space-y-6 animate-fade-in-up">
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-3">
                          Project Timeline
                        </label>
                        <select
                          name="timeline"
                          value={formData.timeline}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary transition-all"
                        >
                          <option value="">Select timeline</option>
                          <option value="3-months">Within 3 months</option>
                          <option value="6-months">3-6 months</option>
                          <option value="1-year">6-12 months</option>
                          <option value="1plus-years">1+ years</option>
                          <option value="planning">Still in planning</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-3">
                          Estimated Budget
                        </label>
                        <select
                          name="budget"
                          value={formData.budget}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary transition-all"
                        >
                          <option value="">Select budget range</option>
                          <option value="under-100k">Under $100,000</option>
                          <option value="100k-500k">$100,000 - $500,000</option>
                          <option value="500k-1m">$500,000 - $1M</option>
                          <option value="1m-5m">$1M - $5M</option>
                          <option value="5m-plus">$5M+</option>
                          <option value="not-sure">Not sure yet</option>
                        </select>
                      </div>

                      <div className="p-4 bg-primary/10 rounded-lg">
                        <p className="text-sm text-foreground">
                          💡 <strong>Tip:</strong> Providing accurate timeline
                          and budget helps us give you a better consultation
                          and proposal.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Personal Info */}
                  {step === 3 && (
                    <div className="space-y-6 animate-fade-in-up">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">
                            First Name
                          </label>
                          <input
                            type="text"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary transition-all"
                            placeholder="John"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">
                            Last Name
                          </label>
                          <input
                            type="text"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary transition-all"
                            placeholder="Doe"
                          />
                        </div>
                      </div>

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
                          className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary transition-all"
                          placeholder="john@example.com"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary transition-all"
                          placeholder="+1 (555) 000-0000"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">
                          Project Address
                        </label>
                        <input
                          type="text"
                          name="address"
                          value={formData.address}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary transition-all"
                          placeholder="123 Main St, City"
                        />
                      </div>
                    </div>
                  )}

                  {/* Buttons */}
                  <div className="flex gap-4 mt-8">
                    {step > 1 && (
                      <Button
                        type="button"
                        onClick={handlePrevious}
                        variant="outline"
                        className="flex-1 h-12 border-primary text-primary hover:bg-primary/10 bg-transparent"
                      >
                        Previous
                      </Button>
                    )}
                    <Button
                      type="submit"
                      className={`flex-1 bg-primary hover:bg-primary/90 h-12 font-semibold ${
                        step === 1 ? 'w-full' : ''
                      }`}
                    >
                      {step === 3 ? 'Book Consultation' : 'Next'}
                    </Button>
                  </div>
                </form>
              </Card>

              <div className="mt-6 text-center">
                <p className="text-muted-foreground">
                  Prefer to call? {' '}
                  <Link
                    href="/contact"
                    className="text-primary font-semibold hover:underline"
                  >
                    Contact us directly
                  </Link>
                </p>
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
