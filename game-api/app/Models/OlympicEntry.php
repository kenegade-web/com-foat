<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class OlympicEntry extends Model
{
    // use EventEntryRelationship;
    use HasFactory;
    public $fillable = ['event_id', 'medal', 'display_name','email','soccer', 'archery', 'basketball', 'score', 'correct', 'finishes'];
}
