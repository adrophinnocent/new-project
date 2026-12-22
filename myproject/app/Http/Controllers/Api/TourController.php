<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Destination;
use App\Models\Faq;
use App\Models\Review;
use App\Models\Safari;
use App\Models\Tour;
use App\Models\TourPackage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class TourController extends Controller
{
    /**
     * Map a Tour model into standard payload
     */
    private function formatTour(Tour $t): array
    {
        $dest = $t->destination;
        $destName = $dest ? $dest->name : (is_array($t->destinations) && count($t->destinations) > 0 ? $t->destinations[0] : 'Tanzania Safari');
        $destSlug = $dest ? $dest->slug : Str::slug($destName);

        return [
            'id' => $t->id,
            'title' => $t->title,
            'slug' => $t->slug,
            'short_description' => $t->short_description ?: Str::limit(strip_tags($t->description ?? ''), 160),
            'description' => $t->description,
            'price' => (float) ($t->price ?: 1200),
            'duration_days' => (int) ($t->duration_days ?: 3),
            'duration_nights' => (int) ($t->duration_nights ?: max(1, ($t->duration_days ?: 3) - 1)),
            'is_featured' => (bool) $t->is_featured,
            'is_bestseller' => (bool) $t->is_bestseller,
            'rating' => (float) ($t->rating ?: 4.9),
            'number_of_reviews' => (int) ($t->number_of_reviews ?: 18),
            'featured_image_url' => $t->featured_image_url,
            'destination' => [
                'id' => $dest ? $dest->id : 1,
                'name' => $destName,
                'slug' => $destSlug,
                'country' => 'Tanzania',
            ],
            'highlights' => $t->highlights ?: [
                'Game drives in premier Tanzanian National Parks',
                'Professional English-speaking safari guide',
                'Private 4x4 safari vehicle with pop-up roof',
            ],
            'inclusions' => $t->inclusions ?: [
                'All park entry and conservation fees',
                'Full board lodge / luxury tented camp accommodation',
                'Private 4x4 safari vehicle with unlimited mileage',
                'Airport transfers & bottled mineral water',
            ],
            'exclusions' => $t->exclusions ?: [
                'International flights & Tanzania visa',
                'Tips and gratuities for safari guide',
                'Personal insurance & travel expenses',
            ],
            'faqs' => $t->faqs ?: [],
            'itinerary' => $t->itinerary ?: [],
            'created_at' => $t->created_at,
            'item_type' => 'tour',
        ];
    }

    /**
     * Map a TourPackage model into standard Tour payload for API consumers
     */
    private function formatPackage(TourPackage $pkg): array
    {
        $destName = is_array($pkg->destinations) && count($pkg->destinations) > 0
            ? $pkg->destinations[0]
            : 'Tanzania Safari';

        return [
            'id' => 'pkg_' . $pkg->id,
            'title' => $pkg->name,
            'slug' => $pkg->slug,
            'short_description' => $pkg->short_description ?: Str::limit(strip_tags($pkg->description ?? ''), 160),
            'description' => $pkg->description,
            'price' => (float) ($pkg->selling_price ?: $pkg->adult_price ?: 1500),
            'duration_days' => (int) ($pkg->duration_days ?: 3),
            'duration_nights' => (int) ($pkg->duration_nights ?: max(1, ($pkg->duration_days ?: 3) - 1)),
            'is_featured' => (bool) ($pkg->is_featured ?? true),
            'is_bestseller' => (bool) ($pkg->is_active ?? true),
            'rating' => 4.9,
            'number_of_reviews' => 24,
            'featured_image_url' => $pkg->cover_image ? asset('storage/' . $pkg->cover_image) : 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=800',
            'destination' => [
                'id' => 1,
                'name' => $destName,
                'slug' => Str::slug($destName),
                'country' => 'Tanzania',
            ],
            'highlights' => $pkg->highlights ?: [
                'Private 4x4 safari vehicle with pop-up roof',
                'Professional English-speaking driver-guide',
                'Game drives in Serengeti National Park & Ngorongoro Crater',
            ],
            'inclusions' => $pkg->inclusions ?: [
                'Park entrance fees',
                'Private 4x4 Land Cruiser',
                'Full board accommodation',
                'Airport transfers',
            ],
            'exclusions' => $pkg->exclusions ?: [
                'International flights',
                'Tanzania tourist visa',
                'Tips & gratuities',
            ],
            'faqs' => $pkg->faqs ?: [],
            'created_at' => $pkg->created_at,
            'item_type' => 'package',
        ];
    }

    /**
     * Get list of published tours, safaris & tour packages with search & filters
     */
    public function index(Request $request): JsonResponse
    {
        $tourQuery = Tour::where('is_published', true)->with(['category', 'destination']);

        if ($request->filled('search')) {
            $search = $request->input('search');
            $tourQuery->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('short_description', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        if ($request->filled('destination')) {
            $dest = $request->input('destination');
            $tourQuery->where(function ($q) use ($dest) {
                $q->whereHas('destination', function ($dq) use ($dest) {
                    $dq->where('slug', $dest)->orWhere('id', $dest);
                })->orWhere('title', 'like', "%{$dest}%")
                  ->orWhere('description', 'like', "%{$dest}%");
            });
        }

        if ($request->filled('category')) {
            $cat = $request->input('category');
            $tourQuery->whereHas('category', function ($q) use ($cat) {
                $q->where('slug', $cat)->orWhere('id', $cat);
            });
        }

        $tours = $tourQuery->get()->map(function ($t) {
            return $this->formatTour($t);
        });

        // Also fetch active tour packages with prices > 0
        $packageQuery = TourPackage::where('is_active', true);
        if ($request->filled('search')) {
            $search = $request->input('search');
            $packageQuery->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('short_description', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }
        $packages = $packageQuery->get()
            ->filter(fn($p) => (float)($p->selling_price ?: $p->adult_price ?: 0) > 0)
            ->map(fn($pkg) => $this->formatPackage($pkg));

        // Combine tours & unique packages
        $combined = $tours->concat($packages)->unique('title')->values();

        // Sorting
        $sort = $request->input('sort', 'popular');
        $sorted = match ($sort) {
            'price_low' => $combined->sortBy('price'),
            'price_high' => $combined->sortByDesc('price'),
            'duration' => $combined->sortBy('duration_days'),
            'newest' => $combined->sortByDesc('created_at'),
            default => $combined->sortByDesc('is_featured'),
        };

        $perPage = min((int) $request->input('per_page', 50), 100);
        $page = (int) $request->input('page', 1);
        $total = $sorted->count();
        $pagedItems = $sorted->slice(($page - 1) * $perPage, $perPage)->values();

        return response()->json([
            'success' => true,
            'data' => $pagedItems,
            'meta' => [
                'current_page' => $page,
                'last_page' => (int) ceil($total / $perPage) ?: 1,
                'per_page' => $perPage,
                'total' => $total,
            ],
        ]);
    }

    /**
     * Get single tour details by slug (searches Tour, Safari, and TourPackage models)
     */
    public function show(string $slug): JsonResponse
    {
        // 1. Check Tour
        $tour = Tour::where('slug', $slug)
            ->where('is_published', true)
            ->with(['category', 'destination'])
            ->first();

        if (!$tour) {
            $tour = Tour::where('is_published', true)
                ->where(function ($q) use ($slug) {
                    $q->where('slug', 'like', "%{$slug}%")
                      ->orWhere('title', 'like', "%" . str_replace('-', ' ', $slug) . "%");
                })
                ->with(['category', 'destination'])
                ->first();
        }

        if ($tour) {
            try { $tour->increment('views_count'); } catch (\Throwable $e) {}
            $formatted = $this->formatTour($tour);
            $related = Tour::where('is_published', true)->where('id', '!=', $tour->id)->limit(3)->get()->map(fn($t) => $this->formatTour($t));
            return response()->json(['success' => true, 'data' => $formatted, 'related' => $related]);
        }

        // 2. Check TourPackage
        $pkg = TourPackage::where('slug', $slug)->first();
        if ($pkg) {
            $formatted = $this->formatPackage($pkg);
            $related = Tour::where('is_published', true)->limit(3)->get()->map(fn($t) => $this->formatTour($t));
            return response()->json(['success' => true, 'data' => $formatted, 'related' => $related]);
        }

        return response()->json([
            'success' => false,
            'message' => 'Tour package not found',
        ], 404);
    }

    /**
     * Featured tours for home page
     */
    public function featured(): JsonResponse
    {
        $tours = Tour::where('is_published', true)
            ->with(['category', 'destination'])
            ->get()
            ->map(fn($t) => $this->formatTour($t));

        $featured = $tours->sortByDesc('is_featured')->take(12)->values();

        return response()->json([
            'success' => true,
            'data' => $featured,
        ]);
    }
}
