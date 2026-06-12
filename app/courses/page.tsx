import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Sparkles, Code2, Brain, BarChart3, Palette, Monitor, Globe, Bot } from 'lucide-react';

const allCourses = [
  // AI-Powered Courses
  {
    title: 'Web Development with AI',
    level: 'Intermediate',
    price: 'Fee on Request',
    tag: 'AI-Powered',
    tagColor: 'bg-violet-100 text-violet-700',
    icon: <Globe className="w-4 h-4" />,
    description: 'Build modern full-stack web apps using AI-assisted coding tools, ChatGPT integrations, and the MERN stack.',
    img: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?q=80&w=600&auto=format&fit=crop',
  },
  {
    title: 'AI & Machine Learning',
    level: 'Advanced',
    price: 'Fee on Request',
    tag: 'AI-Powered',
    tagColor: 'bg-violet-100 text-violet-700',
    icon: <Brain className="w-4 h-4" />,
    description: 'Dive into ML models, neural networks, and real-world AI applications using Python, TensorFlow & scikit-learn.',
    img: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=600&auto=format&fit=crop',
  },
  {
    title: 'Prompt Engineering & ChatGPT',
    level: 'Beginner',
    price: 'Fee on Request',
    tag: 'AI-Powered',
    tagColor: 'bg-violet-100 text-violet-700',
    icon: <Bot className="w-4 h-4" />,
    description: 'Master the art of prompting LLMs, build GPT-powered workflows, and automate tasks with AI APIs.',
    img: 'https://images.unsplash.com/photo-1684369176170-463e84248b70?q=80&w=600&auto=format&fit=crop',
  },
  {
    title: 'Data Science with AI',
    level: 'Intermediate',
    price: 'Fee on Request',
    tag: 'AI-Powered',
    tagColor: 'bg-violet-100 text-violet-700',
    icon: <BarChart3 className="w-4 h-4" />,
    description: 'Transform raw data into insights using Pandas, NumPy, and AI-driven analytics and visualization tools.',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop',
  },

  // Core Tech Courses
  {
    title: 'Web Development (MERN)',
    level: 'Intermediate',
    price: 'Fee on Request',
    tag: 'In Demand',
    tagColor: 'bg-blue-100 text-blue-700',
    icon: <Code2 className="w-4 h-4" />,
    description: 'Build scalable web applications using MongoDB, Express.js, React, and Node.js from scratch to deployment.',
    img: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=600&auto=format&fit=crop',
  },
  {
    title: 'Python Programming',
    level: 'Intermediate',
    price: 'Fee on Request',
    tag: 'Popular',
    tagColor: 'bg-emerald-100 text-emerald-700',
    icon: <Code2 className="w-4 h-4" />,
    description: 'Learn Python fundamentals, OOP, file handling, automation scripts, and build real-world projects.',
    img: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=600&auto=format&fit=crop',
  },
  {
    title: 'Graphics Designing',
    level: 'Beginner',
    price: 'Fee on Request',
    tag: 'Creative',
    tagColor: 'bg-orange-100 text-orange-700',
    icon: <Palette className="w-4 h-4" />,
    description: 'Master Adobe Photoshop, Illustrator, and Canva to craft logos, social media creatives, and brand identities.',
    img: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=600&auto=format&fit=crop',
  },
  {
    title: 'Basic Computer Course',
    level: 'Foundation',
    price: 'Fee on Request',
    tag: 'Starter',
    tagColor: 'bg-slate-100 text-slate-600',
    icon: <Monitor className="w-4 h-4" />,
    description: 'Get started with MS Office, internet skills, typing, and essential computer literacy for the modern workplace.',
    img: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?q=80&w=600&auto=format&fit=crop',
  },
];

const stats = [
  { value: '8+', label: 'Expert-Led Courses' },
  { value: '500+', label: 'Students Enrolled' },
  { value: '4', label: 'AI-Powered Tracks' },
  { value: '100%', label: 'Practical Learning' },
];

export default function CoursesPage() {
  const aiCourses = allCourses.filter((c) => c.tag === 'AI-Powered');
  const coreCourses = allCourses.filter((c) => c.tag !== 'AI-Powered');

  return (
    <main className="min-h-screen bg-[#FCFCFD]">

      {/* ── HERO BANNER ────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-slate-900 pt-28 pb-20">
        {/* Background Grid */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#334155_1px,transparent_1px),linear-gradient(to_bottom,#334155_1px,transparent_1px)] bg-[size:50px_50px]" />
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-violet-500/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-6 lg:px-16 relative z-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 backdrop-blur-sm px-4 py-1.5 rounded-full mb-6">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span className="text-white/80 font-semibold tracking-wide text-xs uppercase">
              Anayat Academy — All Programs
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight mb-5 max-w-3xl">
            Master Tech Skills.<br />
            <span className="text-primary">Build with AI.</span>
          </h1>
          <p className="text-slate-400 text-base sm:text-lg max-w-xl leading-relaxed mb-10">
            From foundational computer literacy to cutting-edge AI development — every course is crafted for real-world career outcomes.
          </p>

          {/* Stats Row */}
          <div className="flex flex-wrap gap-8 mt-4 pt-8 border-t border-white/10">
            {stats.map((s, i) => (
              <div key={i}>
                <p className="text-2xl sm:text-3xl font-extrabold text-white">{s.value}</p>
                <p className="text-xs font-medium text-slate-400 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── AI COURSES SECTION ─────────────────────────────────────── */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="container mx-auto px-6 lg:px-16">

          {/* Section Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-violet-600 font-bold text-xs uppercase tracking-[0.2em] block mb-3">
                <Sparkles className="w-3.5 h-3.5" /> AI-Powered Tracks
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                The Future Is AI
              </h2>
              <p className="text-slate-500 mt-2 text-sm sm:text-base font-medium">
                Industry-aligned AI courses built for the next generation of tech professionals.
              </p>
            </div>
            <div className="flex items-center gap-1.5 bg-violet-50 border border-violet-200/60 text-violet-700 font-bold text-xs px-4 py-2 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              New in 2025
            </div>
          </div>

          {/* AI Courses Grid — 2-col on md, 4-col on xl */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {aiCourses.map((course, i) => (
              <CourseCard key={i} course={course} accent="violet" />
            ))}
          </div>
        </div>
      </section>

      {/* ── CORE COURSES SECTION ───────────────────────────────────── */}
      <section className="py-20 bg-[#FCFCFD]">
        <div className="container mx-auto px-6 lg:px-16">

          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <div>
              <span className="text-primary font-bold text-xs uppercase tracking-[0.2em] block mb-3">
                Professional Tracks
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                Core Tech Programs
              </h2>
              <p className="text-slate-500 mt-2 text-sm sm:text-base font-medium">
                Upgrade your career with industry-driven courses led by expert mentors.
              </p>
            </div>
            <button className="group inline-flex items-center gap-1.5 text-primary font-bold text-sm tracking-wider uppercase hover:text-primary/80 transition-colors">
              View All Courses
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Core Courses Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreCourses.map((course, i) => (
              <CourseCard key={i} course={course} accent="blue" />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ─────────────────────────────────────────────── */}
      <section className="py-20 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#334155_1px,transparent_1px),linear-gradient(to_bottom,#334155_1px,transparent_1px)] bg-[size:40px_40px]" />
        </div>
        <div className="container mx-auto px-6 lg:px-16 relative z-10 text-center">
          <span className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 text-primary font-bold text-xs uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/70 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            Admissions Open
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-xl mx-auto mb-8">
            Join hundreds of students at Anayat Academy and gain the skills employers actually want.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/enroll"
              className="px-8 py-4 bg-primary text-white font-bold text-sm tracking-wider rounded-lg shadow-lg shadow-primary/20 hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 transition-all duration-200 uppercase"
            >
              Enroll Now
            </Link>
            <Link
              href="/#contact"
              className="px-8 py-4 border-2 border-white/20 text-white font-bold text-sm tracking-wider rounded-lg hover:bg-white/10 transition-all duration-200 uppercase"
            >
              Talk to a Mentor
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}


/* ── REUSABLE COURSE CARD ─────────────────────────────────────────── */
type Course = {
  title: string;
  level: string;
  price: string;
  tag: string;
  tagColor: string;
  icon: React.ReactNode;
  description: string;
  img: string;
};

function CourseCard({ course, accent }: { course: Course; accent: 'violet' | 'blue' }) {
  const hoverRing = accent === 'violet' ? 'hover:border-violet-300' : 'hover:border-blue-300';

  return (
    <div
      className={`overflow-hidden rounded-2xl border border-slate-200/60 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.01)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.07)] ${hoverRing} transition-all duration-300 group flex flex-col`}
    >
      {/* Image */}
      <div className="h-44 w-full bg-slate-100 relative overflow-hidden flex-shrink-0">
        <Image
          src={course.img}
          alt={course.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Level Badge */}
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20 shadow-sm">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-700">
            {course.level}
          </span>
        </div>
        {/* Tag Badge */}
        <div className={`absolute top-3 right-3 ${course.tagColor} px-2.5 py-1 rounded-full`}>
          <span className="text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
            {course.tag === 'AI-Powered' && <Sparkles className="w-2.5 h-2.5" />}
            {course.tag}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-base font-extrabold text-slate-900 leading-snug group-hover:text-primary transition-colors duration-200 mb-2">
          {course.title}
        </h3>
        <p className="text-xs text-slate-500 leading-relaxed flex-grow">
          {course.description}
        </p>

        {/* Footer */}
        <div className="mt-5 flex justify-between items-center border-t border-slate-100 pt-4">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Tuition</span>
            <span className="text-sm font-black text-slate-900">{course.price}</span>
          </div>
          <Link
            href={`/enroll?course=${encodeURIComponent(course.title)}`}
            className="bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold tracking-wider uppercase hover:bg-primary hover:shadow-lg hover:shadow-primary/20 transition-all duration-200 active:scale-95"
          >
            Enroll
          </Link>
        </div>
      </div>
    </div>
  );
}