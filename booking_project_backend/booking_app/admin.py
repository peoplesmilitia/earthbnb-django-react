# Your code here.
from django.contrib import admin

from booking_app.models import Amenity, Property, PropertyAmenity

admin.site.register(Amenity)
admin.site.register(Property)
admin.site.register(PropertyAmenity)
