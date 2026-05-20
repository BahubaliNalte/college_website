'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { X } from 'lucide-react';

const galleryImages = [
  {
    id: 1,
    title: 'Main Campus Building',
    category: 'Campus',
    image:
      'https://images.unsplash.com/photo-1427504494785-cdbed4cb8366?w=600&h=600&fit=crop',
  },
  {
    id: 2,
    title: 'Library',
    category: 'Facilities',
    image:
      'https://images.unsplash.com/photo-150784272343-583f20270319?w=400&h=600&fit=crop',
  },
  {
    id: 3,
    title: 'Science Lab',
    category: 'Facilities',
    image:
      'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=600&h=400&fit=crop',
  },
  {
    id: 4,
    title: 'Sports Complex',
    category: 'Campus',
    image:
      'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&h=600&fit=crop',
  },
  {
    id: 5,
    title: 'Annual Fest',
    category: 'Events',
    image:
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&h=400&fit=crop',
  },
  {
    id: 6,
    title: 'Graduation Ceremony',
    category: 'Events',
    image:
      'https://images.unsplash.com/photo-1517457373614-b7152f800fd1?w=600&h=600&fit=crop',
  },
  {
    id: 7,
    title: 'Student Activities',
    category: 'Students',
    image:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=600&fit=crop',
  },
  {
    id: 8,
    title: 'Classroom',
    category: 'Facilities',
    image:
      'https://images.unsplash.com/photo-1522202176988-696fb6bca458?w=600&h=400&fit=crop',
  },
];

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<(typeof galleryImages)[0] | null>(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(galleryImages.map((img) => img.category)))];

  const filteredImages =
    activeCategory === 'All'
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        {/* Page Header */}
        <section className="bg-gradient-to-br from-primary/10 to-secondary/10 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
              Gallery
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore the vibrant campus life and facilities of Mahavidhyalaya.
            </p>
          </div>
        </section>

        {/* Filter Buttons */}
        <section className="py-12 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-2 rounded-full font-medium transition-colors ${
                    activeCategory === category
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-foreground hover:bg-muted/80'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-[300px] gap-4">
              {filteredImages.map((image, index) => (
                <div
                  key={image.id}
                  className={`relative group cursor-pointer overflow-hidden rounded-lg ${
                    index === 0 || index === 4 ? 'md:col-span-2 md:row-span-2' : ''
                  }`}
                  onClick={() => setSelectedImage(image)}
                >
                  <img
                    src={image.image}
                    alt={image.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <h3 className="text-white font-bold text-lg">{image.title}</h3>
                    <p className="text-white/80 text-sm">{image.category}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-card rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors"
            >
              <X size={24} />
            </button>

            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="w-full h-auto max-h-[80vh] object-contain"
            />

            <div className="p-6 bg-card">
              <h2 className="text-2xl font-bold text-foreground mb-2">
                {selectedImage.title}
              </h2>
              <p className="text-muted-foreground">
                Category: <span className="font-medium">{selectedImage.category}</span>
              </p>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
