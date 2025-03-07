<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\SolutionsEntryController;
use App\Http\Controllers\EventEntryController;
use App\Http\Controllers\GolfEntryController;
use App\Http\Controllers\GolfSkillsEntryController;
use App\Http\Controllers\HealthEntryController;
use App\Http\Controllers\OlympicEntryController;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/




// Route::post('/tokens/create', function (Request $request) {
//     $token = $request->user()->createToken($request->token_name);

//     return ['token' => $token->plainTextToken];
// });

Route::get('/golfskills-leaderboard/{version?}', [GolfSkillsEntryController::class, 'index']);
Route::post('/golfskills-leaderboard/{version?}', [GolfSkillsEntryController::class, 'store']);
Route::get('/health-leaderboard/{version?}', [HealthEntryController::class, 'index']);
Route::post('/health-leaderboard/{version?}', [HealthEntryController::class, 'store']);
Route::get('/solutions-leaderboard/{version?}', [SolutionsEntryController::class, 'index']);
Route::post('/solutions-leaderboard/{version?}', [SolutionsEntryController::class, 'store']);
Route::get('/event-leaderboard/{version?}', [EventEntryController::class, 'index']);
Route::post('/event-leaderboard/{version?}', [EventEntryController::class, 'store']);
Route::get('/golf-event/{version?}', [GolfEntryController::class, 'index']);
Route::post('/golf-event/{version?}', [GolfEntryController::class, 'store']);
Route::get('/olympics-2024/{version?}', [OlympicEntryController::class, 'index']);
Route::post('/olympics-2024/{version?}', [OlympicEntryController::class, 'store']);
// Route::post('/event-leaderboard', [EventEntryController::class, 'store']);
Route::get('/', function (){
    return view('welcome');
});
