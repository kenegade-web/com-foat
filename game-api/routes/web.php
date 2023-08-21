<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\SolutionsEntryController;
use App\Http\Controllers\EventEntryController;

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

Route::get('/solutions-leaderboard', [SolutionsEntryController::class, 'index']);
Route::post('/solutions-leaderboard/{version?}', [SolutionsEntryController::class, 'store']);
Route::get('/event-leaderboard/{version?}', [EventEntryController::class, 'index']);
Route::post('/event-leaderboard/{version?}', [EventEntryController::class, 'store']);
// Route::post('/event-leaderboard', [EventEntryController::class, 'store']);
Route::get('/', function (){
    return view('welcome');
});
