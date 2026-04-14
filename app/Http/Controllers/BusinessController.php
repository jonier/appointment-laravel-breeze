<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreBusinessRequest;
use App\Http\Requests\UpdateBusinessRequest;
use App\Models\Business;
use App\Services\GoogleMapsService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Support\Facades\Auth;

class BusinessController extends Controller
{
    public function index(): Response
    {
        $businesses = Business::query()
            ->where('user_id', Auth::id())
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Business/Index', [
            'businesses' => $businesses,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Business/Create');
    }

    public function store(StoreBusinessRequest $request): RedirectResponse
    {
        $business = Business::create([
            ...$request->validated(),
            'user_id' => Auth::id(),
        ]);

        return redirect()
            ->route('businesses.show', $business)
            ->with('success', 'Business created successfully.');
    }

    public function show(Business $business): Response
    {
        $this->ensureOwner($business);

        return Inertia::render('Business/Show', [
            'business' => $business->load('appointments'),
        ]);
    }

    public function edit(Business $business): Response
    {
        $this->ensureOwner($business);

        return Inertia::render('Business/Edit', [
            'business' => $business,
        ]);
    }

    public function update(UpdateBusinessRequest $request, Business $business): RedirectResponse
    {
        $this->ensureOwner($business);

        $business->update($request->validated());

        return redirect()
            ->route('businesses.show', $business)
            ->with('success', 'Business updated successfully.');
    }

    public function destroy(Business $business): RedirectResponse
    {
        $this->ensureOwner($business);

        $business->delete();

        return redirect()
            ->route('businesses.index')
            ->with('success', 'Business deleted successfully.');
    }

    public function geocode(Request $request, GoogleMapsService $mapsService): JsonResponse
    {
        $request->validate([
            'address' => 'required|string|min:3',
        ]);

        try {
            $addressData = $mapsService->getAddressFromGoogle($request->address);
            return response()->json($addressData);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 400);
        }
    }

    private function ensureOwner(Business $business): void
    {
        abort_if($business->user_id !== Auth::id(), 403);
    }
}