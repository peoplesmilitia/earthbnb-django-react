import builtins
from decimal import Decimal

from django.conf import settings
from django.db import models


class Booking(models.Model):
    class Status(models.TextChoices):
        PENDING = "pending", "Pending"
        CONFIRMED = "confirmed", "Confirmed"
        CANCELLED = "cancelled", "Cancelled"
        COMPLETED = "completed", "Completed"

    property = models.ForeignKey(
        "Property",
        on_delete=models.CASCADE,
        related_name="bookings",
    )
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
        choices=Status.choices,
        default=Status.PENDING,
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-check_in_date"]

    def __str__(self):
        return (
            f"Booking #{self.pk} - {self.property} "
            f"({self.check_in_date} -> {self.check_out_date})"
        )

    # The field above shadows the name `property` inside this class body,
    # so the real decorator is reached through the builtins module.
    @builtins.property
    def num_nights(self) -> int:
        if not (self.check_in_date and self.check_out_date):
            return 0
        return max((self.check_out_date - self.check_in_date).days, 0)

    @builtins.property
    def nightly_rate(self) -> Decimal:
        return self.property.price_per_night

    @builtins.property
    def subtotal(self) -> Decimal:
        return self.nightly_rate * self.num_nights

    @builtins.property
    def total_price(self) -> Decimal:
        return self.subtotal
