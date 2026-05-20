import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { FacultyCard } from '@/components/Cards';
import { faculty } from '@/lib/data';

export const metadata = {
  title: 'Faculty - Shri Ji Baba Saraswati V.P. Mahavidhyalaya',
  description: 'Meet our expert faculty members with advanced qualifications and industry experience.',
};

export default function FacultyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        {/* Page Header */}
        <section className="bg-gradient-to-br from-primary/10 to-secondary/10 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
              Our Faculty
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Experienced educators dedicated to student success and academic excellence.
            </p>
          </div>
        </section>

        {/* Faculty Grid */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {faculty.map((member) => (
                <FacultyCard
                  key={member.id}
                  name={member.name}
                  position={member.position}
                  qualification={member.qualification}
                  image={member.image}
                />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Learn From the Best
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Our faculty brings a wealth of academic and practical experience to inspire and guide your educational journey.
            </p>
            <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors">
              Request Faculty Profile
            </button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
