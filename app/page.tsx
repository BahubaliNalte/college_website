'use client'
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  CourseCard,
  FeatureCard,
  TestimonialCard,
  NoticeCard,
} from '@/components/Cards';
import {
  courses,
  features,
  testimonials,
  notices,
  statistics,
} from '@/lib/data';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { ArrowRight, BookOpen, Users, Award } from 'lucide-react';

export default function Home() {
  const sliderItems = [
    {
      title: 'Admissions 2026 Now Open',
      subtitle: 'Apply today for a range of undergraduate and postgraduate programs with expert guidance.',
      cta: 'Apply Now',
      href: '/admissions',
      image: '/campus.jpg',
    },
    {
      title: 'Experienced Faculty & Labs',
      subtitle: 'Learn from dedicated educators in modern classrooms and fully-equipped labs.',
      cta: 'Meet Faculty',
      href: '/faculty',
      image: '/campus.jpg',
    },
    {
      title: 'Vibrant Campus Life',
      subtitle: 'Join cultural events, sports and student clubs that make campus life memorable.',
      cta: 'Explore Gallery',
      href: '/gallery',
      image: '/campus.jpg',
    },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="grow">

        <section className="bg-primary/10 py-8 sm:py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 rounded-4xl bg-white/90 p-4 sm:p-6 shadow-sm md:grid-cols-[0.95fr_1.05fr]">
              <div className="flex flex-col gap-4 rounded-4xl border border-primary/10 bg-slate-50 p-4 sm:p-6 shadow-sm md:items-start md:justify-center">
                
                  <img
                    src="/full logo.png"
                    alt="Shri Ji Baba Saraswati V.P. Mahavidhyalaya logo"
                    className="h-full w-full object-contain"
                  />
                
                
              </div>

              <div className="flex h-full flex-col justify-center rounded-[1.75rem] bg-primary text-white p-6 shadow-lg border border-primary/20">
                <p className="text-xs uppercase tracking-[0.35em] text-primary-100">Hurry up!</p>
                <h3 className="mt-3 text-2xl font-bold">Limited seats available</h3>
                <p className="mt-2 text-sm text-white/80">
                  Reserve your seat now for the upcoming academic session.
                </p>
                <a
                  href="/admissions"
                  className="mt-5 inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary shadow-lg shadow-primary/20 hover:bg-slate-100 transition"
                >
                  Apply Now
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="py-10 sm:py-14 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-primary">Featured Highlights</p>
                <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">See what’s happening on campus</h2>
              </div>
            </div>

            <div className="relative">
              <Carousel opts={{ loop: true, align: 'start', containScroll: 'trimSnaps' }} className="relative">
                <CarouselContent className="flex">
                  {sliderItems.map((slide) => (
                    <CarouselItem key={slide.title}>
                      <div className="grid gap-6 rounded-4xl border border-border bg-white p-6 shadow-lg sm:grid-cols-[0.95fr_1.05fr] lg:p-8">
                        <div className="space-y-5">
                          <p className="text-sm uppercase tracking-[0.3em] text-primary">Campus Spotlight</p>
                          <h3 className="text-2xl font-bold text-foreground sm:text-3xl">{slide.title}</h3>
                          <p className="text-sm leading-7 text-muted-foreground sm:text-base">
                            {slide.subtitle}
                          </p>
                          <a
                            href={slide.href}
                            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary/95 transition"
                          >
                            {slide.cta}
                          </a>
                        </div>
                        <div className="hidden md:block">
                          <img
                            src={slide.image}
                            alt={slide.title}
                            className="h-72 w-full rounded-[1.75rem] object-cover"
                          />
                        </div>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="hidden md:flex" />
                <CarouselNext className="hidden md:flex" />
              </Carousel>
            </div>
          </div>
        </section>

        {/* Hero Section */}
        <section id="home" className="relative overflow-hidden bg-slate-50">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.14),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(234,179,8,0.14),transparent_28%)]" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-center">
              <div className="space-y-8">
                <div className="space-y-5">
                  <p className="text-sm uppercase tracking-[0.3em] text-primary">Mathura’s trusted centre for higher education</p>
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                    Where modern learning meets tradition and every student thrives.
                  </h1>
                  <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
                    Discover a campus built for growth, strong mentorship, and future-ready programs designed to launch your career with confidence.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="/admissions"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary/95 transition"
                  >
                    Apply Now <ArrowRight size={18} />
                  </a>
                  <a
                    href="#courses"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-primary bg-white px-8 py-3 text-sm font-semibold text-primary hover:bg-primary/5 transition"
                  >
                    Explore Courses
                  </a>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {statistics.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-3xl border border-primary/10 bg-white/80 p-5 text-center shadow-sm"
                    >
                      <p className="text-3xl font-bold text-primary">{stat.value}</p>
                      <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-6">
                <div className="relative overflow-hidden rounded-4xl border border-border bg-white shadow-[0_30px_80px_-40px_rgba(15,23,42,0.35)]">
                  <img
                    src="/campus.jpg"
                    alt="Shri Ji Baba Campus"
                    className="h-120 w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-slate-950/90 to-transparent p-6">
                    <p className="text-sm text-slate-100">
                      A vibrant campus experience with modern facilities and nurturing faculty.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-3xl border border-primary/10 bg-white p-6 shadow-sm">
                    <p className="text-sm uppercase tracking-[0.25em] text-primary">Admissions</p>
                    <p className="mt-3 text-sm text-muted-foreground">
                      Join our next intake and get guidance from our admission team at every step.
                    </p>
                  </div>
                  <div className="rounded-3xl border border-primary/10 bg-white p-6 shadow-sm">
                    <p className="text-sm uppercase tracking-[0.25em] text-primary">Campus Life</p>
                    <p className="mt-3 text-sm text-muted-foreground">
                      Explore active clubs, sports, and events that enrich student life beyond class.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <p className="text-primary font-semibold mb-2">Who We Are</p>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                About Our Institution
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Founded with a vision to provide quality education, Mahavidhyalaya has been a beacon of learning and development for generations.
              </p>
            </div>

            <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] items-center">
              <div>
                <img
                  src="https://images.unsplash.com/photo-1427504494785-cdbed4cb8366?w=900&h=600&fit=crop"
                  alt="College Library"
                  className="w-full rounded-4xl shadow-xl"
                />
              </div>

              <div className="space-y-6">
                <h3 className="text-3xl font-bold text-foreground">Our Mission & Vision</h3>
                <p className="text-base leading-8 text-muted-foreground">
                  We are committed to fostering intellectual curiosity, promoting critical thinking, and developing well-rounded individuals capable of making meaningful contributions to society.
                </p>

                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="shrink-0 w-12 h-12 rounded-2xl bg-primary/10 grid place-items-center text-primary">
                      <Award className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Excellence</h4>
                      <p className="text-sm text-muted-foreground">
                        Committed to the highest academic standards and student success.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="shrink-0 w-12 h-12 rounded-2xl bg-primary/10 grid place-items-center text-primary">
                      <Users className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Community</h4>
                      <p className="text-sm text-muted-foreground">
                        Building a supportive, inclusive environment for every student.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="shrink-0 w-12 h-12 rounded-2xl bg-primary/10 grid place-items-center text-primary">
                      <BookOpen className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Innovation</h4>
                      <p className="text-sm text-muted-foreground">
                        Embracing modern teaching methods and hands-on research opportunities.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <p className="text-primary font-semibold mb-2">Our Strengths</p>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Why Choose Mahavidhyalaya?</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {features.map((feature) => (
                <FeatureCard
                  key={feature.title}
                  title={feature.title}
                  description={feature.description}
                  icon={feature.icon}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Courses Section */}
        <section id="courses" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <p className="text-primary font-semibold mb-2">Academic Programs</p>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Our Courses</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Choose from a wide range of undergraduate and postgraduate programs designed for your career advancement.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {courses.map((course) => (
                <CourseCard
                  key={course.id}
                  title={course.title}
                  description={course.description}
                  duration={course.duration}
                  icon={course.icon}
                />
              ))}
            </div>

            <div className="text-center mt-12">
              <button className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/95 transition">
                View All Programs
              </button>
            </div>
          </div>
        </section>

        {/* Notice Board */}
        <section className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <p className="text-primary font-semibold mb-2">Latest Updates</p>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Notice Board</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {notices.slice(0, 4).map((notice) => (
                <NoticeCard
                  key={notice.id}
                  title={notice.title}
                  date={notice.date}
                  category={notice.category}
                  excerpt={notice.excerpt}
                  href={notice.href}
                />
              ))}
            </div>

            <div className="text-center mt-12">
              <button className="inline-flex items-center justify-center gap-2 rounded-full border border-primary bg-white px-8 py-3 text-sm font-semibold text-primary hover:bg-primary/5 transition">
                View All Notices
              </button>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <p className="text-primary font-semibold mb-2">What People Say</p>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Student Testimonials</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {testimonials.map((testimonial) => (
                <TestimonialCard
                  key={testimonial.id}
                  name={testimonial.name}
                  role={testimonial.role}
                  content={testimonial.content}
                  rating={testimonial.rating}
                  image={testimonial.image}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">By The Numbers</h2>
              <p className="text-lg opacity-90">Our impact and contribution to education</p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {statistics.map((stat) => (
                <div key={stat.label} className="rounded-3xl bg-white/10 p-8 text-center shadow-sm backdrop-blur">
                  <p className="text-5xl font-bold mb-2">{stat.value}</p>
                  <p className="font-semibold mb-2">{stat.label}</p>
                  <p className="text-sm opacity-80">{stat.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section id="contact" className="py-20 bg-slate-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Ready to Join Us?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Take the first step towards your bright future. Apply now and become part of our vibrant academic community.
            </p>
            <a
              href="/admissions"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-10 py-4 text-lg font-bold text-primary-foreground hover:bg-primary/95 transition"
            >
              Apply Now <ArrowRight size={24} />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
