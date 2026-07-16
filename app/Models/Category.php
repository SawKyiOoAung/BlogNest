<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Category extends Model
{
    use SoftDeletes;
    
    Protected $fillable = [
        'name',
        'slug',
    ];

    public function blogs () {
        return $this->hasMany(Blog::class);
    }
}
