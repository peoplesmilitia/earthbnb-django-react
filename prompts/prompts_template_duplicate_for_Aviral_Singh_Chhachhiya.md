# AI Usage - Aviral Singh Chhachhiya

## Tools Used

- Gemini

## Prompts Used

### Part 1: Backend Setup, Configuration, and Authentication

#### 1.1 Project Initialization

- "just cloned the django starter repo on windows, how do i set up the venv, install requirements, and run migrations?"
- "where in settings.py do i add core and booking_app?"

#### 1.2 Install and Configure Dependencies

- "how do i set up drf, simplejwt, cors-headers, and django-filter in settings.py for local dev?"
- "where do i change the jwt access token to 1 hour and refresh token to 1 day?"

#### 1.3 Create and Configure the Custom User Model

- "how do i set up a custom User model with AbstractUser for guest, host, and admin roles?"
- "changed AUTH_USER_MODEL to my custom user and now migrate throws a ValueError that core.user cant be resolved, how do i fix this?"
- "how do i register my custom user model in admin.py so the role field shows up?"

#### 1.4 Create Authentication Endpoints

- "how do i write a UserSerializer that returns id, username, email, and role but hides the password?"
- "what's the cleanest way to write the register and me views in core/views.py?"
- "how do i hook up register, login, refresh, and me in core/urls.py and link them under v1/auth/?"
- "how do i validate role and email in UserSerializer so people can't register as admin or reuse an email?"

### Part 4: Testing

#### 4.4 Create Tests for Authentication

- "where should test_auth.py go so manage.py test picks it up automatically?"
- "how do i write APITestCase tests for register, duplicate username/email, login, token refresh, and /me/?"

### Part 5: Frontend Setup, API Client, and Authentication

#### 5.1 - Initialize React Dependencies and Vite Env Config

- "how do i set up the react vite project with react-router-dom, tanstack query, and daisyui?"
- "where and how do i set up the backend api url? do i need new files for that?"

#### 5.2.1 - Implement Base API Client with 401 Refresh Bridge

- "how do i set up apiClient in src/api/client.js to attach the jwt token and refresh it on a 401?"
- "how do i stop apiClient from firing multiple refresh calls at the same time?"

#### 5.2.2, 5.3.1, 5.4.1 - Create Auth API, Context, and Hook

- "how do i write registerUser, loginUser, refreshToken, and fetchMe in src/api/auth.js?"
- "how do i build AuthContext to save the user and tokens in localStorage?"
- "how do i hook up AuthContext's refresh and logout to apiClient?"
- "how do i make a simple useAuth hook for AuthContext?"

#### 5.3.3, 5.4.3 - Create Toast Notification Context and Hook

- "how do i make a daisyui toast notification context that auto-hides after 3.5 seconds?"
- "how do i write the useNotification hook so any component can trigger a toast?"

### Part 6: Frontend Layout and Navigation

#### 6.1.1 - Create Navbar Component

- "how do i build Navbar.jsx with daisyui showing Sign In when logged out and an initial avatar dropdown when logged in?"
- "how do i only show the My Host Profile link when user.role === 'host' and wire up Sign out?"

#### 6.1.3 - Create MainLayout Component

- "how do i write MainLayout.jsx so it always renders Navbar and wraps children in DrawerLayout when needed?"

#### 6.2.1 - Create ProtectedRoute Component

- "how do i make ProtectedRoute.jsx redirect logged-out users to /login and keep the page they came from?"
- "how do i add an optional requiredRole check to ProtectedRoute.jsx so wrong roles see an unauthorized message?"

### Part 8: Frontend Components - Host Management

#### 8.1.1 - Create HostStatsCard Component

- "how do i build HostStatsCard.jsx with daisyui stat classes and green styling for title, value, and description?"

### Part 9: Frontend Pages and Routing

#### 9.1.2 - Create LoginPage Component

- "how do i build LoginPage.jsx with daisyui inputs, error alerts, and redirect back to location.state.from after login?"

#### 9.1.3 - Create RegisterPage Component

- "how do i build RegisterPage.jsx with username, email, password, and guest/host role dropdown that redirects to /login?"

#### 9.2.1 - Configure Application Routes in App.jsx

- "how do i set up react router routes in App.jsx with ProtectedRoute on /properties/:id, /hosts/:id, and /listings/add?"

#### 9.2.2 - Wrap Application with Context Providers in App.jsx

- "how do i wrap App.jsx in QueryClientProvider, NotificationProvider, and AuthProvider and fix the imports in MainLayout.jsx?"

### Part 10: Documentation, Testing, and Configuration

#### 10.1 - Create Comprehensive Documentation

- "can you help me write a simple DOCUMENTATION.md for EarthBnB with setup steps, env vars, endpoints, and test commands?"

#### 10.2 - Code Quality and Testing

- "how do i run coverage on django tests and check flake8 on the backend?"
- "how do i set up vitest and react testing library in the frontend?"
- "how do i write tests for Navbar.jsx, BookingForm.jsx, and useAuth.js?"
- "eslint is complaining about the context files and test globals, how do i fix eslint.config.js?"

#### 10.3 - Environment Variables and Configuration

- "how do i set up .env.example for backend and frontend and make sure git ignores the real .env files?"
- "how do i set up media file serving in settings.py and urls.py for local dev?"

### Extra Credit Challenges

#### My Bookings and Guest Cancellation

- "how do i add a cancel endpoint in booking_app/views.py so guests can only cancel their own upcoming bookings?"
- "how do i build MyBookingsPage.jsx and hook up the /my-bookings route and navbar link?"

#### Favorites / Wishlist Feature

- "how do i add a Favorite model, serializer, viewset, and /favorites/ route with a unique user + property constraint?"
- "how do i build favorites.js, useFavorites.js, and FavoritesPage.jsx and wire up the Save button in PropertyDetailsPage.jsx?"
- "getting apiClient.get is not a function on /favorites, how do i switch favorites.js to our fetch apiClient wrapper instead of axios?"
- "git checkout -f wiped my tracked files and /favorites/ is 404ing, how do i add back the Favorite backend code and frontend imports?"
- "git merge origin/main is blocked by prompts_template_duplicate_for_Robert_Kelly, how do i clear that file and finish the merge?"