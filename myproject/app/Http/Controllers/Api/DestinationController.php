<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Destination;
use Illuminate\Http\JsonResponse;

class DestinationController extends Controller
{
    public function index(): JsonResponse
    {
        $destinations = Destination::where('is_active', true)
            ->withCount(['tours' => function ($q) {
                $q->where('is_published', true);
            }])
            ->orderBy('sort_order', 'asc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $destinations,
        ]);
    }

    public function show(string $slug): JsonResponse
    {
        $destination = Destination::where('slug', $slug)
            ->where('is_active', true)
            ->with(['tours' => function ($q) {
                $q->where('is_published', true)->with('category');
            }])
            ->first();

        if (! $destination) {
            return response()->json([
                'success' => false,
                'message' => 'Destination not found',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $destination,
        ]);
    }
}
