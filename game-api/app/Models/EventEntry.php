<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class EventEntry extends Model
{
    public $fillable = ['event_id', 'display_name','email','score', 'time', 'timeraw'];
}
