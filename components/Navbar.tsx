"use client";
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname(); // This detects the current page URL

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Courses', href: '/courses' },
    { name: 'Team', href: '/team' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className="fixed w-full z-[100] bg-white/80 backdrop-blur-xl border-b border-primary/10">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        {/* Brand Name + Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="Anayat Academy Logo"
            width={40}
            height={40}
            className="rounded-md"
            priority
          />
          <span className="text-2xl font-black text-primary tracking-tighter uppercase">
            ANAYAT <span className="text-secondary italic">ACADEMY</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-2">
          {navLinks.map((link) => {
            // Check if the current path matches the link href
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.name}
                href={link.href}
                className={`px-6 py-2 text-sm font-semibold tracking-wide uppercase border rounded-lg transition-all duration-300 ease-out
                  ${isActive 
                    ? "text-primary border-primary/60 shadow-neon -translate-y-0.5"
                    : "text-slate-700 border-transparent hover:text-primary hover:border-primary/60 hover:shadow-neon hover:-translate-y-0.5"
                  }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Action Button */}
        <Link href="/enroll" className="hidden md:block px-6 py-2 bg-primary text-white font-bold rounded-lg hover:scale-105 transition-transform shadow-lg">
          ENROLL NOW
        </Link>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-secondary text-2xl">
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white p-6 space-y-4 border-b border-primary/10">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsOpen(false)} 
              className={`block font-bold ${pathname === link.href ? "text-primary" : "text-slate-700 hover:text-primary"}`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
