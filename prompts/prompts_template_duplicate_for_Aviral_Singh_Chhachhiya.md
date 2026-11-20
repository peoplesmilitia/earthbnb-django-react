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

#### 1.1 Project Initialization

- "How do i set up a venv, install everything from requirements.txt, and run the initial migrations?"
- "I have two apps called core and booking_app in my django project. How do i register them in settings.py?"

#### 1.2 Install and Configure Dependencies

- "I just installed djangorestframework, djangorestframework-simplejwt, django-cors-headers, and django-filter. How do i add them to settings.py?"
- "How do i configure REST_FRAMEWORK in settings.py to use JWT authentication?"
- "Can you write the SIMPLE_JWT config with a 60 minute access token and 1 day refresh token, and set up CORS so local frontend requests work?"

#### 1.3 Create and Configure the Custom User Model

- "Write a custom user model in core/models.py that extends AbstractUser and adds a role field for guest, host, and admin."
- "What do i change in settings.py so django uses my custom user model?"
- "What commands do i run to create and apply the migrations for the new user model?"
- "I got ValueError: Related model 'core.user' cannot be resolved when running migrate, how do i fix that and redo my migrations?"
- "Write a CustomUserAdmin class in core/admin.py so the role field shows up in the django admin panel."
- "I forgot to save my installed packages to requirements.txt earlier, what command updates it?"