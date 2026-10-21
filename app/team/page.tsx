import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Sparkles, Award, GraduationCap, Briefcase, Users } from 'lucide-react';

/* ── TEAM DATA TYPES ──────────────────────────────────────────────── */
export type TeamMember = {
  name: string;
  role: string;
  qualification: string;
  experience: string;
  bio: string;
  img: string;
  specialties: string[];
};

/* ── TEAM MEMBERS DATA ────────────────────────────────────────────── */
const teamMembers: TeamMember[] = [
  {
    name: 'Syed Mudasser Anayat',
    role: 'Founder / Lead Instructor',
    qualification: 'BSSE (VU)',
    experience: '13+ Years Industry & Research',
    bio: 'Founder of Anayat Academy with 13+ years of industry and educational leadership. Leverages a strong foundation in Mathematics, Physics, and Computer Science to demystify complex technical concepts and guide the next generation of tech innovators.',
    img: '/founder.png',
    specialties: ['Mathematics', 'Physics', 'Computer'],
  },
  {
    name: 'Mrs Mudasser',
    role: 'Co-Founder',
    qualification: 'MSCS PU',
    experience: '12+ Years',
    bio: 'Specializes in full-stack JavaScript ecosystem (MERN, Next.js). Loves teaching modern AI-assisted workflows in web dev.',
    img: '/an.jfif',
    specialties: ['Montessori Expert', 'Mathematics', 'English'],
  },
];

const stats = [
  { value: '15+', label: 'Expert Mentors' },
  { value: '10+ Yrs', label: 'Avg. Experience' },
  { value: '100%', label: 'Hands-on Guidance' },
  { value: '4.9/5', label: 'Instructor Rating' },
];

export default function TeamPage() {
  return (
    <main className="min-h-screen bg-[#FCFCFD]">

      {/* ── HERO BANNER ────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-slate-50 border-b border-slate-200/80 pt-28 pb-20">
        {/* Background Grid & Light Accents */}
        <div className="absolute inset-0 opacity-40 pointer-events-none">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:50px_50px]" />
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-violet-500/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-6 lg:px-16 relative z-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 shadow-sm px-4 py-1.5 rounded-full mb-6">
            <Users className="w-3.5 h-3.5 text-indigo-600" />
            <span className="text-indigo-950 font-semibold tracking-wide text-xs uppercase">
              Anayat Academy — Our Faculty
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.1] tracking-tight mb-5 max-w-3xl">
            Learn From Industry<br />
            <span className="text-indigo-600">Leaders & Practitioners.</span>
          </h1>
          <p className="text-slate-600 text-base sm:text-lg max-w-xl leading-relaxed mb-10">
            Our mentors are active industry experts, researchers, and engineers bringing real-world experience directly to your classroom.
          </p>

          {/* Stats Row */}
          <div className="flex flex-wrap gap-8 mt-4 pt-8 border-t border-slate-200">
            {stats.map((s, i) => (
              <div key={i}>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">{s.value}</p>
                <p className="text-xs font-medium text-slate-500 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM GRID SECTION ───────────────────────────────────────── */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="container mx-auto px-6 lg:px-16">

          {/* Section Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-violet-600 font-bold text-xs uppercase tracking-[0.2em] block mb-3">
                <Sparkles className="w-3.5 h-3.5" /> World-Class Mentors
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                Meet Your Instructors
              </h2>
              <p className="text-slate-500 mt-2 text-sm sm:text-base font-medium">
                Dedicated professionals committed to elevating your tech career step-by-step.
              </p>
            </div>
            <div className="flex items-center gap-1.5 bg-violet-50 border border-violet-200/60 text-violet-700 font-bold text-xs px-4 py-2 rounded-full">
              <Award className="w-3.5 h-3.5" />
              Verified Faculty
            </div>
          </div>

          {/* Team Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, i) => (
              <InstructorCard key={i} member={member} />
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
            Direct Mentorship
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4">
            Want 1-on-1 Guidance?
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-xl mx-auto mb-8">
            Book a counseling session with one of our lead instructors to choose the right learning path for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/#contact"
              className="px-8 py-4 bg-primary text-white font-bold text-sm tracking-wider rounded-lg shadow-lg shadow-primary/20 hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 transition-all duration-200 uppercase"
            >
              Talk to a Mentor
            </Link>
            <Link
              href="/courses"
              className="px-8 py-4 border-2 border-white/20 text-white font-bold text-sm tracking-wider rounded-lg hover:bg-white/10 transition-all duration-200 uppercase"
            >
              Explore Courses
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}

/* ── REUSABLE INSTRUCTOR CARD COMPONENT ───────────────────────────── */
function InstructorCard({ member }: { member: TeamMember }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/60 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.01)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] hover:border-violet-300 transition-all duration-300 group flex flex-col">
      
      {/* Photo Frame Container */}
      <div className="h-56 w-full bg-slate-100 relative overflow-hidden flex-shrink-0">
        <Image
          src={member.img}
          alt={member.name}
          fill
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

        {/* Experience Badge */}
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20 shadow-sm flex items-center gap-1">
          <Briefcase className="w-3 h-3 text-violet-600" />
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-800">
            {member.experience}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Name & Role */}
        <h3 className="text-lg font-extrabold text-slate-900 leading-snug group-hover:text-primary transition-colors duration-200">
          {member.name}
        </h3>
        <p className="text-xs font-bold text-violet-600 mt-0.5 mb-3">
          {member.role}
        </p>

        {/* Qualification Tag */}
        <div className="flex items-start gap-1.5 text-slate-600 text-xs mb-3 font-medium bg-slate-50 p-2 rounded-lg border border-slate-100">
          <GraduationCap className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
          <span className="leading-snug">{member.qualification}</span>
        </div>

        {/* Bio */}
        <p className="text-xs text-slate-500 leading-relaxed flex-grow">
          {member.bio}
        </p>

        {/* Skills/Specialties Tags */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
          {member.specialties.map((tag, idx) => (
            <span
              key={idx}
              className="text-[10px] font-semibold bg-violet-50 text-violet-700 px-2 py-0.5 rounded-md"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

    </div>
  );
}