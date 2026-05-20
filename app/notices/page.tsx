import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { NoticeCard } from '@/components/Cards';
import { notices } from '@/lib/data';

export const metadata = {
  title: 'Notices - Shri Ji Baba Saraswati V.P. Mahavidhyalaya',
  description: 'Stay updated with the latest news, announcements, and notices from our institution.',
};

export default function NoticesPage() {
  const allNotices = [
    ...notices,
    {
      id: 5,
      title: 'Hostel Accommodation Open for Registration',
      date: '2026-05-02',
      category: 'Hostel',
      excerpt: 'Limited seats available in college hostel. Registration portal closes on May 20.',
      href: '#',
    },
    {
      id: 6,
      title: 'Scholarship Applications Extended',
      date: '2026-04-28',
      category: 'Scholarships',
      excerpt: 'Merit scholarship applications deadline extended to June 15. Apply now!',
      href: '#',
    },
    {
      id: 7,
      title: 'Annual Sports Meet 2026',
      date: '2026-04-25',
      category: 'Sports',
      excerpt: 'Inter-college sports meet scheduled from June 1-5. Register your team today.',
      href: '#',
    },
    {
      id: 8,
      title: 'Library Renovation Complete',
      date: '2026-04-20',
      category: 'Facilities',
      excerpt: 'Our newly renovated library with 50,000+ books is now open for all students.',
      href: '#',
    },
  ];

  const categories = Array.from(new Set(allNotices.map((n) => n.category)));

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        {/* Page Header */}
        <section className="bg-gradient-to-br from-primary/10 to-secondary/10 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
              Notices & Announcements
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Stay updated with the latest news and announcements from Mahavidhyalaya.
            </p>
          </div>
        </section>

        {/* Notices Section */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2">
                <div className="space-y-6">
                  {allNotices.map((notice) => (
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
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Categories */}
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="text-lg font-bold text-foreground mb-4">
                    Categories
                  </h3>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <a
                        key={category}
                        href="#"
                        className="block px-4 py-2 text-muted-foreground hover:bg-muted rounded-lg transition-colors"
                      >
                        {category}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Subscribe */}
                <div className="bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 rounded-lg p-6">
                  <h3 className="text-lg font-bold text-foreground mb-4">
                    Stay Updated
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Subscribe to get latest notices directly to your email.
                  </p>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary mb-2"
                  />
                  <button className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg font-semibold text-sm hover:bg-primary/90 transition-colors">
                    Subscribe
                  </button>
                </div>

                {/* Important Links */}
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="text-lg font-bold text-foreground mb-4">
                    Important Links
                  </h3>
                  <ul className="space-y-2 text-sm">
                    <li>
                      <a
                        href="#"
                        className="text-primary hover:underline"
                      >
                        Admission Guidelines
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-primary hover:underline"
                      >
                        Exam Schedule
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-primary hover:underline"
                      >
                        Result Portal
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-primary hover:underline"
                      >
                        Fee Structure
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
