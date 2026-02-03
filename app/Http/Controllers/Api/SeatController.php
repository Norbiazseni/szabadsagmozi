<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Seat;
use App\Models\SeatBooking;
use App\Models\Screening;
use Illuminate\Http\Request;

class SeatController extends Controller
{
    /**
     * Get all seats with their availability status for a specific screening
     */
    public function getSeatsForScreening($screeningId)
    {
        $screening = Screening::find($screeningId);

        if (!$screening) {
            return response()->json([
                'success' => false,
                'message' => 'Screening not found',
            ], 404);
        }

        // Get all seats for the room
        $seats = Seat::where('room', $screening->room)
            ->where('is_available', true)
            ->orderBy('row_number')
            ->orderBy('seat_number')
            ->get();

        // Get booked seat IDs for this screening
        $bookedSeatIds = SeatBooking::where('screening_id', $screeningId)
            ->pluck('seat_id')
            ->toArray();

        // Add booking status to each seat
        $seatsWithStatus = $seats->map(function ($seat) use ($bookedSeatIds) {
            return [
                'id' => $seat->id,
                'room' => $seat->room,
                'row_number' => $seat->row_number,
                'seat_number' => $seat->seat_number,
                'seat_type' => $seat->seat_type,
                'is_booked' => in_array($seat->id, $bookedSeatIds),
            ];
        });

        // Group by rows
        $seatsByRow = $seatsWithStatus->groupBy('row_number');

        return response()->json([
            'success' => true,
            'data' => [
                'screening_id' => $screeningId,
                'room' => $screening->room,
                'seats_by_row' => $seatsByRow,
                'seats' => $seatsWithStatus,
            ],
        ]);
    }

    /**
     * Get all available seats for a specific screening
     */
    public function getAvailableSeats($screeningId)
    {
        $screening = Screening::find($screeningId);

        if (!$screening) {
            return response()->json([
                'success' => false,
                'message' => 'Screening not found',
            ], 404);
        }

        $bookedSeatIds = SeatBooking::where('screening_id', $screeningId)
            ->pluck('seat_id')
            ->toArray();

        $availableSeats = Seat::where('room', $screening->room)
            ->where('is_available', true)
            ->whereNotIn('id', $bookedSeatIds)
            ->orderBy('row_number')
            ->orderBy('seat_number')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $availableSeats,
        ]);
    }

    /**
     * Book specific seats for a screening
     */
    public function bookSeats(Request $request)
    {
        $request->validate([
            'screening_id' => 'required|exists:screenings,id',
            'booking_id' => 'required|exists:bookings,id',
            'seat_ids' => 'required|array|min:1',
            'seat_ids.*' => 'required|exists:seats,id',
        ]);

        $screeningId = $request->screening_id;
        $bookingId = $request->booking_id;
        $seatIds = $request->seat_ids;

        // Check if any seats are already booked
        $alreadyBooked = SeatBooking::where('screening_id', $screeningId)
            ->whereIn('seat_id', $seatIds)
            ->exists();

        if ($alreadyBooked) {
            return response()->json([
                'success' => false,
                'message' => 'One or more seats are already booked',
            ], 422);
        }

        // Book the seats
        $seatBookings = [];
        foreach ($seatIds as $seatId) {
            $seatBookings[] = SeatBooking::create([
                'booking_id' => $bookingId,
                'seat_id' => $seatId,
                'screening_id' => $screeningId,
            ]);
        }

        return response()->json([
            'success' => true,
            'message' => 'Seats booked successfully',
            'data' => $seatBookings,
        ], 201);
    }
}
