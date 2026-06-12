import Image from 'next/image';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen w-full flex items-center bg-[#FCFCFD] overflow-hidden pt-16">
      
      {/* 1. PROFESSIONAL TECH BACKGROUND GRAPHICS */}
      <div className="absolute inset-0 z-0 opacity-70 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:50px_50px]"></div>
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-blue-50/50 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-slate-100 rounded-full blur-3xl"></div>
      </div>

      {/* 2. MAIN HERO LAYOUT CONTAINER */}
      <div className="container mx-auto px-6 lg:px-16 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT SIDE: TEXT CONTENT */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            
            {/* Live Status Badge */}
            <div className="inline-flex items-center gap-2.5 bg-slate-100 border border-slate-200/60 px-4 py-1.5 rounded-full w-fit mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/70 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-slate-700 font-semibold tracking-wide text-xs uppercase">
                Anayat Academy • Lahore Campus
              </span>
            </div>

            {/* Sharp Bold Typography */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-black text-slate-900 leading-[1.1] tracking-tight mb-6">
              Academic Excellence.<br />
              <span className="text-primary relative inline-block">
                Future Tech Skills.
                <span className="absolute bottom-1 left-0 w-full h-[6px] bg-primary/10 -z-10 rounded"></span>
              </span>
            </h1>

            {/* Comprehensive Professional Description */}
            <p className="text-base sm:text-lg text-slate-600 mb-8 leading-relaxed max-w-xl">
              Lahore's premier learning hub combining top-tier <span className="text-slate-900 font-semibold">Academic Coaching (Matric, Inter, Graduation)</span> with job-ready IT tracks like <span className="text-slate-900 font-semibold">MERN Stack, Python, and Graphic Design</span> under expert mentorship.
            </p>

            {/* Clean Functional CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 bg-primary text-white font-bold text-sm tracking-wider rounded-lg shadow-lg shadow-primary/20 hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 transition-all duration-200 uppercase">
                Explore Programs
              </button>
              <button className="px-8 py-4 border-2 border-slate-200 text-slate-700 bg-white font-bold text-sm tracking-wider rounded-lg hover:bg-slate-50 hover:border-slate-300 hover:text-slate-900 transition-all duration-200 uppercase">
                Contact Mentor
              </button>
            </div>

            {/* Trust Badges / Stats Block */}
            <div className="grid grid-cols-3 gap-6 pt-10 mt-10 border-t border-slate-200/80 max-w-lg">
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">Matric-Grad</p>
                <p className="text-xs sm:text-sm font-medium text-slate-500 mt-1">Full Academic Support</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">Expert</p>
                <p className="text-xs sm:text-sm font-medium text-slate-500 mt-1">Dedicated Mentors</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">Modern</p>
                <p className="text-xs sm:text-sm font-medium text-slate-500 mt-1">Computer Labs</p>
              </div>
            </div>

          </div>

          {/* RIGHT SIDE: PREMIUM VISUAL */}
          <div className="lg:col-span-5 relative flex justify-center items-center mt-8 lg:mt-0">
            <div className="relative w-full max-w-[440px] aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/5]">
              
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-primary/40 rounded-tl-xl pointer-events-none"></div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-slate-300 rounded-br-xl pointer-events-none"></div>
              
              {/* Premium Floating Badge (Dual Focus: Education & Tech) */}
              <div className="absolute -left-6 top-1/3 z-20 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-slate-100 rounded-xl p-4 flex items-center gap-3 animate-[bounce_4s_infinite]">
                <div className="p-2 bg-blue-50 rounded-lg text-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.174L10.72 14.177a2.122 2.122 0 002.56 0l6.46-4.003m-15.48 0a2.129 2.129 0 011.004-1.796l6.46-4.003a2.122 2.122 0 002.56 0l6.46 4.003a2.129 2.129 0 011.004 1.796m-15.48 0a2.13 2.13 0 001.004 1.796l6.46 4.003a2.122 2.122 0 002.56 0l6.46-4.003a2.13 2.13 0 001.004-1.796m-15.48 0v4.57c0 .542.208 1.064.577 1.464a2.12 2.12 0 001.596.723h11.14c.594 0 1.164-.237 1.583-.658.419-.422.654-.994.654-1.583v-4.51" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-900 leading-none">Dual Pathway</h4>
                  <p className="text-[10px] font-medium text-slate-400 mt-1">Academics + IT Skills</p>
                </div>
              </div>

              {/* Main Image Container */}
              <div className="w-full h-full rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.12)] border-4 border-white relative bg-slate-100">
                <Image 
                  src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop" 
                  alt="Anayat Academy Educational Excellence"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}