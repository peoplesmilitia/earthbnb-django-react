# AI Usage - Aviral Singh Chhachhiya

## Tools Used

- Gemini

## Prompts Used

### Part 1: Backend Setup, Configuration, and Authentication

# AI Usage - Aviral Singh Chhachhiya

## Tools Used

- Gemini

## Prompts Used

### Part 1: Backend Setup, Configuration, and Authentication

#### 1.1 Project Initialization

- "just cloned the django repo on windows, how do i set up the venv, install everything, and run migrations?"
- "where in settings.py do i add core and booking_app?"

#### 1.2 Install and Configure Dependencies

- "how do i set up drf, simplejwt, cors, and django-filter in settings.py?"
- "where do i change the jwt access token to 1 hour and refresh token to 1 day?"

#### 1.3 Create and Configure the Custom User Model

- "how do i make a custom User model with guest, host, and admin roles?"
- "changed AUTH_USER_MODEL and now migrate says core.user cant be resolved, how do i fix that?"
- "how do i get the role field to show up in django admin?"

#### 1.4 Create Authentication Endpoints

- "how do i make a serializer that returns id, username, email, and role without showing the password?"
- "what's the simplest way to write the register and me views in core/views.py?"
- "how do i hook up register, login, refresh, and me under v1/auth/?"
- "how do i stop people from registering as admin or reusing an email?"

### Part 4: Testing

#### 4.4 Create Tests for Authentication

- "where should test_auth.py go so manage.py test finds it?"
- "how do i write tests for register, duplicate username/email, login, token refresh, and /me/?"

### Part 5: Frontend Setup, API Client, and Authentication

#### 5.1 - Initialize React Dependencies and Vite Env Config

- "how do i set up the react vite app with router, tanstack query, and daisyui?"
- "where do i put the backend api url? do i need a new file for it?"

#### 5.2.1 - Implement Base API Client with 401 Refresh Bridge

- "how do i make apiClient attach the token and refresh it when it gets a 401?"
- "how do i stop it from sending a bunch of refresh calls at once?"

#### 5.2.2, 5.3.1, 5.4.1 - Create Auth API, Context, and Hook

- "how do i write the register, login, refresh, and me calls in src/api/auth.js?"
- "how do i set up AuthContext to keep the user and tokens in localStorage?"
- "how do i connect refresh and logout in AuthContext to apiClient?"
- "how do i make a simple useAuth hook?"

#### 5.3.3, 5.4.3 - Create Toast Notification Context and Hook

- "how do i make a daisyui toast that hides itself after 3.5 seconds?"
- "how do i make a useNotification hook so any page can show a toast?"

### Part 6: Frontend Layout and Navigation

#### 6.1.1 - Create Navbar Component

- "how do i build the navbar with Sign In when logged out and a little avatar dropdown when logged in?"
- "how do i only show My Host Profile for hosts and hook up Sign out?"

#### 6.1.3 - Create MainLayout Component

- "how do i make MainLayout always show the navbar and wrap things in the drawer when needed?"

#### 6.2.1 - Create ProtectedRoute Component

- "how do i redirect logged-out users to /login and send them back to the page they tried to open?"
- "how do i block the wrong role on ProtectedRoute and show an unauthorized message?"

### Part 8: Frontend Components - Host Management

#### 8.1.1 - Create HostStatsCard Component

- "how do i make HostStatsCard with daisyui stats and green styling?"

### Part 9: Frontend Pages and Routing

#### 9.1.2 - Create LoginPage Component

- "how do i build the login page with error alerts and redirect back after signing in?"

#### 9.1.3 - Create RegisterPage Component

- "how do i build the register page with username, email, password, and a guest/host dropdown?"

#### 9.2.1 - Configure Application Routes in App.jsx

- "how do i set up the routes in App.jsx and protect /properties/:id, /hosts/:id, and /listings/add?"

#### 9.2.2 - Wrap Application with Context Providers in App.jsx

- "how do i wrap App.jsx in the query, notification, and auth providers and fix the imports in MainLayout.jsx?"

### Part 10: Documentation, Testing, and Configuration

#### 10.1 - Create Comprehensive Documentation

- "can you help me write a simple DOCUMENTATION.md for EarthBnB with setup, env vars, endpoints, and tests?"

#### 10.2 - Code Quality and Testing

- "how do i run coverage on django tests and check flake8?"
- "how do i set up vitest and react testing library in the frontend?"
- "how do i write tests for Navbar.jsx, BookingForm.jsx, and useAuth.js?"
- "eslint is complaining about the context files and test globals, how do i fix that?"

#### 10.3 - Environment Variables and Configuration

- "how do i make .env.example files for backend and frontend and keep .env out of git?"
- "how do i serve uploaded media files locally in django?"

### Extra Credit Challenges

#### My Bookings and Guest Cancellation

- "how do i add a cancel endpoint so guests can only cancel their own upcoming bookings?"
- "how do i build MyBookingsPage and add the route and navbar link for it?"

#### Favorites / Wishlist Feature

- "how do i add a Favorite model and /favorites/ route where a user can only save a property once?"
- "how do i build the favorites page and wire up the Save button on PropertyDetailsPage?"
- "getting apiClient.get is not a function on /favorites, how do i switch it from axios to fetch?"
- "git checkout -f wiped my changes and /favorites/ is 404ing, how do i add back the Favorite code?"
- "git merge is blocked by prompts_template_duplicate_for_Robert_Kelly, how do i clear it and finish the merge?"