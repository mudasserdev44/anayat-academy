"use client";

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 bg-white overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 blur-[120px] rounded-full -mr-48"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-4 uppercase">
            Get In <span className="text-primary">Touch</span>
          </h2>
          <p className="text-slate-600 max-w-xl mx-auto">
            Have questions? Our admissions team is here to help you navigate your educational journey at Anayat Academy.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          {/* LEFT SIDE: CONTACT INFO */}
          <div className="space-y-10">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6 uppercase tracking-tight">Contact Information</h3>
              <p className="text-slate-600 mb-8">
                Visit our campus or reach out to us directly via phone or email. We typically respond within 24 hours.
              </p>
            </div>

            <div className="space-y-6">
              {/* Phone */}
              <div className="group flex items-center gap-6 p-4 rounded-2xl border border-slate-200 hover:border-primary/30 transition-all">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-slate-500 uppercase font-bold tracking-widest">Call Us</p>
                  <a href="tel:03169012297" className="text-xl font-bold text-slate-900 hover:text-primary transition-colors">03169012297</a>
                </div>
              </div>

              {/* Email */}
              <div className="group flex items-center gap-6 p-4 rounded-2xl border border-slate-200 hover:border-primary/30 transition-all">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-slate-500 uppercase font-bold tracking-widest">Email Us</p>
                  <a href="mailto:smudasser36@gmail.com" className="text-xl font-bold text-slate-900 hover:text-primary transition-colors">smudasser36@gmail.com</a>
                </div>
              </div>

              {/* Address */}
              <div className="group flex items-center gap-6 p-4 rounded-2xl border border-slate-200 hover:border-primary/30 transition-all">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-slate-500 uppercase font-bold tracking-widest">Campus Location</p>
                  <p className="text-xl font-bold text-slate-900 leading-snug">Palm City Housing Society,<br />Ferozpur Road, Lahore</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: CONTACT FORM */}
          <div className="bg-white p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-600">Full Name</label>
                  <input type="text" placeholder="John Doe" className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-primary focus:ring-2 ring-primary/30 transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-600">Email Address</label>
                  <input type="email" placeholder="john@example.com" className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-primary focus:ring-2 ring-primary/30 transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-600">Subject</label>
                <select className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-primary focus:ring-2 ring-primary/30 transition-all appearance-none">
                  <option>Admission Inquiry</option>
                  <option>Course Details</option>
                  <option>Technical Support</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-600">Message</label>
                <textarea rows={4} placeholder="How can we help you?" className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-primary focus:ring-2 ring-primary/30 transition-all resize-none"></textarea>
              </div>
              <button className="w-full py-4 bg-primary text-white font-black rounded-xl hover:shadow-neon hover:scale-[1.02] transition-all uppercase tracking-widest">
                Send Message
              </button>
            </form>
          </div>

        </div>

        {/* GOOGLE MAPS EMBED */}
        <div className="mt-20 rounded-3xl overflow-hidden grayscale contrast-110 opacity-90 hover:opacity-100 hover:grayscale-0 transition-all duration-700 h-[400px] border border-slate-200">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d54460.01620892994!2d74.343588!3d31.365311!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919a5015e5812e9%3A0x6a1f879d749445f1!2sPalm%20City%20Lahore!5e0!3m2!1sen!2s!4v1700000000000" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
          ></iframe>
        </div>
      </div>
    </section>
  );
}
