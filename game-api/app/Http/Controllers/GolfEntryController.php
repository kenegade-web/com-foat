<?php

namespace App\Http\Controllers;

use App\Models\GolfEntry;
use Illuminate\Http\Request;


class GolfEntryController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request, $eventId = null)
    {
        //

        $results = GolfEntry::where('event_id', $eventId)->orderBy('score', 'asc')->get(['score', 'display_name', 'hole']);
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
    public function store(Request $request, $eventId = null)
    {
        //
        $entry = GolfEntry::where([['email', '=', $request->input('email')], ['event_id', '=', $eventId]])->first();
        // dd($entry->display_name);
        if(isset($entry)){
            $this->update($request, $entry);
            // $entry->display_name = $request->input('display_name');
			// $entry->score = $request->input('score');
			// $entry->time = $request->input('hole');
			// $entry->rating_before = $request->input('rating_before');
            // $entry->save();
        } else {
            $entry = GolfEntry::create(
                $request->input()
            );
        }

        $results = GolfEntry::orderBy('score', 'asc')->get();
        return response('success', 200);
    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Models\GolfEntry  $GolfEntry
     * @return \Illuminate\Http\Response
     */
    public function show(GolfEntry $GolfEntry)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  \App\Models\GolfEntry  $GolfEntry
     * @return \Illuminate\Http\Response
     */
    public function edit(GolfEntry $GolfEntry)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\GolfEntry  $GolfEntry
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, GolfEntry $GolfEntry)
    {
        //
		$entry = GolfEntry::where('email', $request->input('email'))->first();
        if(isset($entry)){
			$entry->score = $request->input('score');
			$entry->hole = $request->input('hole');
            if(isset($request->rating_before)){
                $entry->rating_before = $request->input('rating_before');
            }
            if(isset($request->rating_after)){
                $entry->rating_after = $request->input('rating_after');
            }
            $entry->save();
        } else {
			// dd($request->input()['payload']);
            $entry = GolfEntry::create(
                $request->input()
            );
        }
        return $entry;
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\GolfEntry  $GolfEntry
     * @return \Illuminate\Http\Response
     */
    public function destroy(GolfEntry $GolfEntry)
    {
        //
    }
}
