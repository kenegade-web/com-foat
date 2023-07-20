<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SolutionsEntry extends Model
{
    public $fillable = ['event_id', 'team_name', 'display_name','email', 'time_1', 'time_1_raw','time_2', 'time_2_raw','time_3', 'time_3_raw'];
}
