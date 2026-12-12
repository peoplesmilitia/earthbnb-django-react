# AI Usage - Aviral Singh Chhachhiya

## Tools Used

- Gemini

## Prompts Used

Group your prompts by feature or functionality, and provide the specific prompts you used for each. For example:

### FEATURE NAME HERE

- sample prompt here as a list example: "Write the tests for my sample backend endpoint using unittest"

### Part 1: Backend Setup, Configuration, and Authentication

### 1.1 Project Initialization

- "just cloned the django starter repo on windows, how do i set up the venv, install requirements, and run migrations?"
- "where in settings.py do i add core and booking_app?"

### 1.2 Install and Configure Dependencies

- "how do i configure drf, simplejwt, cors-headers, and django-filter in settings.py for local dev?"
- "where in settings.py do i change the jwt access token to 1 hour and refresh token to 1 day?"

### 1.3 Create and Configure the Custom User Model

- "how do i set up a custom user model with AbstractUser that has guest, host, and admin roles?"
- "switched AUTH_USER_MODEL to my custom user and now migrate gives a ValueError saying core.user cant be resolved, how do i fix it?"
- "how do i register my custom user model in admin.py so the role field shows up in the admin panel?"

### 1.4 Create Authentication Endpoints

- "how do i make a UserSerializer that returns id, username, email, and role but hides the password when creating a user?"
- "whats the cleanest way to write the register view and the me view in core/views.py using drf?"
- "how do i hook up the register, login, refresh, and me routes in core/urls.py and link them to v1/auth/ in the main urls.py?"
- "how do i validate role and email in UserSerializer so users cant register as admin or use duplicate emails?"

### Part 4: Testing

### 4.4 Create Tests for Authentication

- "where should test_auth.py go in the project structure so manage.py test discovers it automatically?"
- "how do i write drf APITestCase tests for user registration, duplicate username/email validation, jwt login, token refresh, and the /me/ endpoint?"

### Part 5: Frontend Setup, API Client, and Authentication

### 5.1 - Initialize react dependencies and vite env config

- "how do i initialize the react vite project, install react-router-dom, tanstack query, and daisyui, and set up the folder structure?"
- "where and how can i set up the backend api url, do i create new files if so where?"

### 5.2.1 - Implement Base API Client with 401 Refresh Bridge

- "how do i set up apiClient in src/api/client.js to attach the jwt token and refresh it on 401?"
- "how do i stop apiClient from sending multiple refresh requests at the same time?"

### 5.2.2, 5.3.1, 5.4.1 - Create auth api context and hook

- "how do i write registerUser, loginUser, refreshToken, and fetchMe in src/api/auth.js?"
- "how do i create AuthContext to save user info and tokens in localStorage?"
- "how do i connect AuthContext refresh and logout to apiClient?"
- "how do i make a useAuth hook for AuthContext?"

### 5.3.3, 5.4.3 - Create Toast Notification Context and Hook

- "how do i make a toast notification context in react that auto-hides after 3.5 seconds using daisyui?"
- "how do i write the useNotification hook to trigger notifications from any component?"

### Part 6: Layout, Authentication, and Form Components

### 6.1.1 - Create Navbar Component

- "how do i update Navbar.jsx with useAuth so it shows the user's initial avatar, username, a conditional 'My Host Profile' link for hosts, and a sign out button when logged in?"
- "how do i render a daisyui dropdown in Navbar.jsx that falls back to a 'Sign In' button when no user is authenticated?"

### 6.1.3 - Create MainLayout Component

- "how do i create MainLayout.jsx in src/components/layout/ to wrap pages with Navbar and conditionally render DrawerLayout when a sidebar prop is passed?"

### 6.2.1 - Create ProtectedRoute Component

- "how do i create ProtectedRoute.jsx in src/components/auth/ to redirect unauthenticated users to /login while preserving the return url in router state?"
- "how do i add an optional requiredRole prop to ProtectedRoute.jsx that renders an 'Unauthorized' message when the user's role doesn't match?"
