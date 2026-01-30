<?php

// use App\Http\Controllers\front\AccountController;
// use App\Http\Controllers\front\CourseController;

// use Illuminate\Support\Facades\Route;

// Route::post('/register', [AccountController::class, 'register']);

// Route::post('/login', [AccountController::class, 'authenticate']);

// Route::group(['middleware' => ['auth:sanctum']], function () {
//     Route::post('/courses', [CourseController::class, 'store']);
// });


use App\Http\Controllers\front\AccountController;
use App\Http\Controllers\front\CourseController;
use App\Http\Controllers\front\CategoryController;
use App\Http\Controllers\front\LevelController;



use Illuminate\Support\Facades\Route;

Route::post('/register', [AccountController::class, 'register']);
Route::post('/login', [AccountController::class, 'authenticate']);

Route::middleware('auth:sanctum')->group(function () {
Route::post('/courses', [CourseController::class, 'store']);

Route::get('/courses/{id}', [CourseController::class, 'show']);
Route::put('/courses/{id}', [CourseController::class, 'update']);
Route::get('/categories',[CategoryController::class,'index']);
Route::get('/levels', [LevelController::class, 'index']);

});

