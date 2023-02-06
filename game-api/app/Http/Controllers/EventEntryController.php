<?php

namespace App\Http\Controllers;

use App\Models\EventEntry;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class EventEntryController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        //
        $results = EventEntry::orderBy(['score', 'timeraw'], 'desc')->get();

        // $results->map(function($item){
        //     $item->last_name = Str::substr($item->last_name, 0,1).".";
        //     return $item;
        // });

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
		// dd($request->input()['payload']);
        $entry = EventEntry::where('email', $request->input()['payload']['email'])->first();
        if(isset($entry)){
			$entry->first_name = $request->input()['payload']['display_name'];
			$entry->score = $request->input()['payload']['score'];
			$entry->time = $request->input()['payload']['time'];
			$entry->timeraw = $request->input()['payload']['timeraw'];
            $entry->save();
        } else {
            $entry = EventEntry::create(
                $request->input()['payload']
            );
        }

        $results = EventEntry::orderBy(['score', 'timeraw'], 'desc')->get();

        return $results;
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
		$entry = EventEntry::where('email', $request->input()['payload']['email'])->first();
        if(isset($entry)){
			$entry->score = $request->input()['payload']['score'];
            $entry->display_name = $request->input()['payload']['display_name'];
			$entry->time = $request->input()['payload']['time'];
			$entry->timeraw = $request->input()['payload']['timeraw'];
            $entry->save();
        } else {
			// dd($request->input()['payload']);
            $entry = EventEntry::create(
                $request->input()['payload']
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
