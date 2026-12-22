import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Tour } from '@/types';
import BookingButton from '@/components/BookingButton';
import { Clock, Star, MapPin, CheckCircle, XCircle, ArrowLeft, Sparkles, Award } from 'lucide-react';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api/v1';

async function fetchTour(slug: string): Promise<{ data: Tour } | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/tours/${slug}`, {
      next: { revalidate: 60 }, // Revalidate cache every 60 seconds (ISR)
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    // Fallback data if backend is offline during build/dev
    if (slug.includes('migration') || slug.includes('7-day')) {
      return {
        data: {
          id: 1,
          title: '7-Day Great Wildebeest Migration & Big Five Safari',
          slug: '7-day-great-wildebeest-migration-safari',
          short_description: 'Witness the Great Migration across Serengeti plains and explore Ngorongoro Crater floor with luxury 4x4 Land Cruisers and expert native guides.',
          description: 'Embark on a once-in-a-lifetime 7-day luxury wilderness expedition across Tanzania iconic northern safari circuit. Experience Tarangire national park elephants, the infinite golden Serengeti plains during wildebeest migration season, and descend 600 meters into the UNESCO-listed Ngorongoro Crater for extraordinary Big Five game viewing.',
          price: 2450,
          duration_days: 7,
          duration_nights: 6,
          is_featured: true,
          rating: 4.9,
          number_of_reviews: 28,
          featured_image_url: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=1200',
          destination: { id: 1, name: 'Serengeti & Ngorongoro', slug: 'serengeti', country: 'Tanzania' },
          highlights: [
            'Full day game drives in Central and Northern Serengeti National Park',
            'Descend into the Ngorongoro Crater for a chance to spot rare Black Rhinos',
            'Explore Tarangire giant baobab trees and large elephant herds',
            'Travel in customized 4x4 pop-up roof safari Land Cruisers with Wi-Fi & fridge',
            'Stay in luxury tented safari camps under African starry skies',
          ],
          inclusions: [
            'All national park & crater entrance fees',
            'Private 4x4 Safari Land Cruiser with unlimited mileage',
            'Professional English-speaking native safari driver/guide',
            'Full board accommodation (Breakfast, Lunch, Dinner)',
            'Unlimited bottled drinking water during game drives',
            'Airport pickups and transfers',
          ],
          exclusions: [
            'International flights & Tanzania entry visa ($50-$100)',
            'Tips and gratuities for safari driver guide',
            'Travel insurance and personal items',
            'Optional Hot Air Balloon Safari in Serengeti ($550/person)',
          ],
        },
      };
    }
    return null;
  }
}

// 1. Dynamic SEO Metadata Generation
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const response = await fetchTour(slug);
  const tour = response?.data;

  if (!tour) {
    return {
      title: 'Safari Package Not Found | Twina Safaris',
      description: 'The requested Tanzania safari package could not be found.',
    };
  }

  const title = `${tour.title} | Twina Safaris Tanzania`;
  const description = tour.short_description || `Book ${tour.title} with Twina Safaris. ${tour.duration_days} days adventure starting from $${tour.price}.`;
  const imageUrl = tour.featured_image_url || tour.featured_image || 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=1200';
  const pageUrl = `https://twinasafaris.com/tours/${tour.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title,
      description,
      url: pageUrl,
      siteName: 'Twina Safaris',
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: tour.title,
        },
      ],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  };
}

// 2. Server Component Page Render
export default async function TourDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const response = await fetchTour(slug);
  const tour = response?.data;

  if (!tour) {
    notFound();
  }

  const imageUrl = tour.featured_image_url || tour.featured_image || 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=1200';

  // Schema.org TouristTrip JSON-LD for Search Engine Rich Results
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    'name': tour.title,
    'description': tour.short_description || tour.description,
    'touristType': ['Wildlife Enthusiasts', 'Adventure Seekers', 'Families'],
    'offers': {
      '@type': 'Offer',
      'price': tour.price,
      'priceCurrency': 'USD',
      'availability': 'https://schema.org/InStock',
      'validFrom': '2025-01-01',
    },
    'provider': {
      '@type': 'TravelAgency',
      'name': 'Twina Safaris',
      'url': 'https://twinasafaris.com',
    },
    'itinerary': {
      '@type': 'ItemList',
      'numberOfItems': tour.duration_days,
    },
  };

  return (
    <>
      {/* Schema.org Script */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="pb-20 space-y-12">
        {/* Header Banner */}
        <section className="relative h-[55vh] min-h-[400px] flex items-end bg-stone-950">
          <img
            src={imageUrl}
            alt={tour.title}
            className="absolute inset-0 w-full h-full object-cover filter brightness-[0.4]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/50 to-transparent" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 w-full space-y-4">
            <Link href="/tours" className="inline-flex items-center gap-1.5 text-xs text-amber-400 hover:text-amber-300 font-mono">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to All Packages
            </Link>

            <div className="flex flex-wrap items-center gap-3">
              {tour.destination?.name && (
                <span className="bg-amber-500/20 text-amber-400 border border-amber-500/40 text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> {tour.destination.name}
                </span>
              )}
              <span className="bg-stone-900/90 text-stone-200 text-xs font-medium px-3 py-1 rounded-full border border-stone-700 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-amber-400" /> {tour.duration_days} Days / {tour.duration_nights || tour.duration_days - 1} Nights
              </span>
              <span className="bg-stone-900/90 text-amber-400 text-xs font-semibold px-3 py-1 rounded-full border border-amber-500/30 flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-400" /> {tour.rating || 4.9} ({tour.number_of_reviews || 24} reviews)
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
              {tour.title}
            </h1>
          </div>
        </section>

        {/* Main Content Layout */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* Left Column: Details & Itinerary */}
          <div className="lg:col-span-2 space-y-10">

            {/* Overview */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white border-b border-stone-800 pb-3">Safari Overview</h2>
              <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
                {tour.description || tour.short_description}
              </p>
            </div>

            {/* Highlights */}
            {tour.highlights && tour.highlights.length > 0 && (
              <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 space-y-4">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-500" /> Safari Highlights
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-stone-300">
                  {tour.highlights.map((item: string, i: number) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Inclusions & Exclusions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-stone-900/60 border border-emerald-900/40 rounded-2xl p-5 space-y-3">
                <h4 className="font-bold text-emerald-400 text-base flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" /> What Is Included
                </h4>
                <ul className="space-y-2 text-xs text-stone-300">
                  {(tour.inclusions || [
                    'Park fees & crater service fees',
                    'Private 4x4 Land Cruiser safari jeep',
                    'Expert English-speaking guide',
                    'All meals on safari (Full board)',
                  ]).map((inc: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-500 font-bold">•</span>
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-stone-900/60 border border-red-900/40 rounded-2xl p-5 space-y-3">
                <h4 className="font-bold text-red-400 text-base flex items-center gap-2">
                  <XCircle className="w-5 h-5" /> What Is Excluded
                </h4>
                <ul className="space-y-2 text-xs text-stone-300">
                  {(tour.exclusions || [
                    'International flight tickets',
                    'Tanzania tourist visa',
                    'Tips for driver guide',
                    'Travel insurance',
                  ]).map((exc: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-red-500 font-bold">•</span>
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>

          {/* Right Column: Sticky Booking & Price Sidebar */}
          <div className="space-y-6">
            <div className="sticky top-28 bg-stone-900 border border-amber-600/40 rounded-2xl p-6 shadow-2xl space-y-6">
              <div>
                <span className="text-xs font-mono text-stone-400 uppercase tracking-widest block">Price Starting From</span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-3xl font-black text-amber-400">
                    ${Number(tour.price).toLocaleString()}
                  </span>
                  <span className="text-xs text-stone-400">/ per person</span>
                </div>
                <p className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5" /> No Booking Fees • Tailor-Made Flexible
                </p>
              </div>

              <div className="space-y-3 pt-2 border-t border-stone-800">
                <BookingButton
                  tourTitle={tour.title}
                  tourId={tour.id}
                  price={tour.price}
                />
                <p className="text-center text-xs text-stone-400">
                  Need customized dates or hotel upgrades? Our team will adjust this trip for free.
                </p>
              </div>

              <div className="pt-4 border-t border-stone-800 space-y-2 text-xs text-stone-300">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-500" /> Guaranteed Daily Departures
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-amber-500" /> Private 4x4 Land Cruiser Included
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
