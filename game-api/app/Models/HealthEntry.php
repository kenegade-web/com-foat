<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class HealthEntry extends Model
{
    public $fillable = ['event_id', 'first_name', 'last_name', 'display_name','email', 'time_1', 'time_1_raw', 'count','marketing'];
}
