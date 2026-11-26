from django.conf import settings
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
    TYPE_CHOICES = [
        (TYPE_APARTMENT, "Apartment"),
        (TYPE_HOUSE, "House"),
        (TYPE_CONDO, "Condo"),
        (TYPE_CABIN, "Cabin"),
        (TYPE_VILLA, "Villa"),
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
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default=STATUS_DRAFT)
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