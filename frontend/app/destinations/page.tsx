'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';
import { Destination } from '@/types';
import { MapPin, ArrowRight, Compass, Loader2 } from 'lucide-react';

export default function DestinationsPage() {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getDestinations()
      .then(res => setDestinations(res.data || []))
      .catch(() => {
        setDestinations([
          {
            id: 1,
            name: 'Serengeti National Park',
            slug: 'serengeti',
            country: 'Tanzania',
            description: 'World famous endless savannahs hosting the annual Great Wildebeest Migration and abundant predators.',
            featured_image_url: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=800',
            tours_count: 14,
          },
          {
            id: 2,
            name: 'Ngorongoro Conservation Area',
            slug: 'ngorongoro',
            country: 'Tanzania',
            description: 'Intact volcanic caldera teeming with wildlife including the endangered Black Rhino.',
            featured_image_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=800',
            tours_count: 10,
          },
          {
            id: 3,
            name: 'Mount Kilimanjaro',
            slug: 'kilimanjaro',
            country: 'Tanzania',
            description: 'The highest peak in Africa and world tallest free-standing mountain peak.',
            featured_image_url: 'https://images.unsplash.com/photo-1589553460732-57ef5114d83b?auto=format&fit=crop&q=80&w=800',
            tours_count: 8,
          },
          {
            id: 4,
            name: 'Zanzibar Beach Archipelago',
            slug: 'zanzibar',
            country: 'Tanzania',
            description: 'Idyllic tropical beaches, turquoise waters, spice tours, and historic Stone Town.',
            featured_image_url: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&q=80&w=800',
            tours_count: 12,
          },
        ]);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="space-y-3">
        <span className="text-xs font-mono font-bold text-amber-500 uppercase tracking-widest">Tanzania Safari Circuits</span>
        <h1 className="text-4xl font-black text-white">Safari Destinations & Parks</h1>
        <p className="text-sm text-stone-400 max-w-2xl">
          Discover Tanzania most legendary natural wonders and national parks.
        </p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20 text-amber-500">
          <Loader2 className="w-8 h-8 animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {destinations.map(dest => (
            <div
              key={dest.id}
              className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden shadow-xl hover:border-amber-500/50 transition-all flex flex-col sm:flex-row group"
            >
              <div className="sm:w-1/2 h-64 sm:h-auto relative overflow-hidden bg-stone-950">
                <img
                  src={dest.featured_image_url || dest.featured_image || 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=800'}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="sm:w-1/2 p-6 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-mono text-amber-500 uppercase flex items-center gap-1 mb-2">
                    <MapPin className="w-3.5 h-3.5" /> {dest.country || 'Tanzania'}
                  </span>
                  <h3 className="text-2xl font-bold text-white group-hover:text-amber-400 transition-colors">
                    {dest.name}
                  </h3>
                  <p className="text-xs text-stone-400 mt-2 line-clamp-3 leading-relaxed">
                    {dest.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-stone-800 flex items-center justify-between">
                  <span className="text-xs font-mono text-amber-400">
                    {dest.tours_count || 5}+ Safari Packages
                  </span>
                  <Link
                    href={`/tours?destination=${dest.slug}`}
                    className="flex items-center gap-1 text-xs font-semibold text-stone-950 bg-amber-500 hover:bg-amber-400 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    View Safaris <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
