from django.contrib.auth import get_user_model
from rest_framework import serializers

from booking_app.models import Amenity, Property

User = get_user_model()


class AmenitySerializer(serializers.ModelSerializer):
    class Meta:
        model = Amenity
        fields = ("id", "name", "description")


class HostSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ("id", "username", "email")


class ReadOnlyPropertySerializer(serializers.ModelSerializer):
    amenities = AmenitySerializer(many=True, read_only=True)
    host = HostSerializer(read_only=True)

    class Meta:
        model = Property
        fields = (
            "id",
            "name",
            "description",
            "property_type",
            "address",
            "city",
            "country",
            "bedrooms",
            "bathrooms",
            "max_guests",
            "price_per_night",
            "status",
            "host",
            "amenities",
            "created_at",
            "updated_at",
        )


class CreateUpdatePropertySerializer(serializers.ModelSerializer):
    amenities = serializers.PrimaryKeyRelatedField(
        many=True, queryset=Amenity.objects.all(), required=False
    )

    class Meta:
        model = Property
        fields = (
            "id",
            "name",
            "description",
            "property_type",
            "address",
            "city",
            "country",
            "bedrooms",
            "bathrooms",
            "max_guests",
            "price_per_night",
            "status",
            "amenities",
        )

    def validate_price_per_night(self, value):
        if value <= 0:
            raise serializers.ValidationError("Price per night must be greater than 0.")
        return value

    def validate_max_guests(self, value):
        if value < 1:
            raise serializers.ValidationError("Max guests must be at least 1.")
        return value

    def validate_bedrooms(self, value):
        if value < 0:
            raise serializers.ValidationError("Bedrooms cannot be negative.")
        return value

    def validate_bathrooms(self, value):
        if value < 0:
            raise serializers.ValidationError("Bathrooms cannot be negative.")
        return value