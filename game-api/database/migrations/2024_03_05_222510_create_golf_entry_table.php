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
        Schema::create('golf_entry', function (Blueprint $table) {
            $table->id();
            $table->string('event_id');
            $table->string('display_name');
            $table->string('channel')->nullable();
            $table->string('email');
            $table->integer('score')->default(0);
            $table->integer('hole')->default(10);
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
