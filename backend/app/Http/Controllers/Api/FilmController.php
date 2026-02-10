<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Film;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class FilmController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Film::with('screenings')
            ->where('is_active', true);

        if ($request->has('is_premiere')) {
            $query->where('is_premiere', $request->boolean('is_premiere'));
        }

        if ($request->has('genre')) {
            $query->where('genre', $request->genre);
        }

        $films = $query->latest('release_date')->get();

        return response()->json([
            'success' => true,
            'data' => $films,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'director' => 'nullable|string|max:255',
            'genre' => 'nullable|string|max:255',
            'duration' => 'required|integer|min:1',
            'age_rating' => 'nullable|integer|min:0',
            'poster_image' => 'nullable|string',
            'trailer_url' => 'nullable|url',
            'is_premiere' => 'boolean',
            'is_active' => 'boolean',
            'release_date' => 'nullable|date',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors(),
            ], 422);
        }

        $film = Film::create($request->all());

        return response()->json([
            'success' => true,
            'message' => 'Film successfully created',
            'data' => $film,
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $film = Film::with(['screenings' => function ($query) {
            $query->where('is_active', true)
                  ->where('screening_time', '>=', now())
                  ->orderBy('screening_time');
        }])->find($id);

        if (!$film) {
            return response()->json([
                'success' => false,
                'message' => 'Film not found',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $film,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $film = Film::find($id);

        if (!$film) {
            return response()->json([
                'success' => false,
                'message' => 'Film not found',
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'title' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'director' => 'nullable|string|max:255',
            'genre' => 'nullable|string|max:255',
            'duration' => 'sometimes|required|integer|min:1',
            'age_rating' => 'nullable|integer|min:0',
            'poster_image' => 'nullable|string',
            'trailer_url' => 'nullable|url',
            'is_premiere' => 'boolean',
            'is_active' => 'boolean',
            'release_date' => 'nullable|date',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors(),
            ], 422);
        }

        $film->update($request->all());

        return response()->json([
            'success' => true,
            'message' => 'Film successfully updated',
            'data' => $film,
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $film = Film::find($id);

        if (!$film) {
            return response()->json([
                'success' => false,
                'message' => 'Film not found',
            ], 404);
        }

        $film->delete();

        return response()->json([
            'success' => true,
            'message' => 'Film successfully deleted',
        ]);
    }
}
