# viewsets here.
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework import viewsets
from rest_framework.filters import SearchFilter
from rest_framework.permissions import AllowAny, IsAuthenticated

from booking_app.filters import PropertyFilter
from booking_app.models import Property
from booking_app.pagination import PropertyPagination
from booking_app.serializers import (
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

    def get_permissions(self):
        if self.action == "list":
            return [AllowAny()]
        if self.action == "create":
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