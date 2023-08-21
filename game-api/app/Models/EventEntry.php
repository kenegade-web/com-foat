<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use app\Models\Traits\EventEntryRelationship;

class EventEntry extends Model
{
    // use EventEntryRelationship;
    public $fillable = ['event_id', 'display_name','email','score', 'time', 'timeraw'];
}
