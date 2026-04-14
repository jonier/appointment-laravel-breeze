<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class UpdateBusinessRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'ownerName' => ['required', 'string', 'max:120'],
            'businessName' => ['required', 'string', 'max:120'],
            'businessEmail' => ['required', 'email', 'max:120'],
            'businessPhone' => ['required', 'string', 'max:30'],

            'formattedAddress' => ['required', 'string', 'max:200'],
            'street' => ['required', 'string', 'max:120'],
            'city' => ['required', 'string', 'max:80'],
            'province' => ['required', 'string', 'max:80'],
            'country' => ['required', 'string', 'max:80'],
            'postal_code' => ['required', 'string', 'max:20'],

            'lat' => ['required', 'numeric', 'between:-90,90'],
            'lng' => ['required', 'numeric', 'between:-180,180'],

            'availability' => ['nullable', 'array'],
        ];
    }
}

