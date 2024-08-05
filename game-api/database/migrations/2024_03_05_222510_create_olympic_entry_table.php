<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateOlympicEntryTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('olympics_entries', function (Blueprint $table) {
            $table->id();
            $table->string('event_id')->nullable();
            $table->string('medal')->nullable();
            $table->string('display_name');
            $table->string('email');
            $table->integer('soccer')->nullable()->default(0);
            $table->integer('archery')->nullable()->default(0);
            $table->integer('basketball')->nullable()->default(0);
            $table->integer('correct')->nullable()->default(0);
            $table->integer('score')->nullable()->default(0);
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
        Schema::dropIfExists('olympics_entries');
    }
}
