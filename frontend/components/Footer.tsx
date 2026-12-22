import Link from 'next/link';
import { Compass, Mail, Phone, MapPin, ShieldCheck, Award, HeartHandshake } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-300 border-t border-amber-900/30 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-stone-800">

          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center text-stone-950 font-bold">
                <Compass className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xl font-black text-amber-400 block leading-none">TWINA SAFARIS</span>
                <span className="text-[10px] text-amber-500/80 font-mono tracking-widest uppercase">Est. 2010 · Tanzania</span>
              </div>
            </div>
            <p className="text-sm text-stone-400 leading-relaxed">
              Crafting unforgettable safari experiences since 2010. Specializing in personalized itineraries, luxury lodges, Serengeti migrations, Kilimanjaro climbs, and Zanzibar holidays.
            </p>
            <div className="flex gap-4 text-xs text-amber-400/90 pt-2">
              <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-amber-500"/> Licensed Operator</span>
              <span className="flex items-center gap-1"><Award className="w-4 h-4 text-amber-500"/> 100% Tailor-Made</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-base border-l-2 border-amber-500 pl-3">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-stone-400">
              <li><Link href="/" className="hover:text-amber-400 transition-colors">Home</Link></li>
              <li><Link href="/tours" className="hover:text-amber-400 transition-colors">Safari Packages</Link></li>
              <li><Link href="/destinations" className="hover:text-amber-400 transition-colors">Destinations</Link></li>
              <li><Link href="/blog" className="hover:text-amber-400 transition-colors">Travel Blog & Guides</Link></li>
              <li><Link href="/contact" className="hover:text-amber-400 transition-colors">Tailor-Made Inquiry</Link></li>
            </ul>
          </div>

          {/* Popular Circuits */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-base border-l-2 border-amber-500 pl-3">
              Popular Circuits
            </h4>
            <ul className="space-y-2 text-sm text-stone-400">
              <li><Link href="/tours?destination=serengeti" className="hover:text-amber-400 transition-colors">Serengeti National Park</Link></li>
              <li><Link href="/tours?destination=ngorongoro" className="hover:text-amber-400 transition-colors">Ngorongoro Conservation Area</Link></li>
              <li><Link href="/tours?destination=kilimanjaro" className="hover:text-amber-400 transition-colors">Mt. Kilimanjaro Trekking</Link></li>
              <li><Link href="/tours?destination=zanzibar" className="hover:text-amber-400 transition-colors">Zanzibar Island Holidays</Link></li>
            </ul>
          </div>

          {/* Reach Our Team */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-base border-l-2 border-amber-500 pl-3">
              Reach Our Team
            </h4>
            <ul className="space-y-3 text-sm text-stone-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <span>Moshi & Arusha, Tanzania</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-amber-500 shrink-0" />
                <a href="tel:+255795482197" className="hover:text-amber-400 transition-colors">+255 795 482 197</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-amber-500 shrink-0" />
                <a href="mailto:twinasafaris@gmail.com" className="hover:text-amber-400 transition-colors">twinasafaris@gmail.com</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 text-center text-xs text-stone-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2025 Twina Safaris. All rights reserved.</p>
          <p className="flex items-center gap-1 text-stone-400">
            Authentic African Wilderness Experiences <HeartHandshake className="w-4 h-4 text-amber-500" />
          </p>
        </div>
      </div>
    </footer>
  );
}
