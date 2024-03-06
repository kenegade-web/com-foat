<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateGolfEntryTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('golf_entries', function (Blueprint $table) {
            $table->id();
            $table->string('event_id');
            $table->string('display_name');
            $table->string('channel')->nullable();
            $table->string('email');
            $table->integer('score')->nullable()->default(0);
            $table->integer('hole')->nullable()->default(10);
            $table->integer('rating_before')->nullable();
            $table->integer('rating_after')->nullable();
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
        Schema::dropIfExists('golf_entry');
    }
}
