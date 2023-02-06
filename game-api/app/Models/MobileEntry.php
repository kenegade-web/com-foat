<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MobileEntry extends Model
{
    use HasFactory;
    public $fillable = ['display_name','email','score', 'time'];
}
