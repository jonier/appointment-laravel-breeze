<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Business extends Model
{
    protected $fillable = [
        'user_id',
        'ownerName',
        'businessName',
        'businessEmail',
        'businessPhone',
        'formattedAddress',
        'street',
        'city',
        'province',
        'country',
        'postal_code',
        'lat',
        'lng',
        'availability',
    ];

    //Laravel gives us the ability to cast the availability JSON column to an array 
    //when we access it, and to automatically convert it back to JSON when we save it.
    protected $casts = [
        'availability' => 'array',
    ];

    public function user () {
        return $this->belongsTo(User::class);
    }

    public function appointments () {
        return $this->hasMany(Appointment::class);
    }
    //
}
