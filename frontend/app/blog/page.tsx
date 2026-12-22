'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';
import { BookOpen, Calendar, ArrowRight, Loader2 } from 'lucide-react';

export default function BlogListingPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient.get('/blogs')
      .then(res => setPosts(res.data.data || []))
      .catch(() => setPosts([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="space-y-3">
        <span className="text-xs font-mono font-bold text-amber-500 uppercase tracking-widest">Travel Insights & Guides</span>
        <h1 className="text-4xl font-black text-white">Twina Safaris Blog</h1>
        <p className="text-sm text-stone-400 max-w-2xl">
          Discover expert advice on Tanzania safari planning, best times to visit Serengeti, Kilimanjaro packing lists, and local wildlife tips.
        </p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20 text-amber-500">
          <Loader2 className="w-8 h-8 animate-spin" />
        </div>
      ) : posts.length === 0 ? (
        <div className="text-center py-16 bg-stone-900 rounded-2xl border border-stone-800 space-y-3">
          <BookOpen className="w-12 h-12 text-stone-600 mx-auto" />
          <h3 className="text-lg font-bold text-white">No Blog Articles Published Yet</h3>
          <p className="text-xs text-stone-400">Articles created in the Laravel Admin Dashboard will appear here automatically.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map(post => (
            <div key={post.id} className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden shadow-xl hover:border-amber-500/50 transition-all flex flex-col group">
              <div className="h-48 relative overflow-hidden bg-stone-950">
                <img
                  src={post.featured_image || 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=800'}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-[10px] font-mono text-amber-500 uppercase flex items-center gap-1 mb-2">
                    <Calendar className="w-3 h-3" /> {new Date(post.published_at || post.created_at).toLocaleDateString()}
                  </span>
                  <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-xs text-stone-400 mt-2 line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-950 bg-amber-500 hover:bg-amber-400 px-3.5 py-2 rounded-xl transition-colors w-fit"
                >
                  Read Article <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

import { apiClient } from '@/lib/api';
