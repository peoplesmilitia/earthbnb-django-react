from datetime import date

from django.contrib.auth import get_user_model
from rest_framework import serializers

from booking_app.models import Amenity, Booking, Favorite, Property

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
            "latitude",
            "longitude",
            "status",
            "average_rating",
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
            "latitude",
            "longitude",
            "status",
            "average_rating",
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

    def validate_latitude(self, value):
        if value is not None and not -90 <= value <= 90:
            raise serializers.ValidationError("Latitude must be between -90 and 90.")
        return value

    def validate_longitude(self, value):
        if value is not None and not -180 <= value <= 180:
            raise serializers.ValidationError("Longitude must be between -180 and 180.")
        return value


class BookingSerializer(serializers.ModelSerializer):
    property_name = serializers.CharField(source="property.name", read_only=True)
    property_city = serializers.CharField(source="property.city", read_only=True)
    property_country = serializers.CharField(source="property.country", read_only=True)
    guest_name = serializers.CharField(source="guest.username", read_only=True)
    nightly_rate = serializers.DecimalField(max_digits=8, decimal_places=2, read_only=True)
    num_nights = serializers.IntegerField(read_only=True)
    subtotal = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)
    total_price = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)

    class Meta:
        model = Booking
        fields = (
            "id",
            "property",
            "property_name",
            "property_city",
            "property_country",
            "guest",
            "guest_name",
            "check_in_date",
            "check_out_date",
            "num_guests",
            "nightly_rate",
            "num_nights",
            "subtotal",
            "total_price",
            "status",
            "created_at",
            "updated_at",
        )
        read_only_fields = ("status", "guest", "created_at", "updated_at")

    def validate(self, attrs):
        prop = attrs.get("property", getattr(self.instance, "property", None))
        check_in = attrs.get("check_in_date", getattr(self.instance, "check_in_date", None))
        check_out = attrs.get("check_out_date", getattr(self.instance, "check_out_date", None))
        num_guests = attrs.get("num_guests", getattr(self.instance, "num_guests", None))
        user = self.context["request"].user

        if check_in >= check_out:
            raise serializers.ValidationError("Check-in must be before check-out.")
        if check_in < date.today():
            raise serializers.ValidationError("Check-in cannot be in the past.")
        if num_guests > prop.max_guests:
            raise serializers.ValidationError("Too many guests for this property.")
        if prop.status != Property.STATUS_PUBLISHED:
            raise serializers.ValidationError("This property is not available.")
        if prop.host_id == user.pk:
            raise serializers.ValidationError("You cannot book your own property.")

        overlapping = Booking.objects.filter(
            property=prop,
            status__in=(Booking.STATUS_PENDING, Booking.STATUS_CONFIRMED),
            check_in_date__lt=check_out,
            check_out_date__gt=check_in,
        )
        if self.instance is not None:
            overlapping = overlapping.exclude(pk=self.instance.pk)
        if overlapping.exists():
            raise serializers.ValidationError("These dates are already booked.")

        return attrs

    def create(self, validated_data):
        validated_data["guest"] = self.context["request"].user
        return super().create(validated_data)


class FavoriteSerializer(serializers.ModelSerializer):
    property_details = ReadOnlyPropertySerializer(source="property", read_only=True)

    class Meta:
        model = Favorite
        fields = ("id", "user", "property", "property_details", "created_at")
        read_only_fields = ("user", "created_at")

    def validate_property(self, value):
        user = self.context["request"].user
        if value.status != Property.STATUS_PUBLISHED and value.host_id != user.pk:
            raise serializers.ValidationError("This property is not available.")
        if Favorite.objects.filter(user=user, property=value).exists():
            raise serializers.ValidationError("This property is already in your favorites.")
        return value

    def create(self, validated_data):
        validated_data["user"] = self.context["request"].user
        return super().create(validated_data)