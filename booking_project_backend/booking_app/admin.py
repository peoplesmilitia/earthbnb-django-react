from django.contrib import admin

from booking_app.models import Amenity, Booking, Property, PropertyAmenity

admin.site.register(Amenity)
admin.site.register(Property)
admin.site.register(PropertyAmenity)


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "property",
        "guest",
        "check_in_date",
        "check_out_date",
        "num_guests",
        "status",
        "total_price",
    )
    search_fields = ("property__name", "guest__username")
