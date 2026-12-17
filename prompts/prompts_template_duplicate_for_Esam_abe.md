# AI Usage - Esam Abe

## Tools used
- Claude (chat): explaining errors,  reviewing teammates' PRs, standup notes
- Claude Code: bonus features (Edit Property page, Map view), the pre-submission review, and the final fixes

## Part 1 - Setup
Used AI to fix environment and migration errors.
- "getting ModuleNotFoundError corsheaders and rest_framework, how do i fix it"
- "i have .venv and venv folders, which one am i supposed to use"
- "InconsistentMigrationHistory error when i run migrate, what does it mean"
- "why does git show binary files differ for requirements.txt"

## Part 2 - Property models and API (2.1-2.4)
Used AI to understand the models and how to set up filters and viewset actions.
- "what does amenity mean and how do i make a many to many with a through model"
- "how do i filter by price range, amenities and check in/check out dates with django-filter"
- "how do i add host_properties and host_stats actions to the viewset"
- "i get 401 unauthorized in the browsable api, how do i test it"

## Part 4 - Tests (4.1, 4.2, 4.4)
Used AI to understand test errors and how to check coverage.
- "how do i write APITestCase tests for create, update and delete"
- "tests say LookupError for Booking model, why"
- "the retrieve endpoint changed to AllowAny on main, how do i update my tests"
- "how do i run coverage and see the report"

## Part 5 - API functions and hooks (5.2.3, 5.4.4, 5.4.5, host hooks)
Used AI to check how to build the query string and set up TanStack Query.
- "how do i build the query string for fetchProperties from the filters object"
- "how do i send multiple amenities in the url"
- "what should the query key be for useProperties so it refetches when filters change"

## Part 6 - Forms and filters (6.3.1, 6.3.2, 6.3.3, 6.3.5)
Used AI to fix bugs in the price slider and the forms.
- "how do i make a min and max price slider so min can't go past max"
- "the max slider starts at 0, why"
- "how do i reset page to 1 when a filter changes"
- "how do i redirect to the host page after the listing saves"

## Part 7 - Property components (7.1.1, 7.1.2, 7.1.3)
Used AI to follow the TODO stubs and fix prop issues.
- "help me follow the TODO stub for SearchResults with the skeleton loading cards"
- "how do i disable the next button on the last page"
- "the backend sends name not title, how should PropertyCard handle that"

## Part 8 - Host components (8.1.4)
Used AI to set up the status dropdown and refresh the table.
- "how do i make a daisyui dropdown that changes the property status with a PATCH"
- "how do i refresh the host properties table after the status changes"

## Part 9 - Pages (9.1.1, 9.1.4)
Used AI to set up the page layouts.
- "how do i put the filters in the drawer sidebar on the home page"
- "how do i show photos, amenities and the host on the property details page"
- "how do i wrap my pages in MainLayout"

## Bonus - Edit Property page and Map view (#149, #148)
Used Claude Code to build these, then reviewed and tested them myself.
- "build an edit property page that pre-fills the form and saves with PATCH, reuse the add listing form"
- "add a leaflet map view that shows the search results as markers"
- "the map is empty, add latitude and longitude to the sample data"

## Final review and fixes
Used Claude Code to check the project before submitting, then tested the site in the browser.
- "check the whole project against the README instructions and rubric, don't change anything yet"
- "fix the issues from the review like booking cancel, property types and flake8"
- "add a 404 page and fix the button colours"
- "split the changes into separate PRs"



- "review my teammate's PR and give me feedback i can send on discord"
- "give me a quick standup for today"
- "what did i work on since the last standup"
