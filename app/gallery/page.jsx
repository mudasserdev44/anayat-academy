import CertificatesGallery from '@/components/CertificatesGallery';
import { CERTIFICATES, driveImg } from '@/data/certificates';

// TODO: apni asli website ka domain yahan likhein
const SITE_URL = 'https://anayat-academy.vercel.app/';

const latestYear = Math.max(...Object.keys(CERTIFICATES).map(Number));

export const metadata = {
  title: `Anayat Academy Certificates ${latestYear} | Lahore`,
  description: `Anayat Academy Lahore ke students ke certificates ${latestYear}. Matric, Inter, Graduation academic coaching aur MERN Stack, Python, Graphic Design courses ke certificates dekhein.`,
  keywords: [
    `Anayat Academy certificates ${latestYear}`,
    'Anayat Academy Lahore',
    'Anayat Academy certificates',
    'Anayat Academy students',
  ],
  alternates: { canonical: `${SITE_URL}/certificates` },
  openGraph: {
    title: `Anayat Academy Certificates ${latestYear}`,
    description: 'Lahore campus ke students ke certificates, saal ba saal.',
    url: `${SITE_URL}/certificates`,
    siteName: 'Anayat Academy',
    type: 'website',
  },
};

export default function CertificatesPage() {
  // Google ko structured data: ye page certificates ki image gallery hai
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    name: `Anayat Academy Certificates ${latestYear}`,
    url: `${SITE_URL}/certificates`,
    publisher: { '@type': 'EducationalOrganization', name: 'Anayat Academy', address: { '@type': 'PostalAddress', addressLocality: 'Lahore', addressCountry: 'PK' } },
    image: Object.entries(CERTIFICATES).flatMap(([year, list]) =>
      list.map((c) => ({
        '@type': 'ImageObject',
        contentUrl: driveImg(c.drive, 1000),
        name: `Anayat Academy certificate ${year} - ${c.title}`,
        description: c.course,
      }))
    ),
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CertificatesGallery />
    </main>
  );
}