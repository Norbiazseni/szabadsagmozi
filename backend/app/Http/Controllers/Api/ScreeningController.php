<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Screening;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ScreeningController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Screening::with('film')
            ->where('is_active', true)
            ->where('screening_time', '>=', now());

        if ($request->has('film_id')) {
            $query->where('film_id', $request->film_id);
        }

        if ($request->has('date')) {
            $query->whereDate('screening_time', $request->date);
        }

        if ($request->has('format')) {
            $query->where('format', $request->format);
        }

        $screenings = $query->orderBy('screening_time')->get();

        return response()->json([
            'success' => true,
            'data' => $screenings,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'film_id' => 'required|exists:films,id',
            'screening_time' => 'required|date|after:now',
            'room' => 'nullable|string|max:255',
            'format' => 'nullable|string|max:255',
            'is_dubbed' => 'boolean',
            'total_seats' => 'required|integer|min:1',
            'is_active' => 'boolean',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors(),
            ], 422);
        }

        $data = $request->all();
        $data['available_seats'] = $data['total_seats'];

        $screening = Screening::create($data);

        return response()->json([
            'success' => true,
            'message' => 'Screening successfully created',
            'data' => $screening->load('film'),
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $screening = Screening::with('film')->find($id);

        if (!$screening) {
            return response()->json([
                'success' => false,
                'message' => 'Screening not found',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $screening,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $screening = Screening::find($id);

        if (!$screening) {
            return response()->json([
                'success' => false,
                'message' => 'Screening not found',
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'film_id' => 'sometimes|required|exists:films,id',
            'screening_time' => 'sometimes|required|date',
            'room' => 'nullable|string|max:255',
            'format' => 'nullable|string|max:255',
            'is_dubbed' => 'boolean',
            'available_seats' => 'sometimes|integer|min:0',
            'total_seats' => 'sometimes|required|integer|min:1',
            'is_active' => 'boolean',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors(),
            ], 422);
        }

        $screening->update($request->all());

        return response()->json([
            'success' => true,
            'message' => 'Screening successfully updated',
            'data' => $screening->load('film'),
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $screening = Screening::find($id);

        if (!$screening) {
            return response()->json([
                'success' => false,
                'message' => 'Screening not found',
            ], 404);
        }

        $screening->delete();

        return response()->json([
            'success' => true,
            'message' => 'Screening successfully deleted',
        ]);
    }

    /**
     * Get screenings by date
     */
    public function getByDate(string $date)
    {
        $screenings = Screening::with('film')
            ->where('is_active', true)
            ->whereDate('screening_time', $date)
            ->orderBy('screening_time')
            ->get();

        return response()->json([
            'success' => true,
            'data' => [
                'date' => $date,
                'screenings' => $screenings,
            ],
        ]);
    }
}
