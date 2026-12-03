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

### 5.1 Initialize React Project and Install Dependencies

- "how do i initialize the react vite project, install react-router-dom, tanstack query, and daisyui, and set up the folder structure?"
- "where and how can i set up the backend api url, do i create new files if so where?"

### 5.2 Create API Client Layer

- "how do i set up apiClient in src/api/client.js to attach the jwt token and automatically refresh it when a request returns 401?"
- "how do i stop apiClient from sending multiple refresh requests at the same time if a few api calls fail with 401 together?"
- "how do i write the registerUser, loginUser, refreshToken, and fetchMe functions in src/api/auth.js using apiClient?"

### 5.3 Create Context Providers

- "how do i create AuthContext to save the user info and jwt tokens in localStorage and keep them loaded when the page refreshes?"
- "how do i hook AuthContext's refresh and logout functions into apiClient so expired tokens log the user out automatically?"
- "how do i make a toast notification context in react that auto-hides the alert after 3.5 seconds using daisyui?"

### 5.4 Create Custom Hooks

- "how do i make a useAuth hook so components can easily get the logged in user, login, and logout functions?"
- "how do i write the useNotification hook to trigger the toast notifications from any component?"