'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const projects = [
  {
    id: 1,
    title: 'Metropolitan Tower',
    location: 'Downtown District',
    category: 'Commercial',
    status: 'Completed',
    image: '/project-1.jpg',
    description: 'Modern 25-story office building with sustainable features',
  },
  {
    id: 2,
    title: 'Plaza Business Hub',
    location: 'Financial District',
    category: 'Commercial',
    status: 'Completed',
    image: '/project-2.jpg',
    description: 'State-of-the-art commercial complex with retail space',
  },
  {
    id: 3,
    title: 'Luxury Residences',
    location: 'Waterfront Area',
    category: 'Residential',
    status: 'Completed',
    image: '/project-3.jpg',
    description: 'Premium residential development with modern amenities',
  },
  {
    id: 4,
    title: 'Elite Suites Complex',
    location: 'Business Park',
    category: 'Commercial',
    status: 'Completed',
    image: '/project-1.jpg',
    description: 'Contemporary mixed-use development with premium spaces',
  },
  {
    id: 5,
    title: 'Riverside Gardens',
    location: 'Riverside District',
    category: 'Residential',
    status: 'Completed',
    image: '/property-1.jpg',
    description: 'Luxury eco-friendly residential apartments with garden views',
  },
  {
    id: 6,
    title: 'Innovation Hub',
    location: 'Tech District',
    category: 'Commercial',
    status: 'Completed',
    image: '/project-2.jpg',
    description: 'State-of-the-art workspace for startups and enterprises',
  },
  {
    id: 7,
    title: 'Heritage Plaza',
    location: 'City Center',
    category: 'Commercial',
    status: 'Ongoing',
    image: '/project-3.jpg',
    description: 'Modern architecture blending with historical aesthetics',
  },
  {
    id: 8,
    title: 'Sunset Heights',
    location: 'Hilltop Area',
    category: 'Residential',
    status: 'Completed',
    image: '/property-2.jpg',
    description: 'Premium hillside residences with panoramic city views',
  },
];

export function ProjectsGallerySection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [visibleProjects, setVisibleProjects] = useState<boolean[]>([]);

  const categories = ['All', 'Commercial', 'Residential'];

  useEffect(() => {
    setVisibleProjects(new Array(projects.length).fill(false));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = parseInt(
            entry.target.getAttribute('data-project-index') || '0'
          );
          setVisibleProjects((prev) => {
            const newState = [...prev];
            newState[index] = true;
            return newState;
          });
        }
      });
    });

    const cards = document.querySelectorAll('[data-project-index]');
    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, [selectedCategory]);

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-20 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Portfolio
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">
            Featured Projects
          </h2>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-primary text-white shadow-lg'
                  : 'bg-white text-foreground border-2 border-border hover:border-primary'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid - Desktop / Horizontal Scroll - Mobile */}
        <div className="hidden md:grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              data-project-index={index}
              className={`transform transition-all duration-700 ${
                visibleProjects[index]
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-12 opacity-0'
              }`}
            >
              <div className="glass-card overflow-hidden group h-full flex flex-col hover:glass-card-dark transition-all duration-500 hover:scale-105">
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <button className="text-white font-semibold hover:underline text-sm">
                      View Details →
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-3 gap-2">
                    <h3 className="text-lg font-bold text-foreground flex-grow">
                      {project.title}
                    </h3>
                    <Badge className="bg-primary/30 text-primary border-0 text-xs whitespace-nowrap">
                      {project.status}
                    </Badge>
                  </div>

                  <p className="text-xs text-muted-foreground/80 mb-2 flex items-center gap-1">
                    <span>📍</span> {project.location}
                  </p>
                  <p className="text-sm text-muted-foreground/70 mb-4 flex-grow group-hover:text-foreground/80 transition-colors duration-300">
                    {project.description}
                  </p>

                  <button className="text-primary font-semibold hover:text-accent transition-colors text-sm">
                    Learn More →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Horizontal Scroll */}
        <div className="md:hidden overflow-x-auto pb-4 -mx-4 px-4">
          <div className="flex gap-4 min-w-full">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                data-project-index={index}
                className={`flex-shrink-0 w-72 transform transition-all duration-700 ${
                  visibleProjects[index]
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-12 opacity-0'
                }`}
              >
                <div className="glass-card overflow-hidden group h-full flex flex-col hover:glass-card-dark transition-all duration-500 hover:scale-105">
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20">
                    <Image
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                      <button className="text-white font-semibold hover:underline text-sm">
                        View Details →
                      </button>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-3 gap-2">
                      <h3 className="text-lg font-bold text-foreground flex-grow">
                        {project.title}
                      </h3>
                      <Badge className="bg-primary/30 text-primary border-0 text-xs whitespace-nowrap">
                        {project.status}
                      </Badge>
                    </div>

                    <p className="text-xs text-muted-foreground/80 mb-2 flex items-center gap-1">
                      <span>📍</span> {project.location}
                    </p>
                    <p className="text-sm text-muted-foreground/70 mb-4 flex-grow group-hover:text-foreground/80 transition-colors duration-300">
                      {project.description}
                    </p>

                    <button className="text-primary font-semibold hover:text-accent transition-colors text-sm">
                      Learn More →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
