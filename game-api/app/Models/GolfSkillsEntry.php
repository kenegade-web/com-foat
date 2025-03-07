<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class GolfSkillsEntry extends Model
{
    // use EventEntryRelationship;
    use HasFactory;
    public $fillable = ['event_id', 'display_name','email','distance', 'distance_raw', 'rating'];
}
