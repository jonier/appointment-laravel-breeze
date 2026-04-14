<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreAppointmentRequest;
use App\Http\Requests\UpdateAppointmentRequest;
use App\Models\Appointment;
use App\Models\Business;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Support\Facades\Auth;

class AppointmentController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Business $business): Response
    {
        $this->ensureBusinessOwner($business);

        $appointments = $business->appointments()
            ->orderBy('date')
            ->orderBy('time')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Appointment/Index', [
            'business' => $business,
            'appointments' => $appointments,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(Business $business): Response
    {
        $this->ensureBusinessOwner($business);

        return Inertia::render('Appointment/Create', [
            'business' => $business,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreAppointmentRequest $request, Business $business): RedirectResponse
    {
        $this->ensureBusinessOwner($business);

        $business->appointments()->create($request->validated());

        return redirect()
            ->route('businesses.appointments.index', $business)
            ->with('success', 'Appointment created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Business $business, Appointment $appointment): Response
    {
        $this->ensureBusinessOwner($business);
        $this->ensureSameBusiness($business, $appointment);

        return Inertia::render('Appointment/Show', [
            'business' => $business,
            'appointment' => $appointment,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Business $business, Appointment $appointment): Response
    {
        $this->ensureBusinessOwner($business);
        $this->ensureSameBusiness($business, $appointment);

        return Inertia::render('Appointment/Edit', [
            'business' => $business,
            'appointment' => $appointment,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(
        UpdateAppointmentRequest $request,
        Business $business,
        Appointment $appointment
    ): RedirectResponse {
        $this->ensureBusinessOwner($business);
        $this->ensureSameBusiness($business, $appointment);

        $appointment->update($request->validated());

        return redirect()
            ->route('businesses.appointments.index', $business)
            ->with('success', 'Appointment updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Business $business, Appointment $appointment): RedirectResponse
    {
        $this->ensureBusinessOwner($business);
        $this->ensureSameBusiness($business, $appointment);

        $appointment->delete();

        return redirect()
            ->route('businesses.appointments.index', $business)
            ->with('success', 'Appointment deleted successfully.');
    }

    private function ensureBusinessOwner(Business $business): void
    {
        abort_if($business->user_id !== Auth::id(), 403);
    }

    private function ensureSameBusiness(Business $business, Appointment $appointment): void
    {
        abort_if($appointment->business_id !== $business->id, 404);
    }
}
