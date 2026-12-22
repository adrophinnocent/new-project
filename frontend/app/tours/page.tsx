'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { api } from '@/lib/api';
import { Tour, Destination, Category } from '@/types';
import TourCard from '@/components/TourCard';
import { Search, Compass, Loader2, Sparkles } from 'lucide-react';

function TourListContent() {
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const initialDestination = searchParams.get('destination') || '';

  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(initialSearch);
  const [destination, setDestination] = useState(initialDestination);
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('popular');
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    api.getDestinations().then(res => {
      const list = Array.isArray(res) ? res : (res?.data || []);
      setDestinations(list);
    }).catch(() => {});

    api.getCategories().then(res => {
      const list = Array.isArray(res) ? res : (res?.data || []);
      setCategories(list);
    }).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    api.getTours({
      search: search || undefined,
      destination: destination || undefined,
      category: category || undefined,
      sort,
      per_page: 100,
    })
      .then(res => {
        const list = Array.isArray(res) ? res : (res?.data || []);
        setTours(list);
      })
      .catch(() => {
        setTours([]);
      })
      .finally(() => setLoading(false));
  }, [search, destination, category, sort]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-800 pb-6">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs uppercase font-mono tracking-widest px-3 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5" /> Twina Safaris Official Itineraries
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white">Tanzania Safari Packages</h1>
          <p className="text-sm text-stone-400 max-w-2xl">
            Explore our complete collection of Serengeti safaris, Ngorongoro crater expeditions, Kilimanjaro climbs, and Zanzibar beach getaways.
          </p>
        </div>

        <div className="bg-stone-900 border border-stone-800 px-4 py-2 rounded-xl text-xs text-amber-400 font-mono flex items-center gap-2 shrink-0">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          Showing {tours.length} Active Safari Packages
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-stone-900 border border-stone-800 p-4 rounded-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className="block text-xs font-mono text-stone-400 uppercase mb-1">Search Keywords</label>
          <div className="relative">
            <Search className="w-4 h-4 text-stone-500 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="e.g. Serengeti, 4 Days, Migration..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-stone-950 border border-stone-800 rounded-xl pl-9 pr-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-mono text-stone-400 uppercase mb-1">Destination</label>
          <select
            value={destination}
            onChange={e => setDestination(e.target.value)}
            className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
          >
            <option value="">All Circuits & Destinations</option>
            {destinations.map(d => (
              <option key={d.id} value={d.slug}>{d.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-mono text-stone-400 uppercase mb-1">Safari Category</label>
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
          >
            <option value="">All Safari Styles</option>
            {categories.map(c => (
              <option key={c.id} value={c.slug}>{c.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-mono text-stone-400 uppercase mb-1">Sort Order</label>
          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
          >
            <option value="popular">Most Popular</option>
            <option value="price_low">Price: Low to High</option>
            <option value="price_high">Price: High to Low</option>
            <option value="duration">Duration (Days)</option>
          </select>
        </div>
      </div>

      {/* Tour Grid */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 text-stone-400 gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-amber-500" />
          <p className="text-sm">Fetching live safari packages from Twina Safaris database...</p>
        </div>
      ) : tours.length === 0 ? (
        <div className="text-center py-16 bg-stone-900 rounded-2xl border border-stone-800 space-y-3">
          <Compass className="w-12 h-12 text-stone-600 mx-auto" />
          <h3 className="text-lg font-bold text-white">No Safari Packages Found</h3>
          <p className="text-xs text-stone-400 max-w-md mx-auto">
            Try adjusting your search query or clear the active destination filters to view more itineraries.
          </p>
          <button
            onClick={() => { setSearch(''); setDestination(''); setCategory(''); }}
            className="bg-amber-500 text-stone-950 font-bold px-4 py-2 rounded-xl text-xs hover:bg-amber-400"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tours.map(tour => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ToursPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center py-20 text-amber-500">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    }>
      <TourListContent />
    </Suspense>
  );
}
