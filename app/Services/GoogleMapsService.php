<?php

namespace App\Services;

use Exception;
use Illuminate\Support\Facades\Http;

class GoogleMapsService
{
    public function getAddressFromGoogle(string $address): array
    {
        $apiKey = config('app.google_maps_api_key');

        if (!$apiKey) {
            throw new Exception("Missing Google Maps API key");
        }

        $url = 'https://maps.googleapis.com/maps/api/geocode/json';

        $response = Http::get($url, [
            'address' => $address,
            'key' => $apiKey,
        ]);

        $data = $response->json();

        if (empty($data['results'])) {
            throw new Exception("Address not found");
        }

        $result = $data['results'][0];
        $components = $result['address_components'];

        $getComponent = function (string $type) use ($components): string {
            foreach ($components as $component) {
                if (in_array($type, $component['types'])) {
                    return $component['long_name'] ?? '';
                }
            }
            return '';
        };

        return [
            'formattedAddress' => $result['formatted_address'],
            'streetNumber' => $getComponent('street_number'),
            'route' => $getComponent('route'),
            'city' => $getComponent('locality'),
            'province' => $getComponent('administrative_area_level_1'),
            'country' => $getComponent('country'),
            'postalCode' => $getComponent('postal_code'),
            'lat' => $result['geometry']['location']['lat'],
            'lng' => $result['geometry']['location']['lng'],
        ];
    }
}
