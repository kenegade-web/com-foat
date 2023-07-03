<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateEventEntries extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        //
		Schema::create('event_entries', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->string('event_id');
            $table->string('display_name');
            $table->string('email');
            $table->integer('score')->nullable();
            $table->string('time', 20)->nullable();
            $table->integer('timeraw')->nullable();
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
		 Schema::dropIfExists('event_entries');

    }
}
