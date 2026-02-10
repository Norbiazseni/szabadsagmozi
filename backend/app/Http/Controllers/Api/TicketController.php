<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\Screening;
use App\Models\SeatBooking;
use App\Models\Seat;
use App\Models\TicketType;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class TicketController extends Controller
{
    /**
     * Reserve tickets for a screening
     */
    public function reserve(Request $request)
    {
        // Log the incoming request for debugging
        Log::info('Ticket reservation request:', [
            'all' => $request->all(),
            'input' => $request->input(),
            'json' => $request->json()->all(),
            'content' => $request->getContent(),
        ]);

        $validator = Validator::make($request->all(), [
            'screeningId' => 'required|exists:screenings,id',
            'tickets' => 'required|array|min:1',
            'tickets.*.screeningId' => 'sometimes|integer',
            'tickets.*.seatNumber' => 'required|string',
            'tickets.*.price' => 'required|numeric|min:0',
            'tickets.*.ticketType' => 'required|string',
            'customerName' => 'required|string|max:255',
            'customerEmail' => 'required|email|max:255',
        ]);

        if ($validator->fails()) {
            Log::error('Validation failed:', $validator->errors()->toArray());
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
            ], 422);
        }

        try {
            DB::beginTransaction();

            $screening = Screening::lockForUpdate()->find($request->screeningId);

            if (!$screening) {
                return response()->json([
                    'success' => false,
                    'message' => 'Screening not found',
                ], 404);
            }

            $quantity = count($request->tickets);

            if ($screening->available_seats < $quantity) {
                return response()->json([
                    'success' => false,
                    'message' => 'Not enough available seats',
                ], 400);
            }

            // Calculate total price
            $totalPrice = 0;
            foreach ($request->tickets as $ticket) {
                $totalPrice += $ticket['price'];
            }

            // Get or create default ticket type
            $ticketType = TicketType::where('name', 'LIKE', '%felnőtt%')->first();
            if (!$ticketType) {
                $ticketType = TicketType::first();
            }

            if (!$ticketType) {
                throw new \Exception('No ticket types available');
            }

            // Create booking
            $booking = Booking::create([
                'screening_id' => $request->screeningId,
                'ticket_type_id' => $ticketType->id,
                'customer_name' => $request->customerName,
                'customer_email' => $request->customerEmail,
                'customer_phone' => null,
                'quantity' => $quantity,
                'total_price' => $totalPrice,
                'status' => 'pending',
                'booking_reference' => strtoupper(Str::random(8)),
            ]);

            // Book seats
            foreach ($request->tickets as $ticket) {
                // Parse seat label like "A1" into row_number and seat_number
                $seatLabel = $ticket['seatNumber'];
                $rowLetter = substr($seatLabel, 0, 1); //Get first character (A, B, C, etc.)
                $seatNum = (int)substr($seatLabel, 1); // Get remaining numbers
                
                // Convert letter to row number (A=1, B=2, etc.)
                $rowNumber = ord(strtoupper($rowLetter)) - ord('A') + 1;
                
                $seat = Seat::where('room', $screening->room)
                    ->where('row_number', $rowNumber)
                    ->where('seat_number', $seatNum)
                    ->first();
                
                if ($seat) {
                    SeatBooking::create([
                        'booking_id' => $booking->id,
                        'seat_id' => $seat->id,
                        'screening_id' => $request->screeningId,
                    ]);
                }
            }

            // Update available seats
            $screening->decrement('available_seats', $quantity);

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Tickets successfully reserved',
                'data' => [
                    'booking' => $booking->load(['screening.film', 'ticketType']),
                    'bookingReference' => $booking->booking_reference,
                ],
            ], 201);

        } catch (\Exception $e) {
            DB::rollBack();
            
            Log::error('Ticket reservation exception:', [
                'message' => $e->getMessage(),
                'file' => $e->getFile(),
                'line' => $e->getLine(),
                'trace' => $e->getTraceAsString(),
            ]);
            
            return response()->json([
                'success' => false,
                'message' => 'Ticket reservation failed: ' . $e->getMessage(),
                'debug' => [
                    'file' => $e->getFile(),
                    'line' => $e->getLine(),
                ],
            ], 500);
        }
    }

    /**
     * Get ticket prices
     */
    public function prices()
    {
        $ticketTypes = TicketType::all();

        return response()->json([
            'success' => true,
            'data' => $ticketTypes,
        ]);
    }
}
