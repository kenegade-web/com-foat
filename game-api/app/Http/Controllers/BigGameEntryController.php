<?php

namespace App\Http\Controllers;

use App\Models\BigGameEntry;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class BigGameEntryController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        //
        $results = BigGameEntry::orderBy('score', 'desc')->get();

        $results->map(function($item){
            $item->last_name = Str::substr($item->last_name, 0,1).".";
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
		// dd($request->input()['payload']);
        $entry = BigGameEntry::where('email', $request->input()['payload']['email'])->first();
        if(isset($entry)){
			$entry->score = $request->input()['payload']['score'];
			$entry->first_name = $request->input()['payload']['first_name'];
			$entry->last_name = $request->input()['payload']['last_name'];
            $entry->save();
        } else {
            $entry = BigGameEntry::create(
                $request->input()['payload']
            );
        }

        $results = BigGameEntry::orderBy('score', 'desc')->get();

        $results->map(function($item){
            $item->last_name = Str::substr($item->last_name, 0,1).".";
            return $item;
        });

        return $results;
    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Models\BigGameEntry  $BigGameEntry
     * @return \Illuminate\Http\Response
     */
    public function show(BigGameEntry $BigGameEntry)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  \App\Models\HolidayGameEntry  $HolidayGameEntry
     * @return \Illuminate\Http\Response
     */
    public function edit(HolidayGameEntry $HolidayGameEntry)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\BigGameEntry  $BigGameEntry
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, BigGameEntry $BigGameEntry)
    {
        //
		$entry = BigGameEntry::where('email', $request->input()['payload']['email'])->first();
        if(isset($entry)){
			$entry->score = $request->input()['payload']['score'];
            $entry->first_name = $request->input()['payload']['first_name'];
			$entry->last_name = $request->input()['payload']['last_name'];
            $entry->save();
        } else {
			// dd($request->input()['payload']);
            $entry = BigGameEntry::create(
                $request->input()['payload']
            );
        }
        return BigGameEntry::all();
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\BigGameEntry  $BigGameEntry
     * @return \Illuminate\Http\Response
     */
    public function destroy(BigGameEntry $BigGameEntry)
    {
        //
    }
}
