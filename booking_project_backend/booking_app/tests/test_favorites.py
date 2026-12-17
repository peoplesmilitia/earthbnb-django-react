from django.contrib.auth import get_user_model
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase

from booking_app.models import Favorite, Property

User = get_user_model()


class FavoriteAPITests(APITestCase):
    def setUp(self):
        self.guest = User.objects.create_user(
            username="guest1",
            email="guest1@example.com",
            password="password123",
            role="guest",
        )
        self.other_guest = User.objects.create_user(
            username="guest2",
            email="guest2@example.com",
            password="password123",
            role="guest",
        )
        self.host = User.objects.create_user(
            username="host1",
            email="host1@example.com",
            password="password123",
            role="host",
        )
        self.published_property = Property.objects.create(
            name="Published House",
            description="A nice house",
            property_type=Property.TYPE_HOUSE,
            address="123 Main St",
            city="Edmonton",
            country="Canada",
            bedrooms=2,
            bathrooms=1,
            max_guests=4,
            price_per_night="150.00",
            status=Property.STATUS_PUBLISHED,
            host=self.host,
        )
        self.draft_property = Property.objects.create(
            name="Draft House",
            description="Not ready yet",
            property_type=Property.TYPE_HOUSE,
            address="456 Hidden St",
            city="Edmonton",
            country="Canada",
            bedrooms=2,
            bathrooms=1,
            max_guests=4,
            price_per_night="200.00",
            status=Property.STATUS_DRAFT,
            host=self.host,
        )
        self.list_url = reverse("favorite-list")

    def test_add_favorite(self):
        self.client.force_authenticate(user=self.guest)
        response = self.client.post(
            self.list_url,
            {"property": self.published_property.id},
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Favorite.objects.count(), 1)

    def test_add_duplicate_favorite_returns_400(self):
        Favorite.objects.create(user=self.guest, property=self.published_property)
        self.client.force_authenticate(user=self.guest)
        response = self.client.post(
            self.list_url,
            {"property": self.published_property.id},
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_add_draft_property_returns_400(self):
        self.client.force_authenticate(user=self.guest)
        response = self.client.post(
            self.list_url,
            {"property": self.draft_property.id},
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_delete_other_users_favorite_returns_404(self):
        favorite = Favorite.objects.create(
            user=self.other_guest,
            property=self.published_property,
        )
        self.client.force_authenticate(user=self.guest)
        detail_url = reverse("favorite-detail", args=[favorite.id])
        response = self.client.delete(detail_url)
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)
        self.assertTrue(Favorite.objects.filter(pk=favorite.id).exists())

    def test_list_returns_only_own_favorites(self):
        Favorite.objects.create(user=self.guest, property=self.published_property)
        Favorite.objects.create(user=self.other_guest, property=self.published_property)
        self.client.force_authenticate(user=self.guest)
        response = self.client.get(self.list_url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        results = response.data["results"] if isinstance(response.data, dict) else response.data
        self.assertEqual(len(results), 1)
        self.assertEqual(results[0]["user"], self.guest.id)
