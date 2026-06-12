// components/Stats.tsx
export default function Stats() {
  const stats = [
    { label: 'Students Trained', value: '5,000+' },
    { label: 'Experienced Faculty', value: '120+' },
    { label: 'Job Success Rate', value: '98%' },
    { label: 'Courses Offered', value: '20+' },
  ];

  return (
    <section className="py-20 bg-[#FCFCFD] relative overflow-hidden border-y border-slate-100">
      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-blue-50/30 rounded-full blur-3xl pointer-events-none z-0"></div>

      <div className="container mx-auto px-6 lg:px-16 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="relative group p-6 sm:p-8 rounded-2xl bg-white border border-slate-200/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] hover:border-slate-300/80 hover:-translate-y-1 transition-all duration-300 text-center"
            >
              {/* Decorative Card Glow on Hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-primary/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
              
              {/* Stat Value */}
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-2 relative inline-block">
                {stat.value}
                <span className="absolute -bottom-1 left-0 w-1/3 h-[3px] bg-primary rounded-full opacity-0 group-hover:opacity-100 group-hover:w-full transition-all duration-300"></span>
              </h3>
              
              {/* Stat Label */}
              <p className="text-xs sm:text-sm md:text-base font-semibold text-slate-500 group-hover:text-slate-700 transition-colors uppercase tracking-wider mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}