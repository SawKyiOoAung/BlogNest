<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class subscriptions extends Model
{
    protected $fillable = [
        'user_id',
        'plan_id',
        'starts_at',
        'ends_at',
        'status',
    ];

    public function user(): HasMany
    {
        return $this->HasMany(User::class);
    }

}
