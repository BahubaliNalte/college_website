'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Bell, Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '#about' },
    { name: 'Courses', href: '#courses' },
    { name: 'Faculty', href: '/faculty' },
    { name: 'Admissions', href: '/admissions' },
    { name: 'Notices', href: '/notices' },
    { name: 'Contact', href: '/contact' },
  ];

  const newsItems = [
    {
      title: 'D.EL.ED IInd OR IVth SEM NEW DATE SHEET MAY-2026',
      badge: 'Notice',
      image: '/campus.jpg',
    },
    {
      title: 'D.EL.Ed batch 2018, 2019 exam notice',
      badge: 'New',
      image: '/campus.jpg',
    },
    {
      title: 'D-PHARMA DATE SHEET 1ST & 2ND YEAR',
      badge: 'Update',
      image: '/campus.jpg',
    },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-slate-950/95 border-b border-slate-800/40 shadow-sm backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="inline-flex items-center gap-3 rounded-full border border-primary/20 bg-slate-900/95 px-3 py-2 text-sm text-white shadow-sm backdrop-blur transition-all hover:shadow-md sm:px-4 sm:py-2.5">
            <img
              src="/logo.jpg"
              alt="Shri Ji Baba Saraswati V.P. Mahavidhyalaya"
              className="w-10 h-10 rounded-full object-cover sm:w-12 sm:h-12"
            />
            <span className="max-w-48 truncate text-xs font-semibold text-white sm:max-w-[18rem] sm:text-sm">
              Shri Ji Baba Saraswati V.P. Mahavidhyalaya
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-100 hover:text-cyan-300 transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <button className="px-4 py-2 bg-cyan-500 text-slate-950 rounded-lg text-sm font-medium hover:bg-cyan-400 transition-colors">
              Apply Now
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-slate-100"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Latest News */}
<div className="w-full border-t border-slate-800/60 py-3">
  <div className="max-w-7xl mx-auto flex items-center gap-4 px-4 sm:px-6 lg:px-8">
    <div className="inline-flex items-center gap-2 rounded-full bg-red-500 px-3 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-white">
      <Bell className="h-3.5 w-3.5" />
      Latest News
    </div>

    <div className="flex-1 overflow-hidden">
      <div className="inline-flex animate-marquee gap-4 whitespace-nowrap">
        {newsItems.concat(newsItems).map((item, index) => (
          <div
            key={`${item.title}-${index}`}
            className="inline-flex min-w-[16rem] max-w-sm items-center gap-3 rounded-3xl border border-slate-700 p-3 shadow-sm"
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-12 w-12 rounded-2xl object-cover"
            />

            <div className="min-w-0">
              <div className="mb-1 flex items-center gap-2 text-[0.63rem] uppercase tracking-[0.24em] text-slate-400">
                <span className="rounded-full bg-cyan-500 px-2 py-0.5 text-[0.6rem] font-semibold text-slate-950">
                  {item.badge}
                </span>

                <span className="hidden sm:inline">Campus Alert</span>
              </div>

              <p className="truncate text-[0.82rem] font-medium text-slate-100 sm:text-sm">
                {item.title}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
</div>

      {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden border-t border-border pb-4"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block px-4 py-2 text-sm font-medium text-foreground hover:bg-muted rounded-lg"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <button className="w-full mx-4 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors mt-2">
              Apply Now
            </button>
          </motion.div>
        )}
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(100%);
          }
          100% {
            transform: translateX(-100%);
          }
        }

        .animate-marquee {
          animation: marquee 18s linear infinite;
        }
      `}</style>
    </nav>
  );
}
