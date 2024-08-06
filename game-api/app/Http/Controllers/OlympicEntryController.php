<?php

namespace App\Http\Controllers;

use App\Models\OlympicEntry;
use Illuminate\Http\Request;


class OlympicEntryController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request, $eventId = null)
    {
        //

        $results = OlympicEntry::orderBy('score', 'asc')->get(['score', 'medal', 'display_name', 'soccer', 'archery', 'basketball', 'correct']);
        $k = 1;
        $results->map(function($item, $k){
            $item->rowNum = $k+1;
            $k = $k + 1;
            return $item;
        });

        return $results;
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
        $entry = OlympicEntry::where([['email', '=', $request->input('email')]])->first();
        // dd($entry->display_name);
        if(isset($entry)){
            $this->update($request, $entry);
            // $entry->display_name = $request->input('display_name');
			// $entry->score = $request->input('score');
			// $entry->time = $request->input('hole');
			// $entry->rating_before = $request->input('rating_before');
            // $entry->save();
        } else {
            $entry = OlympicEntry::create(
                $request->input()
            );
        }

        $results = OlympicEntry::orderBy('score', 'asc')->get();
        return response('success', 200);
    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Models\OlympicEntry  $OlympicEntry
     * @return \Illuminate\Http\Response
     */
    public function show(OlympicEntry $OlympicEntry)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  \App\Models\OlympicEntry  $OlympicEntry
     * @return \Illuminate\Http\Response
     */
    public function edit(OlympicEntry $OlympicEntry)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\OlympicEntry  $OlympicEntry
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, OlympicEntry $OlympicEntry)
    {
        //
		$entry = OlympicEntry::where('email', $request->input('email'))->first();
        if(isset($entry)){
			$entry->score = $request->input('score');
			$entry->correct = $request->input('correct');
            $entry->save();
        } else {
			// dd($request->input()['payload']);
            $entry = OlympicEntry::create(
                $request->input()
            );
        }
        return $entry;
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\OlympicEntry  $OlympicEntry
     * @return \Illuminate\Http\Response
     */
    public function destroy(OlympicEntry $OlympicEntry)
    {
        //
    }
}
