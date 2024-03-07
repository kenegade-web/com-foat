<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use app\Models\Traits\EventEntryRelationship;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class GolfEntry extends Model
{
    // use EventEntryRelationship;
    use HasFactory;
    public $fillable = ['event_id', 'display_name','email','score', 'hole', 'rating_start', 'rating_end'];
}
