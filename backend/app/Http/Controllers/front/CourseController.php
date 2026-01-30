<?php

namespace App\Http\Controllers\front;

use App\Models\Course;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CourseController extends Controller
{
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'title' => 'required|min:5'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 400,
                'errors' => $validator->errors()
            ], 400);
        }

        $course = new Course();
        $course->title = $request->title;
        $course->status = 0;
        $course->user_id = $request->user()->id;
        $course->save();

        return response()->json([
            'status' => 200,
            'message' => 'Course created successfully',
            'course_id' => $course->id // ⭐ VERY IMPORTANT
        ]);
    }

    public function show($id)
{
    $course = Course::find($id);

    if (!$course) {
        return response()->json([
            'status' => 404,
            'message' => 'Course not found'
        ], 404);
    }

    return response()->json([
        'status' => 200,
        'data' => $course
    ]);
}

public function update(Request $request, $id)
{
    $validator = Validator::make($request->all(), [
        'title' => 'required|min:5'
    ]);

    if ($validator->fails()) {
        return response()->json([
            'status' => 400,
            'errors' => $validator->errors()
        ], 400);
    }

    $course = Course::find($id);

    if (!$course) {
        return response()->json([
            'status' => 404,
            'message' => 'Course not found'
        ], 404);
    }

    $course->title = $request->title;
    $course->save();

    return response()->json([
        'status' => 200,
        'message' => 'Course updated successfully',
        'course_id' => $course->id // ⭐ VERY IMPORTANT

    ]);
}

}
