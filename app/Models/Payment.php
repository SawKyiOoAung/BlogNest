<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Payment extends Model
{
    use SoftDeletes;
    
    Protected $fillable = [
        'user_id',
        'plan_id',
        'package',
        'amount',
        'status',
        'transaction_id'
    ];
}
