# EarthBnB

A full-stack property rental platform inspired by Airbnb, built collaboratively by a team of three using a Django REST Framework backend and a React frontend.

## Overview
* **Backend:** Django, Django REST Framework, Simple JWT, `django-filter`, `django-cors-headers`
* **Frontend:** React, Vite, React Router, TanStack Query (React Query), DaisyUI
* **Testing:** Django test suite (backend) and Vitest + React Testing Library (frontend)

## Team
Built collaboratively by:
* **Aviral Chhachhiya**
* **Esam Abe**
* **Robert Kelly**

We used feature branches, pull requests with peer code reviews, GitHub Issues, and a shared project board to coordinate backend and frontend development.

## Key Features
* **Authentication & Roles:** Custom user model (`guest`, `host`, `admin`), registration, login, JWT access/refresh token rotation, and protected routes
* **Property Management & Search:** Full CRUD listings with filtering (city, country, property type, status, price range, bedrooms, guest capacity, amenities, host), search, pagination, and date-overlap availability filtering
* **Booking System:** Date-range and guest-capacity validation, overlap prevention, and calculated nightly/subtotal/total pricing
* **Host Dashboard:** Paginated host listings with status management and 30-day listing, booking, and earnings statistics
* **Frontend UX:** Responsive layout with sidebar filters, toast notifications, and automatic JWT refresh with request deduplication

## Project Structure
```text
earthbnb-django-react/
├── booking_project_backend/   # Django REST Framework API & tests
├── booking_project_frontend/  # React + Vite frontend & Vitest tests
├── data/                      # Sample CSV data loaders
├── DOCUMENTATION.md           # Full setup, API, and testing guide
└── README.md
```

## Getting Started
See [DOCUMENTATION.md](DOCUMENTATION.md) for full environment setup, CSV data loading (`load_properties`, `load_bookings`), API endpoint reference, and instructions for running the backend, frontend, and test suites.
