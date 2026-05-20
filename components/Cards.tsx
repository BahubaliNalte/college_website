'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

// Course Card
export function CourseCard({
  title,
  description,
  duration,
  icon,
}: {
  title: string;
  description: string;
  duration: string;
  icon: React.ReactNode;
}) {
  return (
    <motion.div
      whileHover={{ translateY: -8 }}
      className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow"
    >
      <div className="mb-4 text-primary">{icon}</div>
      <h3 className="text-xl font-bold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground mb-4">{description}</p>
      <p className="text-sm font-medium text-primary">{duration}</p>
    </motion.div>
  );
}

// Faculty Card
export function FacultyCard({
  name,
  position,
  qualification,
  image,
}: {
  name: string;
  position: string;
  qualification: string;
  image: string;
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
    >
      <div className="aspect-square bg-muted overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-6">
        <h3 className="text-lg font-bold text-foreground">{name}</h3>
        <p className="text-sm font-medium text-primary mb-2">{position}</p>
        <p className="text-sm text-muted-foreground">{qualification}</p>
      </div>
    </motion.div>
  );
}

// Feature Card
export function FeatureCard({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex gap-4 p-4"
    >
      <div className="flex-shrink-0 text-primary text-2xl">{icon}</div>
      <div>
        <h3 className="font-bold text-foreground mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </motion.div>
  );
}

// Testimonial Card
export function TestimonialCard({
  name,
  role,
  content,
  rating,
  image,
}: {
  name: string;
  role: string;
  content: string;
  rating: number;
  image: string;
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow"
    >
      <div className="flex gap-1 mb-4">
        {[...Array(rating)].map((_, i) => (
          <Star
            key={i}
            size={18}
            className="fill-primary text-primary"
          />
        ))}
      </div>
      <p className="text-foreground mb-6 italic">&quot;{content}&quot;</p>
      <div className="flex items-center gap-4">
        <img
          src={image}
          alt={name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <p className="font-bold text-foreground">{name}</p>
          <p className="text-sm text-muted-foreground">{role}</p>
        </div>
      </div>
    </motion.div>
  );
}

// Notice Card
export function NoticeCard({
  title,
  date,
  category,
  excerpt,
  href,
}: {
  title: string;
  date: string;
  category: string;
  excerpt: string;
  href: string;
}) {
  return (
    <motion.div
      whileHover={{ translateX: 4 }}
      className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow"
    >
      <div className="flex items-start justify-between mb-4">
        <span className="text-xs font-bold uppercase text-primary bg-primary/10 px-3 py-1 rounded-full">
          {category}
        </span>
        <span className="text-xs text-muted-foreground">{date}</span>
      </div>
      <h3 className="text-lg font-bold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground mb-4">{excerpt}</p>
      <a
        href={href}
        className="text-primary font-medium text-sm hover:underline"
      >
        Read More →
      </a>
    </motion.div>
  );
}
