'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Heart, MapPin, Bed, Bath, Maximize2 } from 'lucide-react';

const properties = [
  {
    id: 1,
    title: 'Luxury Penthouse',
    location: 'Downtown Premium District',
    price: '$2,500,000',
    beds: 3,
    baths: 3,
    sqft: '3,500',
    image: '/property-1.jpg',
    status: 'Available',
  },
  {
    id: 2,
    title: 'Modern Apartment',
    location: 'Waterfront Avenue',
    price: '$1,200,000',
    beds: 2,
    baths: 2,
    sqft: '1,800',
    image: '/property-2.jpg',
    status: 'Available',
  },
];

export function PropertiesSection() {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [visibleProps, setVisibleProps] = useState<boolean[]>([]);

  useEffect(() => {
    setVisibleProps(new Array(properties.length).fill(false));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = parseInt(
            entry.target.getAttribute('data-prop-index') || '0'
          );
          setVisibleProps((prev) => {
            const newState = [...prev];
            newState[index] = true;
            return newState;
          });
        }
      });
    });

    const cards = document.querySelectorAll('[data-prop-index]');
    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="properties" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Real Estate
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">
            Premium Properties
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our curated collection of luxury residential and commercial
            properties.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {properties.map((property, index) => (
            <div
              key={property.id}
              data-prop-index={index}
              className={`transform transition-all duration-700 ${
                visibleProps[index]
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-12 opacity-0'
              }`}
            >
              <div className="glass-card overflow-hidden group h-full flex flex-col hover:glass-card-dark transition-all duration-500 hover:scale-105">
                {/* Image */}
                <div className="relative h-80 overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20">
                  <Image
                    src={property.image || "/placeholder.svg"}
                    alt={property.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 flex gap-2">
                    <Badge className="bg-primary text-white border-0">
                      {property.status}
                    </Badge>
                  </div>
                  <button
                    onClick={() =>
                      setFavorites((prev) =>
                        prev.includes(property.id)
                          ? prev.filter((id) => id !== property.id)
                          : [...prev, property.id]
                      )
                    }
                    className="absolute bottom-4 right-4 bg-white rounded-full p-3 hover:bg-primary hover:text-white transition-all duration-300 shadow-lg"
                  >
                    <Heart
                      size={20}
                      fill={favorites.includes(property.id) ? 'currentColor' : 'none'}
                    />
                  </button>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                    {property.title}
                  </h3>
                  <p className="text-sm text-muted-foreground/80 mb-4 flex items-center gap-2 group-hover:text-foreground/90 transition-colors duration-300">
                    <MapPin size={16} />
                    {property.location}
                  </p>

                  <p className="text-3xl font-bold text-primary mb-6 group-hover:text-accent transition-colors duration-300">
                    {property.price}
                  </p>

                  {/* Features */}
                  <div className="grid grid-cols-3 gap-4 mb-6 pb-6 border-b border-border">
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 text-foreground font-semibold">
                        <Bed size={18} />
                        {property.beds}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        Bedrooms
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 text-foreground font-semibold">
                        <Bath size={18} />
                        {property.baths}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        Bathrooms
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 text-foreground font-semibold">
                        <Maximize2 size={18} />
                        {property.sqft}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        Sq Ft
                      </p>
                    </div>
                  </div>

                  <Button className="w-full bg-primary hover:bg-primary/90 h-12 font-semibold">
                    Schedule Viewing
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            className="border-primary text-primary hover:bg-primary/10 bg-transparent"
          >
            View All Properties
          </Button>
        </div>
      </div>
    </section>
  );
}
