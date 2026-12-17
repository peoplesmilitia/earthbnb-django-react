# AI Usage - Aviral Singh Chhachhiya

## Tools Used

- Gemini

## Prompts Used

### FEATURE NAME HERE

- sample prompt here as a list example: "Write the tests for my sample backend endpoint using unittest"

### Part 1: Backend Setup, Configuration, and Authentication

#### 1.1 Project Initialization

- "just cloned the django starter repo on windows, how do i set up the venv, install requirements, and run migrations?"
- "where in settings.py do i add core and booking_app?"

#### 1.2 Install and Configure Dependencies

- "how do i configure drf, simplejwt, cors-headers, and django-filter in settings.py for local dev?"
- "where in settings.py do i change the jwt access token to 1 hour and refresh token to 1 day?"

#### 1.3 Create and Configure the Custom User Model

- "how do i set up a custom user model with AbstractUser that has guest, host, and admin roles?"
- "switched AUTH_USER_MODEL to my custom user and now migrate gives a ValueError saying core.user cant be resolved, how do i fix it?"
- "how do i register my custom user model in admin.py so the role field shows up in the admin panel?"

#### 1.4 Create Authentication Endpoints

- "how do i make a UserSerializer that returns id, username, email, and role but hides the password when creating a user?"
- "whats the cleanest way to write the register view and the me view in core/views.py using drf?"
- "how do i hook up the register, login, refresh, and me routes in core/urls.py and link them to v1/auth/ in the main urls.py?"
- "how do i validate role and email in UserSerializer so users cant register as admin or use duplicate emails?"

### Part 4: Testing

#### 4.4 Create Tests for Authentication

- "where should test_auth.py go in the project structure so manage.py test discovers it automatically?"
- "how do i write drf APITestCase tests for user registration, duplicate username/email validation, jwt login, token refresh, and the /me/ endpoint?"

### Part 5: Frontend Setup, API Client, and Authentication

#### 5.1 - Initialize React Dependencies and Vite Env Config

- "how do i initialize the react vite project, install react-router-dom, tanstack query, and daisyui, and set up the folder structure?"
- "where and how can i set up the backend api url, do i create new files if so where?"

#### 5.2.1 - Implement Base API Client with 401 Refresh Bridge

- "how do i set up apiClient in src/api/client.js to attach the jwt token and refresh it on 401?"
- "how do i stop apiClient from sending multiple refresh requests at the same time?"

#### 5.2.2, 5.3.1, 5.4.1 - Create Auth API, Context, and Hook

- "how do i write registerUser, loginUser, refreshToken, and fetchMe in src/api/auth.js?"
- "how do i create AuthContext to save user info and tokens in localStorage?"
- "how do i connect AuthContext refresh and logout to apiClient?"
- "how do i make a useAuth hook for AuthContext?"

#### 5.3.3, 5.4.3 - Create Toast Notification Context and Hook

- "how do i make a toast notification context in react that auto-hides after 3.5 seconds using daisyui?"
- "how do i write the useNotification hook to trigger notifications from any component?"

### Part 6: Frontend Layout and Navigation

#### 6.1.1 - Create Navbar Component

- "how do i build Navbar.jsx with daisyui so it shows a Sign In button when logged out and a user initial avatar dropdown when logged in?"
- "how do i show the My Host Profile link to /hosts/:id only when user.role === 'host' and hook up the Sign out button?"

#### 6.1.3 - Create MainLayout Component

- "how do i write MainLayout.jsx so it always renders Navbar and optionally wraps children in DrawerLayout?"

#### 6.2.1 - Create ProtectedRoute Component

- "how do i build ProtectedRoute.jsx to redirect unauthenticated users to /login while preserving the return url in location state?"
- "how do i add optional requiredRole checking to ProtectedRoute.jsx so users without the right role see an unauthorized message?"

### Part 8: Frontend Components - Host Management

#### 8.1.1 - Create HostStatsCard Component

- "how do i build HostStatsCard.jsx using daisyui stat classes with a green color scheme for title, formatted value, and description?"

### Part 9: Frontend Pages and Routing

#### 9.1.2 - Create LoginPage Component

- "how do i build LoginPage.jsx with daisyui form inputs, useAuth login handling, error alerts, and post-login redirect to location.state.from?"

#### 9.1.3 - Create RegisterPage Component

- "how do i create RegisterPage.jsx with username, email, password, and guest/host role selection calling registerUser and redirecting to /login?"

#### 9.2.1 - Configure Application Routes in App.jsx

- "how do i set up react router routes in App.jsx with ProtectedRoute guards for /properties/:id, /hosts/:id, and /listings/add?"

#### 9.2.2 - Wrap Application with Context Providers in App.jsx

- "how do i wrap App.jsx in QueryClientProvider, NotificationProvider, and AuthProvider and resolve relative import paths in MainLayout.jsx?"

### Part 10: Documentation, Testing, and Configuration

#### 10.1 - Create Comprehensive Documentation

- "can you help me write a simple DOCUMENTATION.md for EarthBnB with the setup steps, env variables, api endpoints, and test commands?"

#### 10.2 - Code Quality and Testing

- "how do i run coverage on the django tests and check flake8 formatting on the backend?"
- "how do i set up vitest and react testing library in the frontend project?"
- "how do i write tests for Navbar.jsx, BookingForm.jsx, and useAuth.js?"
- "eslint is giving errors on the context files and test globals, how do i fix eslint.config.js?"

#### 10.3 - Environment Variables and Configuration

- "how do i set up .env.example files for both backend and frontend and make sure git ignores the real .env files?"
- "how do i set up media file serving in settings.py and urls.py for local dev?"

### Extra Credit Challenges

#### My Bookings and Guest Cancellation

- "how do i add a cancel endpoint in booking_app/views.py so guests can only cancel their own pending or confirmed bookings?"
- "how do i build MyBookingsPage.jsx and hook up the /my-bookings route and navbar dropdown link?"

#### Favorites / Wishlist Feature

- "how do i add a Favorite model, serializer, viewset, and /favorites/ route in django with a unique user and property constraint?"
- "how do i build favorites.js, useFavorites.js, and FavoritesPage.jsx and wire up the Save/Saved button in PropertyDetailsPage.jsx?"
- "getting apiClient.get is not a function on /favorites, how do i update favorites.js to use our fetch apiClient wrapper instead of axios?"
- "git checkout -f reverted my tracked files and /favorites/ is returning 404, how do i add back the Favorite backend code and frontend imports?"
- "git merge origin/main is blocked by prompts_template_duplicate_for_Robert_Kelly, how do i clear that file and finish the merge?"