// components/Features.tsx
import { GraduationCap, Target, Flame, Users, Briefcase, Code } from 'lucide-react';

export default function Features() {
  const features = [
    { 
      title: 'Experienced Faculty', 
      desc: 'Seasoned, professional teachers and mentors focused on clear learning outcomes.', 
      icon: GraduationCap,
      iconBg: 'bg-blue-50 text-blue-600'
    },
    { 
      title: 'Career Counseling', 
      desc: 'Personalized guidance from mentors to help you choose and grow the right career path.', 
      icon: Target,
      iconBg: 'bg-emerald-50 text-emerald-600'
    },
    { 
      title: 'Industry Projects', 
      desc: 'Hands‑on assignments and practical lab work completely aligned with modern market demands.', 
      icon: Flame,
      iconBg: 'bg-orange-50 text-orange-600'
    },
    { 
      title: 'Small Batches', 
      desc: 'Limited seats per batch to ensure focused individual attention on fundamental core concepts.', 
      icon: Users,
      iconBg: 'bg-purple-50 text-purple-600'
    },
    { 
      title: 'Job‑Ready Skills', 
      desc: 'Build tech portfolios and academic foundations designed to be highly valued by employers.', 
      icon: Briefcase,
      iconBg: 'bg-amber-50 text-amber-600'
    },
    { 
      title: 'Computer Courses', 
      desc: 'Premium instruction in MERN Stack, Python Programming, Graphics Design, and digital skills.', 
      icon: Code,
      iconBg: 'bg-rose-50 text-rose-600'
    },
  ];

  return (
    <section className="py-24 bg-[#FCFCFD] border-b border-slate-100 relative overflow-hidden">
      
      {/* Background Subtle Gradient Blurs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-slate-50 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-50/20 rounded-full blur-3xl pointer-events-none -z-10"></div>

      <div className="container mx-auto px-6 lg:px-16">
        
        {/* Modern Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div className="max-w-xl">
            <span className="text-primary font-bold text-xs uppercase tracking-[0.2em] block mb-3">
              Why Anayat Academy
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-none">
              A Premium Ecosystem For <br />
              <span className="text-primary">Learning & Growth</span>
            </h2>
          </div>
          <p className="text-slate-500 max-w-sm text-sm sm:text-base font-medium leading-relaxed">
            We bridge the gap between traditional academics and top-tier technological competence.
          </p>
        </div>
        
        {/* Features Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((f, i) => {
            const IconComponent = f.icon;
            return (
              <div 
                key={i} 
                className="group p-8 bg-white rounded-2xl border border-slate-200/60 shadow-[0_2px_8px_rgba(0,0,0,0.01)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)] hover:border-slate-300 transition-all duration-300 hover:-translate-y-1"
              >
                {/* Modern Icon Container */}
                <div className={`w-12 h-12 rounded-xl ${f.iconBg} flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110`}>
                  <IconComponent className="w-6 h-6 stroke-[2.25]" />
                </div>
                
                {/* Card Title */}
                <h3 className="text-xl font-extrabold text-slate-900 mb-3 group-hover:text-primary transition-colors">
                  {f.title}
                </h3>
                
                {/* Card Description */}
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                  {f.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}