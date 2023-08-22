<?php

namespace App\Http\Controllers;

use App\Models\EventEntry;
use Illuminate\Http\Request;


class EventEntryController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request, $eventId = null)
    {
        //

        $results = EventEntry::where('event_id', $eventId)->orderBy('score', 'desc')->orderBy('timeraw', 'asc')->get(['score', 'display_name', 'time', 'timeraw']);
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
        $entry = EventEntry::where([['email', '=', $request->input('email')], ['event_id', '=', $eventId]])->first();
        // dd($entry->display_name);
        if(isset($entry)){
            $entry->display_name = $request->input('display_name');
			$entry->score = $request->input('score');
			$entry->time = $request->input('time');
			$entry->timeraw = $request->input('timeraw');
            $entry->save();
        } else {
            $entry = EventEntry::create(
                $request->input()
            );
        }

        $results = EventEntry::orderBy('score', 'desc')->orderBy('timeraw', 'desc')->get();
        return response('success', 200);
    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Models\EventEntry  $EventEntry
     * @return \Illuminate\Http\Response
     */
    public function show(EventEntry $EventEntry)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  \App\Models\EventEntry  $EventEntry
     * @return \Illuminate\Http\Response
     */
    public function edit(EventEntry $EventEntry)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\EventEntry  $EventEntry
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, EventEntry $EventEntry)
    {
        //
		$entry = EventEntry::where('email', $request->input('email'))->first();
        if(isset($entry)){
			$entry->display_name = $request->input('display_name');
			$entry->score = $request->input('score');
			$entry->time = $request->input('time');
			$entry->timeraw = $request->input('timeraw');
            $entry->save();
        } else {
			// dd($request->input()['payload']);
            $entry = EventEntry::create(
                $request->input()
            );
        }
        return EventEntry::all();
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\EventEntry  $EventEntry
     * @return \Illuminate\Http\Response
     */
    public function destroy(EventEntry $EventEntry)
    {
        //
    }
}
