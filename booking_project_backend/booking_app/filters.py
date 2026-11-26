# Filter here.
import django_filters
from django.apps import apps

from booking_app.models import Amenity, Property


class PropertyFilter(django_filters.FilterSet):
    city = django_filters.CharFilter(field_name="city", lookup_expr="iexact")
    country = django_filters.CharFilter(field_name="country", lookup_expr="iexact")
    property_type = django_filters.ChoiceFilter(choices=Property.TYPE_CHOICES)
    status = django_filters.ChoiceFilter(choices=Property.STATUS_CHOICES)
    min_price = django_filters.NumberFilter(field_name="price_per_night", lookup_expr="gte")
    max_price = django_filters.NumberFilter(field_name="price_per_night", lookup_expr="lte")
    bedrooms = django_filters.NumberFilter(field_name="bedrooms", lookup_expr="gte")
    max_guests = django_filters.NumberFilter(field_name="max_guests", lookup_expr="gte")
    host = django_filters.NumberFilter(field_name="host__id")
    amenities = django_filters.ModelMultipleChoiceFilter(
        field_name="amenities",
        queryset=Amenity.objects.all(),
        conjoined=True,
    )
    check_in_date = django_filters.DateFilter(method="filter_availability")
    check_out_date = django_filters.DateFilter(method="filter_availability")

    class Meta:
        model = Property
        fields = (
            "city",
            "country",
            "property_type",
            "status",
            "min_price",
            "max_price",
            "bedrooms",
            "max_guests",
            "host",
            "amenities",
        )

    def filter_availability(self, queryset, name, value):
        # Only run once, when both dates are given.
        if name != "check_in_date":
            return queryset

        check_in = self.form.cleaned_data.get("check_in_date")
        check_out = self.form.cleaned_data.get("check_out_date")
        if not check_in or not check_out:
            return queryset

        # A booking overlaps if it starts before our check-out
        # AND ends after our check-in.
        Booking = apps.get_model("booking_app", "Booking")
        booked_property_ids = Booking.objects.filter(
            status__in=("pending", "confirmed"),
            check_in_date__lt=check_out,
            check_out_date__gt=check_in,
        ).values("property_id")

        return queryset.exclude(id__in=booked_property_ids)