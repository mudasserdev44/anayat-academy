// components/Footer.tsx
export default function Footer() {
  return (
    <footer className="bg-white text-slate-900 pt-16 pb-10 border-t border-primary/10">
      <div className="container mx-auto px-6 grid md:grid-cols-4 gap-12 pb-12">
        <div className="col-span-1 md:col-span-1">
          <h2 className="text-2xl font-bold mb-6">ANAYAT <span className="text-primary">ACADEMY</span></h2>
          <p className="text-slate-600">Transforming the landscape of modern education through excellence and innovation.</p>
        </div>
        <div>
          <h4 className="font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-slate-600">
            <li><a href="/about" className="hover:text-primary">About Us</a></li>
            <li><a href="#" className="hover:text-primary">Course Catalog</a></li>
            <li><a href="#" className="hover:text-primary">Instructor Portal</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6">Support</h4>
          <ul className="space-y-4 text-slate-600">
            <li><a href="#" className="hover:text-primary">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-primary">Terms of Service</a></li>
            <li><a href="#" className="hover:text-primary">Contact Support</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6">Newsletter</h4>
          <div className="flex">
            <input type="email" placeholder="Your Email" className="bg-white border border-slate-300 rounded-l-md p-3 w-full focus:ring-2 ring-primary/30" />
            <button className="bg-primary text-white px-4 rounded-r-md font-bold transition-transform hover:scale-105">Join</button>
          </div>
        </div>
      </div>
      <p className="text-center mt-10 text-slate-500 text-sm">© 2024 Anayat Academy. All rights reserved. Optimized for Future Leaders.</p>
    </footer>
  );
}
