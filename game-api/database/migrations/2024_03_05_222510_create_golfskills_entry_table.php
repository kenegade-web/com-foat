<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateGolfSkillsEntryTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('golf_skills_entries', function (Blueprint $table) {
            $table->id();
            $table->string('event_id')->nullable();
            $table->string('display_name');
            $table->string('email');
            $table->string('distance')->nullable();
            $table->float('distance_raw')->nullable()->default(200000);
            $table->integer('rating')->nullable();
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
        Schema::dropIfExists('golf_skills_entries');
    }
}
