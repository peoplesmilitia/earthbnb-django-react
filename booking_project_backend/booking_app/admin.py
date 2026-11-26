from django.contrib import admin 
from .models import Booking

@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
	list_display = ("id", "property", "guest", "check_in_date", 
									"check_out_date", "num_guests", "status",
									"total_price")
	search_fields = ("property__title", "guest__username")
