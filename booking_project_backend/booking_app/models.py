import builtins
from decimal import Decimal

from django.conf import settings
from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models


class Amenity(models.Model):
    name = models.CharField(max_length=100)
    description = models.TextField(blank=True)

    class Meta:
        verbose_name_plural = "amenities"

    def __str__(self):
        return self.name


class Property(models.Model):
    TYPE_APARTMENT = "apartment"
    TYPE_HOUSE = "house"
    TYPE_CONDO = "condo"
    TYPE_CABIN = "cabin"
    TYPE_VILLA = "villa"
    TYPE_TOWNHOUSE = "townhouse"
    TYPE_COTTAGE = "cottage"
    TYPE_STUDIO = "studio"
    TYPE_ROOM = "room"
    TYPE_OTHER = "other"
    TYPE_CHOICES = [
        (TYPE_APARTMENT, "Apartment"),
        (TYPE_HOUSE, "House"),
        (TYPE_CONDO, "Condo"),
        (TYPE_CABIN, "Cabin"),
        (TYPE_VILLA, "Villa"),
        (TYPE_TOWNHOUSE, "Townhouse"),
        (TYPE_COTTAGE, "Cottage"),
        (TYPE_STUDIO, "Studio"),
        (TYPE_ROOM, "Room"),
        (TYPE_OTHER, "Other"),
    ]

    STATUS_PUBLISHED = "published"
    STATUS_DRAFT = "draft"
    STATUS_PAUSED = "paused"
    STATUS_ARCHIVED = "archived"
    STATUS_CHOICES = [
        (STATUS_PUBLISHED, "Published"),
        (STATUS_DRAFT, "Draft"),
        (STATUS_PAUSED, "Paused"),
        (STATUS_ARCHIVED, "Archived"),
    ]

    name = models.CharField(max_length=255)
    description = models.TextField()
    property_type = models.CharField(max_length=20, choices=TYPE_CHOICES, default=TYPE_HOUSE)
    address = models.CharField(max_length=255)
    city = models.CharField(max_length=100)
    country = models.CharField(max_length=100)
    bedrooms = models.IntegerField()
    bathrooms = models.IntegerField()
    max_guests = models.IntegerField()
    price_per_night = models.DecimalField(max_digits=8, decimal_places=2)
    latitude = models.DecimalField(max_digits=9, decimal_places=6, null=True, blank=True)
    longitude = models.DecimalField(max_digits=9, decimal_places=6, null=True, blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default=STATUS_DRAFT)
    average_rating = models.DecimalField(
        max_digits=3,
        decimal_places=2,
        null=True,
        blank=True,
        validators=[MinValueValidator(Decimal("0.00")), MaxValueValidator(Decimal("5.00"))],
    )
    host = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="properties",
    )
    amenities = models.ManyToManyField(
        Amenity,
        through="PropertyAmenity",
        related_name="properties",
        blank=True,
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name_plural = "properties"

    def __str__(self):
        return f"{self.name} ({self.city}, {self.country})"


class PropertyAmenity(models.Model):
    property = models.ForeignKey(
        Property,
        on_delete=models.CASCADE,
        related_name="property_amenities",
    )
    amenity = models.ForeignKey(
        Amenity,
        on_delete=models.CASCADE,
        related_name="property_amenities",
    )

    class Meta:
        verbose_name_plural = "property amenities"

    def __str__(self):
        return f"{self.property} — {self.amenity}"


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
        choices=STATUS_CHOICES,
        default=STATUS_PENDING,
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


class Favorite(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="favorites",
    )
    property = models.ForeignKey(
        Property,
        on_delete=models.CASCADE,
        related_name="favorited_by",
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        constraints = [
            models.UniqueConstraint(
                fields=["user", "property"],
                name="unique_user_property_favorite",
            )
        ]

    def __str__(self):
        return f"{self.user} -> {self.property}"