from rest_framework.routers import DefaultRouter

from booking_app.views import BookingViewSet, PropertyViewSet

router = DefaultRouter()
router.register("properties", PropertyViewSet, basename="property")
router.register("bookings", BookingViewSet, basename="booking")

urlpatterns = router.urls
