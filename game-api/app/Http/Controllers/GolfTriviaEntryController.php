<?php

namespace App\Http\Controllers;

use App\Models\GolfTriviaEntry;
use Illuminate\Http\Request;

class GolfTriviaEntryController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        //
        return GolfTriviaEntry::orderBy('score', 'desc')->orderBy('time', 'asc')->get();
    }

    /**
     * Show the form for creating a new resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
        //
		// dd($request->input()['payload']);
        $entry = GolfTriviaEntry::where('email', $request->input()['payload']['email'])->first();
        if(isset($entry)){
			$entry->score = $request->input()['payload']['score'];
            $entry->time = $request->input()['payload']['time'];
            $entry->save();
        } else {
            $entry = GolfTriviaEntry::create(
                $request->input()['payload']
            );
        }
        return GolfTriviaEntry::orderBy('score', 'desc')->orderBy('time', 'asc')->get();
    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Models\GolfTriviaEntry  $golfTriviaEntry
     * @return \Illuminate\Http\Response
     */
    public function show(GolfTriviaEntry $golfTriviaEntry)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  \App\Models\GolfTriviaEntry  $golfTriviaEntry
     * @return \Illuminate\Http\Response
     */
    public function edit(GolfTriviaEntry $golfTriviaEntry)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\GolfTriviaEntry  $golfTriviaEntry
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, GolfTriviaEntry $golfTriviaEntry)
    {
        //
		$entry = GolfTriviaEntry::where('email', $request->input()['payload']['email'])->first();
        if(isset($entry)){
			$entry->score = $request->input()['payload']['score'];
            $entry->time = $request->input()['payload']['time'];
            $entry->save();
        } else {
			dd($request->input()['payload']);
            $entry = GolfTriviaEntry::create(
                $request->input()['payload']
            );
        }
        return GolfTriviaEntry::all();
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\GolfTriviaEntry  $golfTriviaEntry
     * @return \Illuminate\Http\Response
     */
    public function destroy(GolfTriviaEntry $golfTriviaEntry)
    {
        //
    }
}
