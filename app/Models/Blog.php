<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;


class Blog extends Model
{
    use SoftDeletes;

    Protected $fillable = [
        'user_id',
        'title',
        'slug',
        'excerpt',
        'image',
        'content',
        'status',
        'is_premium',
        'credit_cost',
        'category_id',
    ];

    protected $cast = [
        'credit_cost' => 'interger',
    ];

    public function user () {
        return $this->belongsTo(User::class);
    }

    public function category () {
        return $this->belongsTo(category::class);
    }
}
