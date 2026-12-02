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
