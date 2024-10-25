<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\SolutionsEntry;
use App\Models\TeamMember;
use Illuminate\Support\Arr;


class SolutionsEntryController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index($version = null)
    {
        //
        if($version == 'spooky'){
            $groupResults = SolutionsEntry::where('event_id','spooky-solutions-group')->orderBy('time_1_raw', 'asc')->get(['team_name', 'time_1','time_2','time_3', 'time_1_raw', 'time_2_raw', 'time_3_raw']);
            $singleResults = SolutionsEntry::where('event_id','spooky-solutions-single')->orderBy('time_1_raw', 'asc')->get(['display_name', 'time_1','time_2','time_3', 'time_1_raw', 'time_2_raw', 'time_3_raw']);
            $results = ['groupResults'=>$groupResults, 'singleResults'=>$singleResults];
            return $results;
        }
            $groupResults = SolutionsEntry::where('event_id','solutions-group')->orderBy('time_1_raw', 'asc')->get(['team_name', 'time_1','time_2','time_3', 'time_1_raw', 'time_2_raw', 'time_3_raw']);
            $singleResults = SolutionsEntry::where('event_id','solutions-single')->orderBy('time_1_raw', 'asc')->get(['display_name', 'time_1','time_2','time_3', 'time_1_raw', 'time_2_raw', 'time_3_raw']);
            $results = ['groupResults'=>$groupResults, 'singleResults'=>$singleResults];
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
        $teamLeaderInput = Arr::exists($request->input(), 'display_name');
        if(
            (
                ($version == 'solutions-group' || $version == 'spooky-solutions-group') && $teamLeaderInput
            ) || (
                $version == 'solutions-single' || $version == 'spooky-solutions-single'
            )
        ) {
            $this->addEntry($request->input());
        } else {
            foreach($request->input() as $entryData){
                $this->addTeamEntry($entryData);
            }
        }
        return response('success', 200);
    }

    public function addEntry($entryData){
        $entry = SolutionsEntry::where([['email', '=', $entryData["email"]],['event_id', '=', $entryData["event_id"]]])->first();
        if(isset($entry)){
            if($entryData['time_1'] !== '' && $entryData['time_1_raw'] !== '1000000' && ($entryData['time_1_raw'] < $entry->time_1_raw)) {
                $entry->time_1 = $entryData['time_1'];
                $entry->time_1_raw = $entryData['time_1_raw'];
            }
            if($entryData['time_2'] !== '' &&  $entryData['time_2_raw'] !== '1000000' &&  ($entryData['time_2_raw'] < $entry->time_2_raw)) {
                $entry->time_2 = $entryData['time_2'];
                $entry->time_2_raw = $entryData['time_2_raw'];
            }
            if($entryData['time_3_raw'] !== '' &&  $entryData['time_3_raw'] !== '1000000' &&  ($entryData['time_3_raw'] < $entry->time_3_raw)) {
                $entry->time_3 = $entryData['time_3'];
                $entry->time_3_raw = $entryData['time_3_raw'];
            }
            $entry->save();
            } else {
                $entry = SolutionsEntry::create(
                    $entryData
                );
        }
    }

    public function addTeamEntry($entryData){
        $teamMember = TeamMember::where([['email', '=', $entryData["email"]],['event_id', '=', $entryData["event_id"]]])->first();
        if(isset($teamMember)){
            $teamMember->update($entryData);
        } else {
            TeamMember::create(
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
		$entry = SolutionsEntry::where([['email', '=',$request->input("email")],['event_id', '=',$request->input("event_id")]])->first();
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
