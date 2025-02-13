<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\HealthEntry;
use Illuminate\Support\Arr;


class HealthEntryController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index($version = null)
    {
        //

            $singleResults = HealthEntry::where('event_id',$version)->orderBy('time_1_raw', 'asc')->get(['display_name', 'time_1', 'time_1_raw']);
            $results = ['singleResults'=>$singleResults];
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
    public function store(Request $request, $version = null)
    {
        $this->addEntry($request->input());
        return response('success', 200);
    }

    public function addEntry($entryData){
        $entry = HealthEntry::where([['email', '=', $entryData["email"]],['event_id', '=', $entryData["event_id"]]])->first();
        if(isset($entry)){
            if($entryData['time_1'] !== '' && $entryData['time_1_raw'] !== '1000000' && ($entryData['time_1_raw'] < $entry->time_1_raw)) {
                $entry->time_1 = $entryData['time_1'];
                $entry->time_1_raw = $entryData['time_1_raw'];
                $entry->increment('count', 1);
            }
            $entry->save();
            } else {
                $entry = HealthEntry::create(
                    $entryData
                );
        }
    }


    /**
     * Display the specified resource.
     *
     * @param  \App\Models\SolutionsEntry  $solutionsEntry
     * @return \Illuminate\Http\Response
     */
    public function show(HealthEntry $healthEntry)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  \App\Models\HealthEntry  $healthEntry
     * @return \Illuminate\Http\Response
     */
    public function edit(HealthEntry $healthEntry)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\HealthEntry  $healthEntry
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, HealthEntry $healthEntry)
    {
        //
		$entry = HealthEntry::where([['email', '=',$request->input("email")],['event_id', '=',$request->input("event_id")]])->first();
        if(isset($entry)){
			$entry->first_name = $request->input('first_name');
			$entry->last_name = $request->input('last_name');
			$entry->display_name = $request->input('display_name');
			$entry->time = $request->input('time');
			$entry->timeraw = $request->input('timeraw');
			$entry->marketing = $request->input('marketing');
            $entry->count->increment(1);
            $entry->save();
        } else {
			// dd($request->input()['payload']);
            $entry = HealthEntry::create(
                $request->input()
            );
        }
        return HealthEntry::all();
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\HealthEntry  $healthEntry
     * @return \Illuminate\Http\Response
     */
    public function destroy(HealthEntry $healthEntry)
    {
        //
    }
}
