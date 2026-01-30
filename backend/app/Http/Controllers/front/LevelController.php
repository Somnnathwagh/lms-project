<?php

namespace App\Http\Controllers\front;

use App\Http\Controllers\Controller;
use App\Models\Level;
use Illuminate\Http\Request;

class LevelController extends Controller
{
    public function index()
    {
        $levels = Level::select('id', 'level_name')
            ->where('status',1)
            ->orderBy('id','asc')
            ->get();

        return response()->json([
            'status' => 200,
            'data' => $levels
        ]);
    }
}
