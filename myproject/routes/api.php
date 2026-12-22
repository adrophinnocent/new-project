<?php

use App\Http\Controllers\Api\DestinationController;
use App\Http\Controllers\Api\InquiryController;
use App\Http\Controllers\Api\SettingsController;
use App\Http\Controllers\Api\TourController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes for Decoupled / Next.js Frontend
|--------------------------------------------------------------------------
*/

Route::prefix('v1')->group(function () {
    // Site Info & Settings
    Route::get('/settings', [SettingsController::class, 'siteInfo']);
    Route::get('/categories', [SettingsController::class, 'categories']);
    Route::get('/reviews', [SettingsController::class, 'reviews']);
    Route::get('/faqs', [SettingsController::class, 'faqs']);

    // Tours
    Route::get('/tours', [TourController::class, 'index']);
    Route::get('/tours/featured', [TourController::class, 'featured']);
    Route::get('/tours/{slug}', [TourController::class, 'show']);

    // Destinations
    Route::get('/destinations', [DestinationController::class, 'index']);
    Route::get('/destinations/{slug}', [DestinationController::class, 'show']);

    // Blog Posts
    Route::get('/blogs', [\App\Http\Controllers\Api\BlogController::class, 'index']);
    Route::get('/blogs/{slug}', [\App\Http\Controllers\Api\BlogController::class, 'show']);

    // Forms & Submissions
    Route::post('/inquiries', [InquiryController::class, 'tourInquiry']);
    Route::post('/contact', [InquiryController::class, 'contact']);
    Route::post('/bookings', [InquiryController::class, 'booking']);
});
