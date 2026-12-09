import { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Anayat Academy | Computer Courses & IT Training Center',
    template: '%s | Anayat Academy',
  },

  description:
    'Anayat Academy offers computer courses, web development, programming, MERN Stack, JavaScript and IT training. Learn professional skills from Syed Mudasser Anayat.',
  applicationName: "Anayat Academy",
  icons: {
    icon: "/icon.png",
  },

  keywords: [
    'Anayat Academy',
    'Computer Academy',
    'Computer Courses',
    'IT Training Center',
    'Web Development Course',
    'MERN Stack Course',
    'JavaScript Course',
    'Programming Academy',
    'Online Learning',
    'Syed Mudasser Anayat',
    'Best Computer Academy',
    'Best Academy Near Me',
    'Best O/A Levels Academy',
    'Best Academy near central park',
    'Best academy near palm city society',
    'Best academy in lahore'
  ],


  authors: [
    {
      name: 'Syed Mudasser Anayat',
    },
  ],


  creator: 'Syed Mudasser Anayat',


  openGraph: {

    title:
      'Anayat Academy | Computer Courses & IT Training',

    description:
      'Learn computer skills, programming and web development courses at Anayat Academy.',

    url:
      'https://anayat-academy.vercel.app',

    siteName:
      'Anayat Academy',

    locale:
      'en_US',

    type:
      'website',

  },


  twitter: {

    card: 'summary_large_image',

    title:
      'Anayat Academy | Computer Courses',

    description:
      'Professional IT and computer courses by Syed Mudasser Anayat',

  },


  robots: {

    index: true,

    follow: true,

    googleBot: {

      index: true,

      follow: true,

    },

  },


  verification: {

    google:
      'YOUR_GOOGLE_VERIFICATION_CODE'

  }

};



export default function RootLayout({
 children
}: {
 children: React.ReactNode
}) {


return (

<html lang="en">

<body
suppressHydrationWarning={true}
className="bg-white text-slate-900 overflow-x-hidden"
>

<Navbar />

<main>
{children}
</main>


</body>

</html>

);

}