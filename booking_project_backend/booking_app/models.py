from django.conf import settings
from django.db import models 

class Booking(models.Model):
	STATUS_PENDING = "pending"
	STATUS_CONFIRMED = "confirmed"
	STATUS_CANCELLED = "cancelled"
	STATUS_COMPLETED = "completed"
	STATUS_CHOICES = [
		(STATUS_PENDING, "Pending"),
		(STATUS_CONFIRMED, "Confirmed"),
		(STATUS_CANCELLED, "Cancelled"),
		(STATUS_COMPLETED, "Completed"),
	]
	
	property = models.ForeignKey(
		Property,
		on_delete=models.CASCADE,
		related_name="bookings",
		guest = models.ForeignKey(
			settings.AUTH_USER_MODEL,
			on_delete=models.CASCADE,
			related_name="bookings",
		)
		check_in_date = models.DateField()
		check_out_date = models.DateField()
		num_guests = models.PositiveIntegerField()
		status = models.CharField(
			max_length=20,
			choices=STATUS_CHOICES,
			default=STATUS_PENDING
		)
		created_at = models.DateTimeField(auto_now_add=True)
		updated_at = models.DateTimeField(auto_now=True)

		@property
		def num_nights(self):
			return(self.check_out_date - self.check_in_date).days

		@property
		def nightly_rate(self):
			return self.property.price_per_night

		@property
		def subtotal(self):
			return self.nightly_rate * self.num_nights

		@property
		def total_price(self):
			return self.subtotal

		def __str__(self):
			return f"Booking #{self.pk} - {self.guest}"
	)
