<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\SolutionsEntry;


class SolutionsEntryController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        //
        $results = SolutionsEntry::orderBy('score', 'desc')->get();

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
        // dd($request);
        $entry = SolutionsEntry::where([['email', '=', $request->input('email')],['event_id', '=', $request->input('event_id')]])->first();
        // dd($entry->display_name);
        if(isset($entry)){
            if(isset($entry->time_1)) {
                $entry->time_1 = $request->input('time_1');
                $entry->time_1_raw = $request->input('time_1_raw');
            }
            if(isset($entry->time_2)) {
                $entry->time_2 = $request->input('time_2');
                $entry->time_2_raw = $request->input('time_2_raw');
            }
            if(isset($entry->time_3)) {
                $entry->time_3 = $request->input('time_3');
                $entry->time_3_raw = $request->input('time_3_raw');
            }
            $entry->save();
        } else {
            $entry = SolutionsEntry::create(
                $request->input()
            );
        }

        return response('success', 200);
    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Models\SolutionsEntry  $solutionsEntry
     * @return \Illuminate\Http\Response
     */
    public function show(SolutionsEntry $solutionsEntry)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  \App\Models\SolutionsEntry  $solutionsEntry
     * @return \Illuminate\Http\Response
     */
    public function edit(SolutionsEntry $solutionsEntry)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\SolutionsEntry  $solutionsEntry
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, SolutionsEntry $solutionsEntry)
    {
        //
		$entry = SolutionsEntry::where('email', $request->input('email'))->first();
        if(isset($entry)){
			$entry->display_name = $request->input('display_name');
			$entry->score = $request->input('score');
			$entry->time = $request->input('time');
			$entry->timeraw = $request->input('timeraw');
            $entry->save();
        } else {
			// dd($request->input()['payload']);
            $entry = SolutionsEntry::create(
                $request->input()
            );
        }
        return SolutionsEntry::all();
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\SolutionsEntry  $solutionsEntry
     * @return \Illuminate\Http\Response
     */
    public function destroy(SolutionsEntry $solutionsEntry)
    {
        //
    }
}
