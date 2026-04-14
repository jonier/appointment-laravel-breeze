# Appointment App Breeze

A full-stack business and appointment management system built as a technical interview project.

## Stack

- Backend: Laravel 13 (PHP)
- Frontend: Inertia.js + React 18
- Styling: Tailwind CSS
- Database: MySQL
- Authentication: Laravel Breeze
- Geocoding: Google Maps Geocoding API (via backend)

## Implemented Features

### 1. Authentication and Access

- User registration, login, logout, and profile management (Breeze)
- Protected routes with `auth` middleware
- Authenticated dashboard

### 2. Business Management (Business CRUD)

- Create business
- List authenticated user's businesses
- View business details
- Edit business
- Delete business

Business fields:

- ownerName
- businessName
- businessEmail
- businessPhone
- formattedAddress
- street
- city
- province
- country
- postal_code
- lat
- lng
- availability (JSON)

### 3. Appointment Management (Nested Appointment CRUD)

- Appointments belong to a business
- Nested routing with `businesses.appointments`
- Create, list, view, edit, and delete appointments by business

Appointment fields:

- date
- time
- customer
- service
- notes

### 4. Security and Authorization

- Only the business owner can manage their businesses
- Only the business owner can manage appointments under their businesses
- Business-appointment relationship checks to prevent cross-resource access

### 5. Validation

Validation is separated from controllers using Form Requests:

- StoreBusinessRequest
- UpdateBusinessRequest
- StoreAppointmentRequest
- UpdateAppointmentRequest

### 6. Google Geocoding Integration (Backend)

The address use case originally implemented in Next.js was adapted to Laravel backend for secure API key handling.

- Service: `app/Services/GoogleMapsService.php`
- Endpoint: `POST /geocode`
- Controller method: `BusinessController@geocode`

Flow:

1. User types an address in Create/Edit Business.
2. Frontend calls `POST /geocode`.
3. Backend requests Google Geocoding API.
4. Backend returns parsed data and auto-fills address fields, city, province, country, postal code, latitude, and longitude.

### 7. Custom Landing Page

The default Laravel welcome page at `/` was replaced with a product-oriented landing page including:

- Hero section
- CTA buttons to login/register/dashboard/businesses
- Feature/value section
- Responsive layout for demo

## Main Routes

- `/` Landing page
- `/dashboard` Authenticated dashboard
- `/businesses` Business CRUD
- `/businesses/{business}/appointments` Appointment CRUD per business
- `/geocode` Internal geocoding endpoint (auth-protected)

## Relevant Technical Structure

### Backend

- Models: `User`, `Business`, `Appointment`
- Controllers:
  - `BusinessController`
  - `AppointmentController`
- Requests:
  - `StoreBusinessRequest`, `UpdateBusinessRequest`
  - `StoreAppointmentRequest`, `UpdateAppointmentRequest`
- Service:
  - `GoogleMapsService`

### Frontend (Inertia/React)

- Business pages:
  - `Business/Index`
  - `Business/Create`
  - `Business/Show`
  - `Business/Edit`
- Appointment pages:
  - `Appointment/Index`
  - `Appointment/Create`
  - `Appointment/Show`
  - `Appointment/Edit`
- Layout:
  - `AuthenticatedLayout` with direct access to Businesses
- Landing:
  - `Welcome.jsx`

## Environment Variables

Add these values to `.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=appointment_app_breeze
DB_USERNAME=...
DB_PASSWORD=...

GOOGLE_MAPS_API_KEY=...
```

## Installation and Run

```bash
composer install
npm install
cp .env.example .env
php artisan key:generate
php artisan migrate
composer dev
```

## Recommended Demo Flow (Interview)

1. Register or log in.
2. Open dashboard.
3. Navigate to Businesses.
4. Create a business using address geocoding.
5. Open business details.
6. Create an appointment for that business.
7. Edit and delete the appointment.
8. Return to business list.

## Architecture Notes

- Nested routes were used for appointments to match the domain model.
- Validation is split into Form Requests for cleaner controllers.
- Geocoding is backend-driven to avoid exposing secrets in the browser.
- Ownership checks were implemented to protect multi-user data.

## Status

Project is functional and ready for technical demo.
