<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Rating extends Model
{
    use SoftDeletes;

    Protected $fillable = [
        'user_id',
        'blog_id',
        'rating',
    ];
}
