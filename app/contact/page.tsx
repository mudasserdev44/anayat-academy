import Contact from '@/components/Contact'; 

export const metadata = {
  title: 'Contact Us | Anayat Academy',
  description: 'Reach out to Anayat Academy for admissions and inquiries.',
};

export default function ContactPage() {
  return (
    <main className="pt-20"> {/* pt-20 added to prevent navbar from covering content */}
      <Contact />
    </main>
  );
}