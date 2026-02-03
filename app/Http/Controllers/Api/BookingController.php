<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\Screening;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\DB;

class BookingController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Booking::with(['screening.film', 'ticketType']);

        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        if ($request->has('booking_reference')) {
            $query->where('booking_reference', $request->booking_reference);
        }

        $bookings = $query->latest()->get();

        return response()->json([
            'success' => true,
            'data' => $bookings,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'screening_id' => 'required|exists:screenings,id',
            'ticket_type_id' => 'required|exists:ticket_types,id',
            'customer_name' => 'required|string|max:255',
            'customer_email' => 'required|email|max:255',
            'customer_phone' => 'nullable|string|max:20',
            'quantity' => 'required|integer|min:1',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors(),
            ], 422);
        }

        try {
            DB::beginTransaction();

            $screening = Screening::lockForUpdate()->find($request->screening_id);

            if (!$screening) {
                return response()->json([
                    'success' => false,
                    'message' => 'Screening not found',
                ], 404);
            }

            if ($screening->available_seats < $request->quantity) {
                return response()->json([
                    'success' => false,
                    'message' => 'Not enough available seats',
                ], 400);
            }

            $ticketType = $screening->film->screenings()
                ->where('id', $screening->id)
                ->first();
            
            $price = $screening->format === '3D' 
                ? $request->ticket_type->price_3d 
                : $request->ticket_type->price_2d;

            $booking = Booking::create([
                'screening_id' => $request->screening_id,
                'ticket_type_id' => $request->ticket_type_id,
                'customer_name' => $request->customer_name,
                'customer_email' => $request->customer_email,
                'customer_phone' => $request->customer_phone,
                'quantity' => $request->quantity,
                'total_price' => $price * $request->quantity,
                'status' => 'pending',
            ]);

            $screening->decrement('available_seats', $request->quantity);

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Booking successfully created',
                'data' => $booking->load(['screening.film', 'ticketType']),
            ], 201);

        } catch (\Exception $e) {
            DB::rollBack();
            
            return response()->json([
                'success' => false,
                'message' => 'Booking failed: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $booking = Booking::with(['screening.film', 'ticketType'])->find($id);

        if (!$booking) {
            return response()->json([
                'success' => false,
                'message' => 'Booking not found',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $booking,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $booking = Booking::find($id);

        if (!$booking) {
            return response()->json([
                'success' => false,
                'message' => 'Booking not found',
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'status' => 'sometimes|required|in:pending,confirmed,cancelled',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors(),
            ], 422);
        }

        if ($request->has('status') && $request->status === 'confirmed' && $booking->status !== 'confirmed') {
            $booking->confirmed_at = now();
        }

        if ($request->has('status') && $request->status === 'cancelled' && $booking->status !== 'cancelled') {
            $screening = $booking->screening;
            $screening->increment('available_seats', $booking->quantity);
        }

        $booking->update($request->only('status'));

        return response()->json([
            'success' => true,
            'message' => 'Booking successfully updated',
            'data' => $booking->load(['screening.film', 'ticketType']),
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $booking = Booking::find($id);

        if (!$booking) {
            return response()->json([
                'success' => false,
                'message' => 'Booking not found',
            ], 404);
        }

        if ($booking->status !== 'cancelled') {
            $screening = $booking->screening;
            $screening->increment('available_seats', $booking->quantity);
        }

        $booking->delete();

        return response()->json([
            'success' => true,
            'message' => 'Booking successfully deleted',
        ]);
    }

    /**
     * Get booking by reference code
     */
    public function getByReference(string $reference)
    {
        $booking = Booking::with(['screening.film', 'ticketType'])
            ->where('booking_reference', strtoupper($reference))
            ->first();

        if (!$booking) {
            return response()->json([
                'success' => false,
                'message' => 'Booking not found',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $booking,
        ]);
    }
}
