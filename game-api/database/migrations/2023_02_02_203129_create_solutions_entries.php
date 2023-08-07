<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateSolutionsEntries extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        //
		Schema::create('solutions_entries', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->string('event_id');
            $table->string('team_name')->nullable();
            $table->string('display_name');
            $table->string('email');
            $table->string('time_1', 100)->nullable();
            $table->integer('time_1_raw')->default(1000000);
            $table->string('time_2', 100)->nullable();
            $table->integer('time_2_raw')->default(1000000);
            $table->string('time_3', 100)->nullable();
            $table->integer('time_3_raw')->default(1000000);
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
		 Schema::dropIfExists('solutions_entries');

    }
}
