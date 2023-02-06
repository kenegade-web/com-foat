<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\GolfTriviaEntryController;
use App\Http\Controllers\HolidayGameEntryController;
use App\Http\Controllers\BigGameEntryController;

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

Route::resource('/leaderboard', GolfTriviaEntryController::class);
Route::resource('/holiday-leaderboard', HolidayGameEntryController::class);
Route::resource('/biggame-leaderboard', BigGameEntryController::class);


Route::post('/tokens/create', function (Request $request) {
    $token = $request->user()->createToken($request->token_name);

    return ['token' => $token->plainTextToken];
});


Route::get('/', function (){
    return view('welcome');
});
