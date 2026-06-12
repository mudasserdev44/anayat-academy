// components/Courses.tsx
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

export default function Courses() {
  const courses = [
    { 
      title: 'Web Development (MERN)', 
      level: 'Intermediate', 
      price: 'Fee on Request',
      img: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=600&auto=format&fit=crop'
    },
    { 
      title: 'Python Programming', 
      level: 'Intermediate', 
      price: 'Fee on Request',
      img: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=600&auto=format&fit=crop'
    },
    { 
      title: 'Graphics Designing', 
      level: 'Beginner', 
      price: 'Fee on Request',
      img: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=600&auto=format&fit=crop'
    },
    { 
      title: 'Basic Computer Course', 
      level: 'Foundation', 
      price: 'Fee on Request',
      img: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?q=80&w=600&auto=format&fit=crop'
    },
  ];

  return (
    <section id="courses" className="py-24 bg-white border-b border-slate-100">
      <div className="container mx-auto px-6 lg:px-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
          <div>
            <span className="text-primary font-bold text-xs uppercase tracking-[0.2em] block mb-3">
              Professional Tracks
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Our Top Tech Programs
            </h2>
            <p className="text-slate-500 mt-2 text-sm sm:text-base font-medium">
              Upgrade your career with industry-driven courses led by expert mentors.
            </p>
          </div>
          <button className="group inline-flex items-center gap-1.5 text-primary font-bold text-sm tracking-wider uppercase hover:text-primary/80 transition-colors pt-2 md:pt-0">
            View All Courses 
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* 4-Column Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, i) => (
            <div 
              key={i} 
              className="overflow-hidden rounded-2xl border border-slate-200/60 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.01)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] hover:border-slate-300 transition-all duration-300 group flex flex-col justify-between"
            >
              {/* Image Container with Zoom Effect */}
              <div className="h-48 w-full bg-slate-100 relative overflow-hidden">
                <Image 
                  src={course.img} 
                  alt={course.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Micro Overlay Indicator */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 shadow-sm">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-700">
                    {course.level}
                  </span>
                </div>
              </div>

              {/* Card Bottom Body */}
              <div className="p-6 flex flex-col flex-grow justify-between">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 line-clamp-2 min-h-[3.5rem] group-hover:text-primary transition-colors duration-200">
                    {course.title}
                  </h3>
                </div>
                
                {/* Fee & Action Block */}
                <div className="mt-6 flex justify-between items-center border-t border-slate-100 pt-4">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Tuition</span>
                    <span className="text-sm font-black text-slate-900">{course.price}</span>
                  </div>
                  
                  <Link 
                    href={`/enroll?course=${encodeURIComponent(course.title)}`} 
                    className="bg-slate-900 text-white px-5 py-2.5 rounded-xl text-xs font-bold tracking-wider uppercase hover:bg-primary hover:shadow-lg hover:shadow-primary/20 transition-all duration-200 active:scale-95"
                  >
                    Enroll
                  </Link>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}