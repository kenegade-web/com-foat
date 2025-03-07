<?php

namespace App\Http\Controllers;

use App\Models\GolfSkillsEntry;
use Illuminate\Http\Request;


class GolfSkillsEntryController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request, $eventId = null)
    {
        //

        $results = GolfSkillsEntry::where('event_id', $eventId)->orderBy('distance_raw', 'asc')->get(['distance', 'display_name']);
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
        $entry = GolfSkillsEntry::where([['email', '=', $request->input('email')], ['event_id', '=', $eventId]])->first();
        // dd($entry->display_name);
        if(isset($entry)){
            $this->update($request, $entry);
            // $entry->display_name = $request->input('display_name');
			// $entry->distance = $request->input('score');
			// $entry->time = $request->input('hole');
			// $entry->rating_before = $request->input('rating_before');
            // $entry->save();
        } else {
            $entry = GolfSkillsEntry::create(
                $request->input()
            );
        }

        $results = GolfSkillsEntry::orderBy('distance_raw', 'asc')->get();
        return response('success', 200);
    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Models\GolfSkillsEntry  $GolfSkillsEntry
     * @return \Illuminate\Http\Response
     */
    public function show(GolfSkillsEntry $GolfSkillsEntry)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  \App\Models\GolfSkillsEntry  $GolfSkillsEntry
     * @return \Illuminate\Http\Response
     */
    public function edit(GolfSkillsEntry $GolfSkillsEntry)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\GolfSkillsEntry  $GolfSkillsEntry
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, GolfSkillsEntry $GolfSkillsEntry)
    {
        //
		$entry = GolfSkillsEntry::where([['email','=', $request->input('email')],['event_id', '=',$request->input('event_id')]])->first();
        if(isset($entry)){
			$entry->distance = $request->input('distance');
			$entry->distance_raw = $request->input('distance_raw');
            if(isset($request->rating)){
                if((isset($entry->rating) && $request->etnry > $entry->rating) || !isset($entry->rating)){
                    $entry->rating = $request->input('rating');
                }
                $entry->rating_before = $request->input('rating');
            }
            $entry->save();
        } else {
			// dd($request->input()['payload']);
            $entry = GolfSkillsEntry::create(
                $request->input()
            );
        }
        return $entry;
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\GolfSkillsEntry  $GolfSkillsEntry
     * @return \Illuminate\Http\Response
     */
    public function destroy(GolfSkillsEntry $GolfSkillsEntry)
    {
        //
    }
}
