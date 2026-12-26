# EarthBnB

A full-stack property rental platform inspired by Airbnb, built collaboratively by a team of three using a Django REST Framework backend and a React frontend.

## Demo

<p align="center">
  <img src="screenshots/earthbnb.gif" alt="EarthBnB Demo" width="800" />
</p>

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
├── screenshots/               # App preview images and demo GIF used in this README
├── DOCUMENTATION.md           # Full setup, API, and testing guide
└── README.md
```

## Getting Started

### Prerequisites
- Python 3.10+
- Node.js 18+ and npm
- Git

### 1. Clone the Repository
```bash
git clone [https://github.com/peoplesmilitia/earthbnb-django-react.git](https://github.com/peoplesmilitia/earthbnb-django-react.git)
cd earthbnb-django-react
```

### 2. Backend Setup (Django REST Framework)
```bash
cd booking_project_backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
```
*(On macOS/Linux, activate the virtual environment with `source venv/bin/activate`.)*

Load sample CSV data (optional):
```bash
python manage.py load_properties
python manage.py load_bookings
```

Start the backend server:
```bash
python manage.py runserver
```

### 3. Frontend Setup (React + Vite)
Open a new terminal in the project root:
```bash
cd booking_project_frontend
npm install
npm run dev
```

### 4. Running Tests
Backend test suite:
```bash
cd booking_project_backend
python manage.py test
```

Frontend test suite:
```bash
cd booking_project_frontend
npm test
```

For full API endpoint details and additional configuration notes, see [DOCUMENTATION.md](DOCUMENTATION.md).