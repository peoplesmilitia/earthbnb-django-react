from django.contrib.auth import get_user_model
from rest_framework.test import APITestCase

from booking_app.models import Property

User = get_user_model()


class PropertySearchTestCase(APITestCase):
    def setUp(self):
        self.host = User.objects.create_user(
            username='host',
            password='testpass123',
            role='host',
        )
        self.loft = Property.objects.create(
            name='Sunny Loft',
            description='Bright open space with a skyline view.',
            property_type=Property.TYPE_APARTMENT,
            address='10 Jasper Ave',
            city='Edmonton',
            country='Canada',
            bedrooms=1,
            bathrooms=1,
            max_guests=2,
            price_per_night='90.00',
            status=Property.STATUS_PUBLISHED,
            host=self.host,
        )
        self.cabin = Property.objects.create(
            name='Mountain Cabin',
            description='Cozy wooden cabin near hiking trails.',
            property_type=Property.TYPE_CABIN,
            address='5 Trail Rd',
            city='Banff',
            country='Canada',
            bedrooms=2,
            bathrooms=1,
            max_guests=4,
            price_per_night='180.00',
            status=Property.STATUS_PUBLISHED,
            host=self.host,
        )
        self.villa = Property.objects.create(
            name='Ocean Villa',
            description='Private pool and sunny beach access.',
            property_type=Property.TYPE_VILLA,
            address='1 Playa St',
            city='Cancun',
            country='Mexico',
            bedrooms=4,
            bathrooms=3,
            max_guests=8,
            price_per_night='450.00',
            status=Property.STATUS_PUBLISHED,
            host=self.host,
        )

    def search(self, params):
        response = self.client.get('/api/v1/properties/', params)
        self.assertEqual(response.status_code, 200)
        return sorted(p['name'] for p in response.data['results'])

    def test_search_by_title(self):
        self.assertEqual(self.search({'search': 'Loft'}), ['Sunny Loft'])

    def test_search_by_partial_title(self):
        self.assertEqual(self.search({'search': 'Mount'}), ['Mountain Cabin'])

    def test_search_by_description(self):
        self.assertEqual(self.search({'search': 'hiking'}), ['Mountain Cabin'])

    def test_search_by_city(self):
        self.assertEqual(self.search({'search': 'Banff'}), ['Mountain Cabin'])

    def test_search_by_country(self):
        self.assertEqual(self.search({'search': 'Mexico'}), ['Ocean Villa'])

    def test_search_is_case_insensitive(self):
        self.assertEqual(self.search({'search': 'eDmOnToN'}), ['Sunny Loft'])

    def test_search_returns_multiple_results(self):
        self.assertEqual(self.search({'search': 'sunny'}), ['Ocean Villa', 'Sunny Loft'])

    def test_search_by_country_returns_multiple_results(self):
        self.assertEqual(
            self.search({'search': 'canada'}), ['Mountain Cabin', 'Sunny Loft']
        )

    def test_search_with_no_results(self):
        self.assertEqual(self.search({'search': 'castle'}), [])

    def test_search_combined_with_filter(self):
        self.assertEqual(
            self.search({'search': 'canada', 'max_price': 100}), ['Sunny Loft']
        )

    def test_search_combined_with_type_filter(self):
        self.assertEqual(
            self.search({'search': 'sunny', 'property_type': 'villa'}), ['Ocean Villa']
        )

    def test_search_does_not_return_drafts(self):
        self.loft.status = Property.STATUS_DRAFT
        self.loft.save()

        self.assertEqual(self.search({'search': 'Loft'}), [])
