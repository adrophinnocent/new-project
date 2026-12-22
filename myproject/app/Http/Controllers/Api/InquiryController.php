<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\Contact;
use App\Models\TourInquiry;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class InquiryController extends Controller
{
    /**
     * Store tour inquiry from frontend
     */
    public function tourInquiry(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'tour_id' => 'nullable|exists:tours,id',
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:50',
            'message' => 'required|string',
        ]);

        $inquiry = TourInquiry::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Thank you for your inquiry! Our safari experts will get back to you shortly.',
            'data' => $inquiry,
        ], 201);
    }

    /**
     * Store general contact form submission
     */
    public function contact(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:50',
            'subject' => 'nullable|string|max:255',
            'message' => 'required|string',
        ]);

        $contact = Contact::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Your message has been sent successfully. We will reply soon!',
            'data' => $contact,
        ], 201);
    }

    /**
     * Store booking request
     */
    public function booking(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'tour_id' => 'required|exists:tours,id',
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'required|string|max:50',
            'country' => 'nullable|string|max:100',
            'travelers_adults' => 'required|integer|min:1',
            'travelers_children' => 'nullable|integer|min:0',
            'travel_date' => 'required|date',
            'special_requests' => 'nullable|string',
        ]);

        $booking = new Booking();
        $booking->fill($validated);
        $booking->booking_reference = 'TS-' . strtoupper(Str::random(6));
        $booking->token = Str::random(32);
        $booking->status = Booking::STATUS_PENDING;
        $booking->payment_status = Booking::PAYMENT_UNPAID;
        $booking->adults = $validated['travelers_adults'];
        $booking->children = $validated['travelers_children'] ?? 0;
        $booking->travel_date = $validated['travel_date'];
        $booking->notes = $validated['special_requests'] ?? null;
        $booking->save();

        return response()->json([
            'success' => true,
            'message' => 'Booking request received! Your reference number is ' . $booking->booking_reference,
            'data' => [
                'booking_reference' => $booking->booking_reference,
                'status' => $booking->status,
            ],
        ], 201);
    }
}
