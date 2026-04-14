<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Appointment extends Model
{
    //
    protected $fillable = [
        'business_id',
        'date',
        'time',
        'customer',
        'service',
        'notes'
    ];

    public function business (){
        return $this->belongsTo(Business::class);
    }
}
