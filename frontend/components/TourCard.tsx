import Link from 'next/link';
import { Tour } from '@/types';
import { Clock, Star, MapPin, ArrowRight, Award } from 'lucide-react';

interface TourCardProps {
  tour: Tour;
}

export default function TourCard({ tour }: TourCardProps) {
  const imageUrl = tour.featured_image_url || tour.featured_image || 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=800';

  return (
    <div className="group rounded-2xl bg-stone-900 border border-stone-800 overflow-hidden shadow-xl hover:border-amber-500/50 transition-all duration-300 flex flex-col h-full hover:-translate-y-1">
      {/* Image Container */}
      <div className="relative h-60 w-full overflow-hidden bg-stone-950">
        <img
          src={imageUrl}
          alt={tour.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-80" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          {tour.is_featured && (
            <span className="bg-amber-500 text-stone-950 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md">
              <Award className="w-3.5 h-3.5" /> Featured
            </span>
          )}
          {tour.is_bestseller && (
            <span className="bg-yellow-400 text-stone-950 text-xs font-bold px-2.5 py-1 rounded-full shadow-md">
              Bestseller
            </span>
          )}
        </div>

        {/* Rating Badge */}
        <div className="absolute top-3 right-3 bg-stone-900/90 backdrop-blur-sm text-amber-400 text-xs font-semibold px-2.5 py-1 rounded-full border border-amber-500/30 flex items-center gap-1">
          <Star className="w-3.5 h-3.5 fill-amber-400" />
          <span>{tour.reviews_avg_rating ? Number(tour.reviews_avg_rating).toFixed(1) : (tour.rating || '4.9')}</span>
        </div>

        {/* Duration badge at bottom left of image */}
        <div className="absolute bottom-3 left-3 text-white text-xs font-medium flex items-center gap-1 bg-stone-900/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-stone-700">
          <Clock className="w-3.5 h-3.5 text-amber-400" />
          <span>{tour.duration_days} Days / {tour.duration_nights || tour.duration_days - 1} Nights</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {tour.destination?.name && (
            <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider flex items-center gap-1 mb-1.5">
              <MapPin className="w-3 h-3" /> {tour.destination.name}
            </span>
          )}
          <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-2 leading-snug">
            {tour.title}
          </h3>
          <p className="text-xs text-stone-400 mt-2 line-clamp-2 leading-relaxed">
            {tour.short_description || 'Embark on an unforgettable journey across Tanzania wild parks and stunning landscapes.'}
          </p>
        </div>

        {/* Footer info: Price & Action */}
        <div className="mt-5 pt-4 border-t border-stone-800 flex items-end justify-between">
          <div>
            <span className="text-[10px] text-stone-400 uppercase font-mono block">Starting From</span>
            <span className="text-xl font-extrabold text-amber-400">
              ${tour.price ? Number(tour.price).toLocaleString() : '1,250'}
            </span>
            <span className="text-xs text-stone-500"> / person</span>
          </div>

          <Link
            href={`/tours/${tour.slug}`}
            className="flex items-center gap-1.5 text-xs font-semibold text-stone-950 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 px-3.5 py-2 rounded-xl transition-all shadow-md group-hover:translate-x-0.5"
          >
            Explore <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
