'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';
import { Tour, Destination } from '@/types';
import TourCard from '@/components/TourCard';
import InquiryModal from '@/components/InquiryModal';
import { Compass, Search, MapPin, Calendar, Award, ShieldCheck, Star, Users, ArrowRight, Sparkles, CheckCircle } from 'lucide-react';

const FALLBACK_TOURS: Tour[] = [
  {
    id: 1,
    title: '7-Day Great Wildebeest Migration & Big Five Safari',
    slug: '7-day-great-wildebeest-migration-safari',
    short_description: 'Witness the world-famous Great Migration across Serengeti plains and explore Ngorongoro Crater floor.',
    price: 2450,
    duration_days: 7,
    duration_nights: 6,
    is_featured: true,
    is_bestseller: true,
    reviews_avg_rating: 4.9,
    rating: 4.9,
    featured_image_url: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=800',
    destination: { id: 1, name: 'Serengeti & Ngorongoro', slug: 'serengeti', country: 'Tanzania' },
  },
  {
    id: 2,
    title: '5-Day Classic Tanzania Northern Circuit Expedition',
    slug: '5-day-classic-tanzania-safari',
    short_description: 'Discover Tarangire elephant herds, Lake Manyara flamingos, and the legendary Serengeti wildlife.',
    price: 1850,
    duration_days: 5,
    duration_nights: 4,
    is_featured: true,
    reviews_avg_rating: 4.8,
    rating: 4.8,
    featured_image_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=800',
    destination: { id: 2, name: 'Tarangire & Manyara', slug: 'tarangire', country: 'Tanzania' },
  },
  {
    id: 3,
    title: '10-Day Ultimate Bush to Beach: Safari & Zanzibar Getaway',
    slug: '10-day-bush-to-beach-zanzibar-safari',
    short_description: 'Combine thrilling game drives in Serengeti and Ngorongoro with relaxing white sand beaches of Zanzibar.',
    price: 3600,
    duration_days: 10,
    duration_nights: 9,
    is_featured: true,
    is_bestseller: true,
    reviews_avg_rating: 5.0,
    rating: 5.0,
    featured_image_url: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&q=80&w=800',
    destination: { id: 3, name: 'Serengeti & Zanzibar', slug: 'zanzibar', country: 'Tanzania' },
  },
];

const FALLBACK_DESTINATIONS: Destination[] = [
  {
    id: 1,
    name: 'Serengeti National Park',
    slug: 'serengeti',
    country: 'Tanzania',
    description: 'Home to the Great Wildebeest Migration, endless golden savannahs, and abundant Big Cats.',
    featured_image_url: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=800',
    tours_count: 14,
  },
  {
    id: 2,
    name: 'Ngorongoro Conservation Area',
    slug: 'ngorongoro',
    country: 'Tanzania',
    description: 'The world famous volcanic caldera packed with black rhinos, lions, and breathtaking views.',
    featured_image_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=800',
    tours_count: 10,
  },
  {
    id: 3,
    name: 'Mount Kilimanjaro',
    slug: 'kilimanjaro',
    country: 'Tanzania',
    description: 'Conquer the Roof of Africa, the tallest free-standing mountain in the world.',
    featured_image_url: 'https://images.unsplash.com/photo-1589553460732-57ef5114d83b?auto=format&fit=crop&q=80&w=800',
    tours_count: 8,
  },
  {
    id: 4,
    name: 'Zanzibar Archipelago',
    slug: 'zanzibar',
    country: 'Tanzania',
    description: 'Turquoise Indian Ocean waters, pristine white sandy beaches, and rich Swahili culture.',
    featured_image_url: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&q=80&w=800',
    tours_count: 12,
  },
];

export default function Home() {
  const [tours, setTours] = useState<Tour[]>(FALLBACK_TOURS);
  const [destinations, setDestinations] = useState<Destination[]>(FALLBACK_DESTINATIONS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDestination, setSelectedDestination] = useState('');
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);

  useEffect(() => {
    // Fetch live data from Laravel backend
    api.getFeaturedTours()
      .then(res => {
        const list = Array.isArray(res) ? res : (res?.data || []);
        if (list.length > 0) {
          setTours(list);
        }
      })
      .catch(() => {});

    api.getDestinations()
      .then(res => {
        const list = Array.isArray(res) ? res : (res?.data || []);
        if (list.length > 0) {
          setDestinations(list);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="space-y-20 pb-16">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center justify-center bg-stone-950 text-white overflow-hidden">
        {/* Background Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center filter brightness-[0.4]"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=1920')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />

        <div className="relative max-w-5xl mx-auto px-4 text-center z-10 py-24 space-y-6">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs uppercase font-mono tracking-widest px-4 py-1.5 rounded-full backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5" /> Premier Tanzania Wilderness Expeditions
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-tight">
            Unforgettable <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-500 bg-clip-text text-transparent">
              Tanzania Safaris
            </span> & Adventures
          </h1>

          <p className="max-w-2xl mx-auto text-stone-300 text-base sm:text-lg font-light leading-relaxed">
            Witness the awe-inspiring Serengeti Great Migration, explore Ngorongoro Crater, trek Kilimanjaro, and unwind on Zanzibar beaches with expert native guides.
          </p>

          {/* Search Box */}
          <div className="mt-8 bg-stone-900/90 border border-amber-500/40 backdrop-blur-md p-4 rounded-2xl shadow-2xl max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-3 text-left">
            <div>
              <label className="block text-[11px] font-mono text-amber-400 uppercase tracking-wider mb-1 flex items-center gap-1">
                <Search className="w-3.5 h-3.5" /> Search Keywords
              </label>
              <input
                type="text"
                placeholder="e.g. Serengeti, 7 Days, Big Five"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                suppressHydrationWarning
                className="w-full bg-stone-950/80 border border-stone-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono text-amber-400 uppercase tracking-wider mb-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" /> Destination
              </label>
              <select
                value={selectedDestination}
                onChange={e => setSelectedDestination(e.target.value)}
                suppressHydrationWarning
                className="w-full bg-stone-950/80 border border-stone-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
              >
                <option value="">All Circuits & Destinations</option>
                <option value="serengeti">Serengeti National Park</option>
                <option value="ngorongoro">Ngorongoro Conservation Area</option>
                <option value="kilimanjaro">Mount Kilimanjaro Trek</option>
                <option value="zanzibar">Zanzibar Island</option>
              </select>
            </div>

            <div className="flex items-end">
              <Link
                href={`/tours?search=${encodeURIComponent(searchQuery)}&destination=${selectedDestination}`}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-500 text-stone-950 font-bold py-2.5 px-4 rounded-xl hover:from-amber-400 hover:to-yellow-400 transition-all shadow-lg text-sm"
              >
                <Compass className="w-4 h-4" /> Find Safaris
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST BADGES BAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          <div className="space-y-1">
            <ShieldCheck className="w-8 h-8 text-amber-500 mx-auto" />
            <h4 className="font-bold text-white text-base">100% Licensed & Local</h4>
            <p className="text-xs text-stone-400">Native Tanzanian expert guides</p>
          </div>
          <div className="space-y-1">
            <Award className="w-8 h-8 text-amber-500 mx-auto" />
            <h4 className="font-bold text-white text-base">4.9/5 Star Rating</h4>
            <p className="text-xs text-stone-400">Verified safari traveler reviews</p>
          </div>
          <div className="space-y-1">
            <Users className="w-8 h-8 text-amber-500 mx-auto" />
            <h4 className="font-bold text-white text-base">Tailor-Made Itineraries</h4>
            <p className="text-xs text-stone-400">Customized private & group tours</p>
          </div>
          <div className="space-y-1">
            <Star className="w-8 h-8 text-amber-500 mx-auto" />
            <h4 className="font-bold text-white text-base">Best Price Guarantee</h4>
            <p className="text-xs text-stone-400">No hidden fees, full transparency</p>
          </div>
        </div>
      </section>

      {/* 3. FEATURED TOURS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-800 pb-4">
          <div>
            <span className="text-xs font-mono font-bold text-amber-500 uppercase tracking-widest">Handcrafted Expeditions</span>
            <h2 className="text-3xl font-black text-white mt-1">Featured Safari Packages</h2>
          </div>
          <Link
            href="/tours"
            className="text-sm font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1"
          >
            View All Packages <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tours.map(tour => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>
      </section>

      {/* 4. DESTINATIONS SPOTLIGHT */}
      <section className="bg-stone-900 py-16 border-y border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-mono font-bold text-amber-500 uppercase tracking-widest">Explore Wild Tanzania</span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">Top Safari Destinations</h2>
            <p className="text-sm text-stone-400">
              Immerse yourself in Tanzania world-class national parks, game reserves, and tropical island beaches.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {destinations.map(dest => (
              <Link
                key={dest.id}
                href={`/tours?destination=${dest.slug}`}
                className="group relative h-80 rounded-2xl overflow-hidden border border-stone-800 shadow-xl hover:border-amber-500/50 transition-all"
              >
                <img
                  src={dest.featured_image_url || dest.featured_image || 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=800'}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 space-y-1">
                  <span className="text-[10px] text-amber-400 font-mono uppercase tracking-wider">
                    {dest.tours_count || 5}+ Packages Available
                  </span>
                  <h3 className="text-xl font-bold text-white group-hover:text-amber-300 transition-colors">
                    {dest.name}
                  </h3>
                  <p className="text-xs text-stone-300 line-clamp-2">
                    {dest.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CUSTOM SAFARI CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-amber-900/60 via-stone-900 to-stone-950 border border-amber-600/40 p-8 sm:p-12 overflow-hidden shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-xl">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" /> Tailor-Made Safari Experience
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight">
              Want a Customized Safari Designed Just For You?
            </h2>
            <p className="text-sm text-stone-300 leading-relaxed">
              Whether you are planning a romantic honeymoon, family trip, or photography expedition, our local specialists will create your ideal dream itinerary.
            </p>
            <div className="flex flex-wrap gap-4 text-xs text-stone-300 pt-2">
              <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-amber-400" /> Customized Budget & Lodges</span>
              <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-amber-400" /> Private 4x4 Land Cruisers</span>
            </div>
          </div>

          <div className="shrink-0">
            <button
              onClick={() => setIsInquiryOpen(true)}
              suppressHydrationWarning
              className="bg-gradient-to-r from-amber-500 to-yellow-500 text-stone-950 font-bold px-8 py-4 rounded-2xl hover:from-amber-400 hover:to-yellow-400 transition-all shadow-xl hover:scale-105 text-base flex items-center gap-2 cursor-pointer"
            >
              <Calendar className="w-5 h-5" /> Request Custom Itinerary
            </button>
          </div>
        </div>
      </section>

      {/* Inquiry Modal */}
      <InquiryModal
        isOpen={isInquiryOpen}
        onClose={() => setIsInquiryOpen(false)}
      />
    </div>
  );
}
