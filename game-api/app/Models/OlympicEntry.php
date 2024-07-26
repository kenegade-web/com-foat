<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class OlympicEntry extends Model
{
    // use EventEntryRelationship;
    use HasFactory;
    public $fillable = ['event_id', 'display_name','email','score', 'correct'];
}
