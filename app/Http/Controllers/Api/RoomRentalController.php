<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\RoomRental;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RoomRentalController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = RoomRental::query();

        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        $rentals = $query->latest()->get();

        return response()->json([
            'success' => true,
            'data' => $rentals,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'customer_name' => 'required|string|max:255',
            'customer_email' => 'required|email|max:255',
            'customer_phone' => 'required|string|max:20',
            'event_description' => 'nullable|string',
            'preferred_date' => 'nullable|date|after:today',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors(),
            ], 422);
        }

        $rental = RoomRental::create($request->all());

        return response()->json([
            'success' => true,
            'message' => 'Room rental request successfully submitted',
            'data' => $rental,
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $rental = RoomRental::find($id);

        if (!$rental) {
            return response()->json([
                'success' => false,
                'message' => 'Room rental not found',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $rental,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $rental = RoomRental::find($id);

        if (!$rental) {
            return response()->json([
                'success' => false,
                'message' => 'Room rental not found',
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'customer_name' => 'sometimes|required|string|max:255',
            'customer_email' => 'sometimes|required|email|max:255',
            'customer_phone' => 'sometimes|required|string|max:20',
            'event_description' => 'nullable|string',
            'preferred_date' => 'nullable|date',
            'status' => 'sometimes|in:pending,confirmed,cancelled',
            'admin_notes' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors(),
            ], 422);
        }

        $rental->update($request->all());

        return response()->json([
            'success' => true,
            'message' => 'Room rental successfully updated',
            'data' => $rental,
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $rental = RoomRental::find($id);

        if (!$rental) {
            return response()->json([
                'success' => false,
                'message' => 'Room rental not found',
            ], 404);
        }

        $rental->delete();

        return response()->json([
            'success' => true,
            'message' => 'Room rental successfully deleted',
        ]);
    }
}
