from datetime import date, timedelta

from django.db.models import Q
from django.utils import timezone
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework import mixins, status, viewsets
from rest_framework.decorators import action
from rest_framework.filters import SearchFilter
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response

from booking_app.filters import PropertyFilter
from booking_app.models import Booking, Property
from booking_app.pagination import PropertyPagination
from booking_app.serializers import (
    BookingSerializer,
    CreateUpdatePropertySerializer,
    ReadOnlyPropertySerializer,
)
from core.permissions import IsHostUser, IsPropertyHost


class PropertyViewSet(viewsets.ModelViewSet):
    queryset = (
        Property.objects.select_related("host")
        .prefetch_related("amenities")
        .order_by("-created_at")
    )
    pagination_class = PropertyPagination
    filter_backends = [DjangoFilterBackend, SearchFilter]
    filterset_class = PropertyFilter
    search_fields = ["name", "description", "city", "country"]

    def get_queryset(self):
        user = self.request.user
        if self.action == "list" and "status" not in self.request.query_params:
            return self.queryset.filter(status=Property.STATUS_PUBLISHED)
        if self.action in ("list", "retrieve"):
            visible = Q(status=Property.STATUS_PUBLISHED)
            if user.is_authenticated:
                visible |= Q(host=user)
            return self.queryset.filter(visible)
        return self.queryset

    def get_permissions(self):
        if self.action in ("list", "retrieve"):
            return [AllowAny()]
        if self.action in ("create", "host_properties", "host_stats"):
            return [IsAuthenticated(), IsHostUser()]
        if self.action in ("update", "partial_update", "destroy"):
            return [IsAuthenticated(), IsHostUser(), IsPropertyHost()]
        return [IsAuthenticated()]

    def get_serializer_class(self):
        if self.action in ("create", "update", "partial_update"):
            return CreateUpdatePropertySerializer
        return ReadOnlyPropertySerializer

    def perform_create(self, serializer):
        serializer.save(host=self.request.user)

    @action(detail=False, methods=["get"])
    def host_properties(self, request):
        properties = self.queryset.filter(host=request.user)
        status_filter = request.query_params.get("status")
        if status_filter:
            properties = properties.filter(status=status_filter)

        page = self.paginate_queryset(properties)
        serializer = ReadOnlyPropertySerializer(page, many=True)
        return self.get_paginated_response(serializer.data)

    @action(detail=False, methods=["get"])
    def host_stats(self, request):
        thirty_days_ago = timezone.now() - timedelta(days=30)
        recent_bookings = (
            Booking.objects.filter(
                property__host=request.user,
                created_at__gte=thirty_days_ago,
            )
            .exclude(status=Booking.STATUS_CANCELLED)
            .select_related("property")
        )

        earnings = sum(
            booking.total_price
            for booking in recent_bookings
            if booking.status in (Booking.STATUS_CONFIRMED, Booking.STATUS_COMPLETED)
        )

        return Response(
            {
                "total_listings": Property.objects.filter(host=request.user).count(),
                "bookings_last_30_days": recent_bookings.count(),
                "earnings_last_30_days": earnings,
            }
        )


class BookingViewSet(
    mixins.CreateModelMixin,
    mixins.ListModelMixin,
    viewsets.GenericViewSet,
):
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return (
            Booking.objects.filter(guest=self.request.user)
            .select_related("property", "guest")
            .order_by("check_in_date")
        )

    def perform_create(self, serializer):
        serializer.save(guest=self.request.user)

    @action(detail=True, methods=["post"])
    def cancel(self, request, pk=None):
        booking = self.get_object()
        if booking.status in (Booking.STATUS_CANCELLED, Booking.STATUS_COMPLETED) or booking.check_in_date < date.today():
            return Response(
                {"detail": "This booking cannot be cancelled."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        booking.status = Booking.STATUS_CANCELLED
        booking.save(update_fields=["status", "updated_at"])
        return Response(self.get_serializer(booking).data)