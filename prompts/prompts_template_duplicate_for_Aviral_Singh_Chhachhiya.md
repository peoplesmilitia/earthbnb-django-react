# AI Usage - Aviral Singh Chhachhiya

## Tools Used

- List the AI tools you used here, for example:
  - ChatGPT
  - GitHub Copilot
  - Claude Code
  - etc.

- Gemini

## Prompts Used

Group your prompts by feature or functionality, and provide the specific prompts you used for each. For example:

### FEATURE NAME HERE

- sample prompt here as a list example: "Write the tests for my sample backend endpoint using unittest"

### Part 1: Backend Setup, Configuration, and Authentication

### 1.1 Project Initialization

- "I just cloned a django starter repo on windows, how do i create a virtual environment, install the requirements, and get the database set up?"
- "Where in settings.py do i need to add my local apps (core and booking_app) so django recognizes them?"

### 1.2 Install and Configure Dependencies

- "I installed drf, simplejwt, cors-headers, and django-filter for my backend. Can you show me how to wire them into settings.py with JWT auth and CORS enabled for local development?"
- "How do i set the JWT token lifetimes in settings.py if i want access tokens to expire in an hour and refresh tokens in a day?"

### 1.3 Create and Configure the Custom User Model

- "How do i make a custom user model in django using AbstractUser so each user can have a role like guest, host, or admin?"
- "I switched AUTH_USER_MODEL to my new model and now manage.py migrate is throwing a ValueError saying 'core.user' cannot be resolved. How do i fix this?"
- "My custom user model works now, how do i register it in admin.py so i can actually see and edit the role field in the admin dashboard?"