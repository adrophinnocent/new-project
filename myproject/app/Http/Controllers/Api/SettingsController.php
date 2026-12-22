<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Faq;
use App\Models\Review;
use App\Models\Setting;
use Illuminate\Http\JsonResponse;

class SettingsController extends Controller
{
    /**
     * Public site settings & metadata directly from Laravel Setting model
     */
    public function siteInfo(): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => [
                'site_name' => Setting::get('site_name', 'Twina Safaris'),
                'contact_email' => Setting::publicEmail(),
                'contact_phone' => Setting::get('site_phone', '+255 795 482 197'),
                'whatsapp' => Setting::get('whatsapp_number', Setting::get('site_phone', '+255 795 482 197')),
                'location' => Setting::get('site_address', 'Moshi & Arusha, Tanzania'),
                'established_year' => Setting::get('established_year', '2010'),
                'facebook_url' => Setting::get('facebook_url', 'https://www.facebook.com/twinasafaris'),
                'instagram_url' => Setting::get('instagram_url', 'https://www.instagram.com/twinasafaris'),
                'tiktok_url' => Setting::get('tiktok_url', 'https://www.tiktok.com/@twinasafaris3'),
                'logo_url' => Setting::get('logo') ? asset('storage/' . Setting::get('logo')) : null,
                'currencies' => ['USD', 'EUR', 'GBP', 'TZS'],
            ],
        ]);
    }

    /**
     * List categories
     */
    public function categories(): JsonResponse
    {
        $categories = Category::where('is_active', true)
            ->withCount(['tours' => function ($q) {
                $q->where('is_published', true);
            }])
            ->orderBy('sort_order', 'asc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $categories,
        ]);
    }

    /**
     * List approved customer reviews / testimonials
     */
    public function reviews(): JsonResponse
    {
        $reviews = Review::where('is_approved', true)
            ->with(['tour:id,title,slug'])
            ->orderBy('rating', 'desc')
            ->orderBy('id', 'desc')
            ->limit(10)
            ->get();

        return response()->json([
            'success' => true,
            'data' => $reviews,
        ]);
    }

    /**
     * List FAQs
     */
    public function faqs(): JsonResponse
    {
        $faqs = Faq::where('is_published', true)
            ->orderBy('sort_order', 'asc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $faqs,
        ]);
    }
}
