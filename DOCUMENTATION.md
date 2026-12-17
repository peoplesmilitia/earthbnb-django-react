# Your Documentation.
# EarthBnB

EarthBnB is a full-stack property rental and booking web application built with Django REST Framework on the backend and React on the frontend. Guests can browse listings, filter properties by location, dates, price, and guests, and book stays, while hosts can create and manage their property listings and view host stats.

## Tech Stack

- **Backend:** Python 3.13, Django 6, Django REST Framework, Simple JWT, django-filter, django-cors-headers, SQLite
- **Frontend:** React 19, Vite 7, React Router 7, TanStack Query 5, Axios, Tailwind CSS 4, DaisyUI 5
- **Testing & Linting:** Django `TestCase` / `APITestCase`, `coverage`, `flake8`, Vitest, React Testing Library, ESLint

## Backend Setup

Make sure Python 3.11+ is installed on your machine.

1. Navigate to the backend directory:

```powershell
cd booking_project_backend
```

2. Create and activate a virtual environment:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

3. Install dependencies:

```powershell
pip install -r requirements.txt
```

4. Copy the example environment file and configure your local settings:

```powershell
Copy-Item .env.example .env
```

5. Run database migrations:

```powershell
python manage.py migrate
```

6. Create a superuser account (optional, for accessing the Django admin panel):

```powershell
python manage.py createsuperuser
```

7. Start the development server:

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

- `GET /api/v1/properties/` — List all properties with pagination and filtering
- `POST /api/v1/properties/` — Create a new property listing (Host auth required)
- `GET /api/v1/properties/<id>/` — Retrieve details and amenities for a specific property
- `PATCH` / `PUT /api/v1/properties/<id>/` — Update an existing property listing (Owner auth required)
- `DELETE /api/v1/properties/<id>/` — Delete a property listing (Owner auth required)

**Supported Query Filter Parameters (`GET /api/v1/properties/`):**
- `search` — Search by property title, description, city, or country
- `city` — Filter by city name
- `country` — Filter by country name
- `property_type` — Filter by property type (e.g., `house`, `apartment`, `cabin`, `villa`)
- `min_price` / `max_price` — Filter by nightly price range
- `guests` / `min_guests` — Filter by minimum guest capacity
- `check_in_date` & `check_out_date` — Filter for properties available across a date range (`YYYY-MM-DD`)
- `ordering` — Sort results (e.g., `price_per_night`, `-price_per_night`, `-created_at`)
- `page` — Page number for paginated results

### Booking Endpoints (`/api/v1/bookings/`)

- `GET /api/v1/bookings/` — List bookings for the logged-in guest or host (Auth required)
- `POST /api/v1/bookings/` — Create a new booking reservation (`property`, `check_in_date`, `check_out_date`, `num_guests`) (Auth required)
- `GET /api/v1/bookings/<id>/` — Retrieve details for a specific booking (Auth required)
- `PATCH` / `PUT /api/v1/bookings/<id>/` — Update a booking, such as changing its status (Auth required)
- `DELETE /api/v1/bookings/<id>/` — Cancel/delete a booking (Auth required)

### Host Endpoints (`/api/v1/hosts/`)

- `GET /api/v1/hosts/<id>/` — Retrieve a host's public profile, stats, and active listings

## Running the Test Suite

### Backend Tests & Coverage

```powershell
cd booking_project_backend
python manage.py test
```

To run tests with a coverage report and check PEP 8 style:

```powershell
coverage run --source='.' --omit='*/migrations/*,*/tests/*,manage.py,*/admin.py,*/apps.py,*/asgi.py,*/wsgi.py' manage.py test
coverage report -m
flake8 . --exclude=venv,.venv,migrations,load_bookings.py,load_properties.py --max-line-length=120
```

### Frontend Tests & Linting

```powershell
cd booking_project_frontend
npm test
npm run lint
```