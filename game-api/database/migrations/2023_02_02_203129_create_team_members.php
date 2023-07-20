<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateTeamMembers extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        //
		Schema::create('team_members', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->string('event_id');
            $table->string('team_name');
            $table->foreign('team_name')->references('team_name')->on('solutions_entries');
            $table->string('display_name');
            $table->string('email');
            $table->timestamps();
        });

    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        //
		 Schema::dropIfExists('team_members');

    }
}
