# EarthBnB

A full-stack property rental platform inspired by Airbnb, built collaboratively by a team of three using a Django REST Framework backend and a React frontend.

## Screenshots

### Home & Search
Browse available properties with price-range and property-type filters, location/date/guest search, and a List/Map view toggle.

<p align="center">
  <img src="screenshots/Home_Search.png" alt="EarthBnB Home and Search" width="800" />
</p>

### Interactive Map View
Browse listed properties geographically with Leaflet and OpenStreetMap pins synced to search filters, pagination, and the List/Map toggle.

<p align="center">
  <img src="screenshots/Map_View.png" alt="EarthBnB Interactive Map View" width="800" />
</p>

### Listing Detail & Booking
View full property details, host info, and amenities alongside a live reservation panel with check-in/check-out dates, guest count, and total pricing.

<p align="center">
  <img src="screenshots/Listing_Detail.png" alt="EarthBnB Listing Detail" width="800" />
</p>

### My Bookings
Track upcoming, past, and cancelled reservations with status badges, stay dates, totals, and quick links back to each listing.

<p align="center">
  <img src="screenshots/My_Bookings.png" alt="EarthBnB My Bookings" width="800" />
</p>

### Favorites
View and manage saved properties for quick access later.

<p align="center">
  <img src="screenshots/Favourites.png" alt="EarthBnB Favorites" width="800" />
</p>

### Host Dashboard
Manage listings across status tabs (`All`, `Published`, `Draft`, `Paused`, `Archived`), add new properties, and monitor 30-day bookings and earnings.

<p align="center">
  <img src="screenshots/Host_Dashboard.png" alt="EarthBnB Host Dashboard" width="800" />
</p>

### Login
Authenticate with JWT-based sessions and role-aware navigation.

<p align="center">
  <img src="screenshots/Sign_In.png" alt="EarthBnB Sign In" width="800" />
</p>

### Register
Create a new account and choose an account role (`Guest` or `Host`) during signup.

<p align="center">
  <img src="screenshots/Register.png" alt="EarthBnB Register" width="800" />
</p>

## Overview
- **Backend:** Django, Django REST Framework, Simple JWT, `django-filter`, `django-cors-headers`
- **Frontend:** React, Vite, React Router, TanStack Query (React Query), DaisyUI
- **Testing:** Django test suite (backend) and Vitest + React Testing Library (frontend)

## Team
Built collaboratively by:
- **Aviral Chhachhiya**
- **Esam Abe**
- **Robert Kelly**

We used feature branches, pull requests with peer code reviews, GitHub Issues, and a shared project board to coordinate backend and frontend development.

## Key Features
- **Authentication & Roles:** Custom user model (`guest`, `host`, `admin`), registration, login, JWT access/refresh token rotation, and protected routes
- **Property Management & Search:** Full CRUD listings with filtering (city, country, property type, status, price range, bedrooms, guest capacity, amenities, host), search, pagination, and date-overlap availability filtering
- **Booking System:** Date-range and guest-capacity validation, overlap prevention, and calculated nightly/subtotal/total pricing
- **Host Dashboard:** Paginated host listings with status management and 30-day listing, booking, and earnings statistics
- **Frontend UX:** Responsive layout with sidebar filters, toast notifications, and automatic JWT refresh with request deduplication

## Project Structure
```text
earthbnb-django-react/
├── booking_project_backend/   # Django REST Framework API & tests
├── booking_project_frontend/  # React + Vite frontend & Vitest tests
├── data/                      # Sample CSV data loaders
├── screenshots/               # App preview images used in this README
├── DOCUMENTATION.md           # Full setup, API, and testing guide
└── README.md
```

## Getting Started
See [DOCUMENTATION.md](DOCUMENTATION.md) for full environment setup, CSV data loading (`load_properties`, `load_bookings`), API endpoint reference, and instructions for running the backend, frontend, and test suites.