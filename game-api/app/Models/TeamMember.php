<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TeamMember extends Model
{
    public $fillable = ['event_id', 'display_name','team_name', 'email'];
}
