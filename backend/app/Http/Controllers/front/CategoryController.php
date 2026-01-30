<?php

namespace App\Http\Controllers\front;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    // 🔹 Get all active categories
    public function index()
    {
        $categories = Category::where('status', 1)
            ->select('id', 'category_name')
            ->orderBy('category_name', 'ASC')
            ->get();

        return response()->json([
            'status' => 200,
            'data' => $categories
        ]);
    }
}
