import { Metadata } from 'next';
import EnrollForm from '@/components/EnrollForm';

export const metadata: Metadata = {
  title: 'Enroll | Anayat Academy',
  description: 'Submit your enrollment details for admissions and counseling at Anayat Academy.',
};

export default function EnrollPage({
  searchParams,
}: {
  searchParams?: Record<string, string | string[] | undefined>;
}) {
  const preselected =
    (typeof searchParams?.course === 'string' && searchParams?.course) || undefined;

  return (
    <main className="pt-20">
      <section className="container mx-auto px-6 py-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-black text-primary mb-2">Enrollment</h1>
          <p className="text-slate-600 mb-8">
            Fill in your details to apply for admission. Our team will contact you shortly.
          </p>

          <EnrollForm preselected={preselected} />
        </div>
      </section>
    </main>
  );
}
