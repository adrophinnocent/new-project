'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Compass, Phone, Menu, X, Calendar, MapPin } from 'lucide-react';
import { api } from '@/lib/api';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [siteInfo, setSiteInfo] = useState({
    phone: '+255 795 482 197',
    location: 'Moshi & Arusha, Tanzania',
    site_name: 'TWINA SAFARIS',
  });

  useEffect(() => {
    api.getSettings()
      .then(res => {
        if (res.data) {
          setSiteInfo({
            phone: res.data.contact_phone || '+255 795 482 197',
            location: res.data.location || 'Moshi & Arusha, Tanzania',
            site_name: res.data.site_name || 'TWINA SAFARIS',
          });
        }
      })
      .catch(() => {});
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-stone-900/95 text-white backdrop-blur-md border-b border-amber-600/30">
      {/* Top Bar */}
      <div className="bg-stone-950 text-amber-100/80 text-xs py-2 px-4 border-b border-amber-900/30">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-6">
            <a href={`tel:${siteInfo.phone}`} className="flex items-center gap-1.5 hover:text-amber-400 transition-colors">
              <Phone className="w-3.5 h-3.5 text-amber-500" />
              <span className="font-bold">{siteInfo.phone}</span>
            </a>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-amber-500" />
              {siteInfo.location}
            </span>
          </div>
          <div className="flex items-center gap-4 font-medium">
            <span className="text-amber-400">Est. 2010 · Tailor-Made Tanzania Safaris</span>
            <span className="text-amber-200/50">|</span>
            <span className="text-stone-300 font-bold">USD ($)</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-amber-600 to-yellow-500 flex items-center justify-center text-stone-950 font-bold shadow-lg group-hover:scale-105 transition-transform">
              <Compass className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-500 bg-clip-text text-transparent">
                {siteInfo.site_name.toUpperCase()}
              </span>
              <span className="block text-[10px] tracking-widest text-amber-400/80 font-mono uppercase">
                Tanzania Wilderness Expeditions
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8 font-medium text-sm">
            <Link href="/" className="hover:text-amber-400 transition-colors">
              Home
            </Link>
            <Link href="/tours" className="hover:text-amber-400 transition-colors">
              Safari Packages
            </Link>
            <Link href="/destinations" className="hover:text-amber-400 transition-colors">
              Destinations
            </Link>
            <Link href="/blog" className="hover:text-amber-400 transition-colors">
              Travel Blog
            </Link>
            <Link href="/contact" className="hover:text-amber-400 transition-colors">
              Contact Us
            </Link>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/tours"
              className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-500 text-stone-950 font-semibold px-5 py-2.5 rounded-full shadow-md hover:from-amber-400 hover:to-yellow-400 transition-all hover:shadow-amber-500/20 hover:scale-[1.02]"
            >
              <Calendar className="w-4 h-4" />
              Book A Safari
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-stone-300 hover:text-amber-400"
            aria-label="Toggle Navigation Menu"
          >
            {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-stone-950 border-b border-amber-900/40 px-4 pt-4 pb-6 space-y-3">
          <Link
            href="/"
            onClick={() => setIsMenuOpen(false)}
            className="block py-2 text-stone-200 hover:text-amber-400 font-medium"
          >
            Home
          </Link>
          <Link
            href="/tours"
            onClick={() => setIsMenuOpen(false)}
            className="block py-2 text-stone-200 hover:text-amber-400 font-medium"
          >
            Safari Packages
          </Link>
          <Link
            href="/destinations"
            onClick={() => setIsMenuOpen(false)}
            className="block py-2 text-stone-200 hover:text-amber-400 font-medium"
          >
            Destinations
          </Link>
          <Link
            href="/blog"
            onClick={() => setIsMenuOpen(false)}
            className="block py-2 text-stone-200 hover:text-amber-400 font-medium"
          >
            Travel Blog
          </Link>
          <Link
            href="/contact"
            onClick={() => setIsMenuOpen(false)}
            className="block py-2 text-stone-200 hover:text-amber-400 font-medium"
          >
            Contact Us
          </Link>
          <div className="pt-2">
            <Link
              href="/tours"
              onClick={() => setIsMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 bg-amber-500 text-stone-950 font-semibold py-3 rounded-xl"
            >
              <Calendar className="w-4 h-4" />
              Book A Safari
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
