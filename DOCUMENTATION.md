# EarthBnB

EarthBnB is a full-stack property rental and booking web application built with Django REST Framework on the backend and React on the frontend. Guests can browse listings, filter properties by location, dates, price, and guests, and book stays, while hosts can create and manage their property listings and view host stats.

## Tech Stack

- **Backend:** Python 3.13, Django 6, Django REST Framework, Simple JWT, django-filter, django-cors-headers, SQLite
- **Frontend:** React 19, Vite 7, React Router 7, TanStack Query 5, Leaflet / React Leaflet, Tailwind CSS 4, DaisyUI 5
- **Testing & Linting:** Django `TestCase` / `APITestCase`, `coverage`, `flake8`, Vitest, React Testing Library, ESLint

## Implemented Challenges

- **User Registration:** Full sign-up flow supporting both `guest` and `host` roles with JWT authentication.
- **Interactive Map View:** Leaflet / React Leaflet map displaying properties by coordinates, with automatic address geocoding on the host listing form via OpenStreetMap Nominatim.
- **My Bookings:** Dedicated guest view to track upcoming and past reservations and cancel eligible bookings.
- **Edit Listing:** Host workflow to update existing property details, status, and pricing.
- **Favorites / Wishlist:** End-to-end saved listings feature allowing guests to bookmark and manage favorite properties.

## Backend Setup

Make sure Python 3.11+ is installed on your machine.

1. Navigate to the backend directory:

```powershell
cd booking_project_backend
```

2. Create and activate a virtual environment:

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
```

3. Install dependencies:

```powershell
pip install -r requirements.txt
```

4. Environment variables are optional for local development. `settings.py` provides working local defaults for `SECRET_KEY`, `DEBUG`, `ALLOWED_HOSTS`, and `CORS_ALLOWED_ORIGINS`. Reference `.env.example` if you need to customize them.

5. Run database migrations:

```powershell
python manage.py migrate
```

6. Create a superuser account (optional, for accessing the Django admin panel):

```powershell
python manage.py createsuperuser
```

7. Load the sample data. The loaders need a host account to own the properties and a guest account to own the bookings. Create them first (skip this if they already exist):

```powershell
python manage.py shell -c "from core.models import User; User.objects.create_user('host1', 'host1@example.com', 'Pass12345!', role='host'); User.objects.create_user('guest1', 'guest1@example.com', 'Pass12345!', role='guest')"
```

Then load the properties before the bookings, because each booking refers to a property id from the CSV:

```powershell
python manage.py load_properties ..\data\properties.csv --host host1
python manage.py load_bookings ..\data\bookings.csv --guest guest1
```

Without `--host`, `load_properties` assigns the properties to the first superuser. Running either command again skips rows that already exist. `load_properties` also reads the `latitude` and `longitude` columns: new properties get them on creation, and running it again fills in coordinates for existing properties that have none, without overwriting coordinates that are already set. Properties without coordinates do not appear on the map view, and hosts can add or update them from the Edit Listing page.

8. Start the development server:

```powershell
python manage.py runserver
```

The backend API runs at `http://127.0.0.1:8000`.

## Frontend Setup

Make sure Node.js 20+ and npm are installed, and open a second terminal window.

1. Navigate to the frontend directory:

```powershell
cd booking_project_frontend
```

2. Install dependencies via npm:

```powershell
npm install
```

3. Set up your environment variables by copying `.env.example` to `.env` (or creating `.env` manually) and setting `VITE_API_URL`:

```powershell
Copy-Item .env.example .env
```

Make sure `booking_project_frontend/.env` contains:

```env
VITE_API_URL=http://localhost:8000/api/v1
```

4. Start the development server:

```powershell
npm run dev
```

The frontend runs at `http://localhost:5173`.

## API Documentation

All API endpoints are prefixed with `/api/v1/`. Protected endpoints require an `Authorization: Bearer <access_token>` header.

### Authentication Endpoints (`/api/v1/auth/`)

- `POST /api/v1/auth/register/` — Register a new user (`guest` or `host`)
- `POST /api/v1/auth/login/` — Authenticate with username and password to receive JWT `access` and `refresh` tokens
- `POST /api/v1/auth/token/refresh/` — Obtain a new `access` token using a valid `refresh` token
- `GET /api/v1/auth/me/` — Retrieve the currently authenticated user's profile (Auth required)

### Property Endpoints (`/api/v1/properties/`)

- `GET /api/v1/properties/` — List published properties with pagination (10 per page) and filtering
- `POST /api/v1/properties/` — Create a new property listing (Host auth required)
- `GET /api/v1/properties/<id>/` — Retrieve details, host and amenities for a specific property
- `PATCH` / `PUT /api/v1/properties/<id>/` — Update an existing property listing (Owner auth required)
- `DELETE /api/v1/properties/<id>/` — Delete a property listing (Owner auth required)
- `GET /api/v1/properties/host_properties/` — List the authenticated host's own properties in every status, paginated; supports `status` and `page` (Host auth required)
- `GET /api/v1/properties/host_stats/` — Total listings, bookings in the last 30 days and earnings in the last 30 days for the authenticated host (Host auth required)

**Supported Query Filter Parameters (`GET /api/v1/properties/`):**
- `search` — Case-insensitive partial search across title, description, city and country
- `city` — Filter by city name (exact match, case-insensitive)
- `country` — Filter by country name (exact match, case-insensitive)
- `property_type` — One of `apartment`, `house`, `condo`, `cabin`, `villa`, `townhouse`, `cottage`, `studio`, `room`, `other`
- `status` — One of `published`, `draft`, `paused`, `archived`; non-published results only include the logged-in host's own listings
- `min_price` / `max_price` — Filter by nightly price range
- `bedrooms` — Minimum number of bedrooms
- `max_guests` — Minimum guest capacity
- `amenities` — Amenity id; repeat the parameter to require all selected amenities (AND logic)
- `host` — Host user id
- `check_in_date` & `check_out_date` — Exclude properties with overlapping pending or confirmed bookings (`YYYY-MM-DD`, both required)
- `page` — Page number for paginated results

### Booking Endpoints (`/api/v1/bookings/`)

- `GET /api/v1/bookings/` — List the logged-in user's own bookings (Auth required)
- `POST /api/v1/bookings/` — Create a new booking (`property`, `check_in_date`, `check_out_date`, `num_guests`). The response includes `nightly_rate`, `num_nights`, `subtotal` and `total_price` (Auth required)
- `POST /api/v1/bookings/<id>/cancel/` — Cancel one of your own upcoming pending or confirmed bookings; past, cancelled or completed bookings return 400 (Auth required)

### Favorite Endpoints (`/api/v1/favorites/`)

- `GET /api/v1/favorites/` — List the logged-in user's saved properties, newest first, with full property details (Auth required)
- `POST /api/v1/favorites/` — Save a property (`property`). Saving the same property twice, or a property that is not published and not your own, returns 400 (Auth required)
- `DELETE /api/v1/favorites/<id>/` — Remove one of your own favorites (Auth required)

## Running the Test Suite

### Backend Tests & Coverage

Coverage configuration is defined in `booking_project_backend/.coveragerc`.

```powershell
cd booking_project_backend
python -m coverage run manage.py test
python -m coverage report
flake8 . --exclude=venv,.venv,migrations,load_bookings.py,load_properties.py --max-line-length=120
```

### Frontend Tests & Linting

```powershell
cd booking_project_frontend
npm test
npm run lint
```

## My Contributions

- Built the **Favorites / Wishlist** and **My Bookings** features end-to-end across both the Django REST API and React frontend.
- Designed REST endpoints (`/api/v1/favorites/`, `/api/v1/bookings/`) and React views allowing guests to save listings, track reservations, and cancel upcoming bookings.
- Polished the UI/UX (`Navbar`, home page search filters) and replaced manual latitude/longitude inputs with automatic address geocoding on the host listing form.
- Collaborated with teammates via feature branches, pull request reviews, and GitHub issues.