<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\TicketType;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TicketTypeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $ticketTypes = TicketType::where('is_active', true)->get();

        return response()->json([
            'success' => true,
            'data' => $ticketTypes,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price_2d' => 'required|integer|min:0',
            'price_3d' => 'nullable|integer|min:0',
            'is_active' => 'boolean',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors(),
            ], 422);
        }

        $ticketType = TicketType::create($request->all());

        return response()->json([
            'success' => true,
            'message' => 'Ticket type successfully created',
            'data' => $ticketType,
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $ticketType = TicketType::find($id);

        if (!$ticketType) {
            return response()->json([
                'success' => false,
                'message' => 'Ticket type not found',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $ticketType,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $ticketType = TicketType::find($id);

        if (!$ticketType) {
            return response()->json([
                'success' => false,
                'message' => 'Ticket type not found',
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'name' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'price_2d' => 'sometimes|required|integer|min:0',
            'price_3d' => 'nullable|integer|min:0',
            'is_active' => 'boolean',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors(),
            ], 422);
        }

        $ticketType->update($request->all());

        return response()->json([
            'success' => true,
            'message' => 'Ticket type successfully updated',
            'data' => $ticketType,
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $ticketType = TicketType::find($id);

        if (!$ticketType) {
            return response()->json([
                'success' => false,
                'message' => 'Ticket type not found',
            ], 404);
        }

        $ticketType->delete();

        return response()->json([
            'success' => true,
            'message' => 'Ticket type successfully deleted',
        ]);
    }
}
