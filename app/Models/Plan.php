<?php
// app/Models/Plan.php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Plan extends Model
{
    protected $fillable = ['name', 'slug', 'price', 'credits_rewarded'];
    protected $casts = ['price' => 'decimal:2'];
}