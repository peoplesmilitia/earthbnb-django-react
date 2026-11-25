from datetime import date

from rest_framework import serializers

from .models import Booking


class BookingSerializer(serializers.ModelSerializer):
    property_name = serializers.CharField(source="property.title", read_only=True)
    guest_name = serializers.CharField(source="guest.username", read_only=True)

    class Meta:
        model = Booking
        fields = (
            "id",
            "property",
            "property_name",
            "guest",
            "guest_name",
            "check_in_date",
            "check_out_date",
            "num_guests",
            "total_price",
            "status",
            "created_at",
            "updated_at",
        )
        read_only_fields = ("total_price", "status", "guest", "created_at", "updated_at")

    def validate(self, attrs):
        property = attrs["property"]
        check_in = attrs["check_in_date"]
        check_out = attrs["check_out_date"]
        user = self.context["request"].user

        if check_in >= check_out:
            raise serializers.ValidationError("Check-in must be before check-out.")
        if check_in < date.today():
            raise serializers.ValidationError("Check-in cannot be in the past.")

        if attrs["num_guests"] > property.max_guests:
            raise serializers.ValidationError("Too many guests for this property.")

        if property.status != "active":
            raise serializers.ValidationError("This property is not available.")
        if property.host == user:
            raise serializers.ValidationError("You cannot book your own property.")

        overlapping = Booking.objects.filter(
            property=property,
            status__in=(Booking.STATUS_PENDING, Booking.STATUS_CONFIRMED),
            check_in_date__lt=check_out,
            check_out_date__gt=check_in,
        )
        if overlapping.exists():
            raise serializers.ValidationError("These dates are already booked.")

        return attrs

    def create(self, validated_data):
        nights = (validated_data["check_out_date"] - validated_data["check_in_date"]).days
        validated_data["total_price"] = nights * validated_data["property"].price_per_night
        validated_data["guest"] = self.context["request"].user
        return Booking.objects.create(**validated_data)
