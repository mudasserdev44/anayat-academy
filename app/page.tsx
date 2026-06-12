import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import Features from '@/components/Features';
import Courses from '@/components/Courses';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      {/* 
        This is where the magic happens. 
        Each section is modular for better SEO crawling 
      */}
      <Hero />
      <Stats />
      <Features />
      <Courses />
      
      {/* Final CTA Section */}
      <section className="bg-secondary py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-8">Build Skills For Your Career</h2>
          <button className="bg-white text-secondary px-10 py-4 rounded-full text-lg font-bold hover:bg-secondary hover:text-white shadow-2xl transition-all transform hover:scale-110">
            Explore Courses
          </button>
        </div>
      </section>

      <Footer />
    </>
  );
}
