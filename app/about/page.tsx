import Link from 'next/link';
import Image from 'next/image';
import { Layers, Cpu, ShieldCheck, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'About Us | Anayat Academy - Empowering Tech Leaders',
  description:
    'Founded by Syed Mudasser Anayat, Anayat Academy bridges the gap between academic theory and industry mastery. Explore our mission to redefine modern technical education.',
  keywords: ['Anayat Academy', 'Syed Mudasser Anayat', 'Tech Education Pakistan', 'Software Engineering Mentorship', 'Frontend Development Course'],
  openGraph: {
    title: 'Anayat Academy | Founded by Syed Mudasser Anayat',
    description: 'Practical, industry-aligned tech education designed for the next generation of developers.',
    type: 'website',
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#FCFCFD] selection:bg-primary/10">
      
      {/* 1. HERO SECTION: MINIMALIST & ELITE */}
      <section className="relative pt-36 pb-24 overflow-hidden">
        {/* Engineering Background Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:45px_45px] opacity-40 pointer-events-none -z-10"></div>
        <div className="absolute -top-40 right-0 w-[500px] h-[500px] bg-blue-50/50 rounded-full blur-3xl -z-10"></div>

        <div className="container mx-auto px-6 lg:px-16 relative z-10">
          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-primary/5 border border-primary/10 text-primary text-xs font-bold tracking-[0.15em] uppercase mb-6">
              Our Journey & Vision
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-slate-900 tracking-tight leading-[1.05]">
              Architecting the <span className="text-primary relative inline-block">Future<span className="absolute bottom-2 left-0 w-full h-2 bg-primary/10 -z-10 rounded"></span></span> of Digital Learning.
            </h1>
            <p className="mt-8 text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl border-l-2 border-slate-200 pl-6">
              Anayat Academy is more than an educational institute; it is a transformative launchpad. We bridge the critical gap between academic foundations and professional engineering mastery through elite, hands-on mentorship.
            </p>
          </div>
        </div>
      </section>

      {/* 2. FOUNDER SPOTLIGHT: PROFESSIONAL & IMPACTFUL */}
      <section className="container mx-auto px-6 lg:px-16 py-16 border-t border-slate-100">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Crisp Image Frame */}
          <div className="lg:col-span-5 group relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-primary/30 rounded-tl-2xl pointer-events-none"></div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-slate-200 rounded-br-2xl pointer-events-none"></div>
            
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.08)] border-4 border-white bg-slate-100 transition-all duration-500 group-hover:scale-[1.01] group-hover:shadow-[0_25px_60px_rgba(0,0,0,0.12)]">
              <Image 
                src="/founder.png" 
                alt="Syed Mudasser Anayat - Founder of Anayat Academy"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                priority
              />
              {/* Premium Gradient Bottom Card Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 bg-white/5 backdrop-blur-md border border-white/10 p-5 rounded-xl shadow-xl">
                <h3 className="text-white text-xl font-extrabold tracking-tight">Syed Mudasser Anayat</h3>
                <p className="text-slate-300 text-xs font-medium uppercase tracking-wider mt-0.5">Founder & Lead Instructor</p>
              </div>
            </div>
          </div>

          {/* Right Side: Narrative Text & Dynamic Stats */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mb-6 tracking-tight">
                A Message from our Founder
              </h2>
              <div className="space-y-5 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                <p>
                  As a software developer and educator, I recognized that standard training frequently operates out of touch with the real world. I founded <strong className="text-slate-900 font-bold">Anayat Academy</strong> to establish an elite space where complex technology architectures and core academics are decoded with complete clarity, logic, and care.
                </p>
                <p>
                  Our guiding principle is distinct: We empower individuals with the concrete engineering confidence to invent and solve, moving entirely away from mindless memorization. Whether you are building real-world skills or striving for ultimate academic performance, you have found the absolute standard for excellence.
                </p>
              </div>
            </div>
            
            {/* Split Highlight Stats Grid */}
            <div className="grid grid-cols-2 gap-4 sm:gap-6 pt-4">
              <div className="p-6 rounded-2xl bg-white border border-slate-200/70 shadow-[0_4px_12px_rgba(0,0,0,0.01)] hover:border-slate-300 transition-colors">
                <h4 className="text-3xl sm:text-4xl font-black text-primary tracking-tight">Expert</h4>
                <p className="text-slate-500 text-xs sm:text-sm font-semibold uppercase tracking-wider mt-1">Mentorship Team</p>
              </div>
              <div className="p-6 rounded-2xl bg-white border border-slate-200/70 shadow-[0_4px_12px_rgba(0,0,0,0.01)] hover:border-slate-300 transition-colors">
                <h4 className="text-3xl sm:text-4xl font-black text-primary tracking-tight">100%</h4>
                <p className="text-slate-500 text-xs sm:text-sm font-semibold uppercase tracking-wider mt-1">Outcome Focused</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. INTERACTIVE VALUES SECTION: PREMIUM CONTRAST */}
      <section className="bg-slate-900 py-24 text-white relative overflow-hidden">
        {/* Glow Spheres */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[130px] pointer-events-none"></div>
        
        <div className="container mx-auto px-6 lg:px-16 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-primary font-bold text-xs uppercase tracking-[0.2em] block mb-3">
              The Methodology
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
              The Anayat Approach
            </h2>
            <p className="mt-4 text-slate-400 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
              We do not simply lecture; we actively engineer capability. Our production-ready frameworks are built for ultimate impact.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {[
              { 
                title: 'Clarity First', 
                desc: 'No unnecessary fluff. We deconstruct intricate enterprise concepts into sharp, accessible, and applicable instructions.',
                icon: Layers,
                iconBg: 'bg-blue-500/10 text-blue-400'
              },
              { 
                title: 'Project Driven', 
                desc: 'Every instructional loop finishes with a live deployment. Your practical portfolio is always our absolute milestone.',
                icon: Cpu,
                iconBg: 'bg-primary/20 text-primary'
              },
              { 
                title: 'Ethical Growth', 
                desc: 'We cultivate a rigorous ecosystem anchored in technical transparency, extreme ownership, and compounding growth.',
                icon: ShieldCheck,
                iconBg: 'bg-emerald-500/10 text-emerald-400'
              }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="p-8 lg:p-10 rounded-2xl bg-white/[0.03] border border-white/10 hover:bg-white/[0.06] hover:border-white/20 transition-all duration-300 group">
                  <div className={`w-12 h-12 rounded-xl ${item.iconBg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-5 h-5 stroke-[2.25]" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 tracking-tight text-white group-hover:text-primary transition-colors">{item.title}</h3>
                  <p className="text-slate-400 text-sm sm:text-base leading-relaxed font-normal">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. FINAL CTA: SMOOTH GRADIENT ENVELOPE */}
      <section className="py-24 text-center">
        <div className="container mx-auto px-6 lg:px-16">
          <div className="bg-gradient-to-br from-primary to-primary/90 rounded-[2.5rem] p-10 md:p-20 text-white relative overflow-hidden shadow-xl shadow-primary/10">
            {/* Ambient Background Blur Inside Card */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl pointer-events-none" />
            
            <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-none">Ready to Level Up?</h2>
              <p className="mt-6 text-white/90 text-sm sm:text-lg max-w-xl leading-relaxed">
                Step into a professional community that prioritizes your direct transformation as much as you do. Let configuration meet execution.
              </p>
              
              <Link 
                href="/#courses" 
                className="group mt-10 inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-slate-900 font-extrabold text-sm sm:text-base tracking-wider uppercase shadow-lg hover:shadow-xl hover:bg-slate-50 hover:-translate-y-0.5 transition-all duration-200"
              >
                Explore Programs
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}