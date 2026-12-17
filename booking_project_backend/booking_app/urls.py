from rest_framework.routers import DefaultRouter

from booking_app.views import BookingViewSet, FavoriteViewSet, PropertyViewSet

router = DefaultRouter()
router.register("properties", PropertyViewSet, basename="property")
router.register("bookings", BookingViewSet, basename="booking")
router.register("favorites", FavoriteViewSet, basename="favorite")

urlpatterns = router.urls
