from datetime import date, timedelta
from decimal import Decimal

from django.contrib.auth import get_user_model
from django.utils import timezone
from rest_framework.test import APITestCase

from booking_app.models import Booking, Property

User = get_user_model()


def make_property(host, **overrides):
    data = {
        'name': 'Test Property',
        'description': 'A nice place to stay.',
        'property_type': Property.TYPE_HOUSE,
        'address': '1 Main St',
        'city': 'Edmonton',
        'country': 'Canada',
        'bedrooms': 2,
        'bathrooms': 1,
        'max_guests': 4,
        'price_per_night': '100.00',
        'status': Property.STATUS_PUBLISHED,
        'host': host,
    }
    data.update(overrides)
    return Property.objects.create(**data)


class HostPropertiesTestCase(APITestCase):
    def setUp(self):
        self.host = User.objects.create_user(
            username='host', password='testpass123', role='host'
        )
        self.other_host = User.objects.create_user(
            username='other_host', password='testpass123', role='host'
        )
        self.guest = User.objects.create_user(
            username='guest', password='testpass123', role='guest'
        )
        self.published = make_property(self.host, name='Published Place')
        self.draft = make_property(
            self.host, name='Draft Place', status=Property.STATUS_DRAFT
        )
        self.paused = make_property(
            self.host, name='Paused Place', status=Property.STATUS_PAUSED
        )
        self.others = make_property(self.other_host, name='Not Mine')

    def test_host_sees_all_own_properties_in_every_status(self):
        self.client.force_authenticate(user=self.host)
        response = self.client.get('/api/v1/properties/host_properties/')

        self.assertEqual(response.status_code, 200)
        names = sorted(p['name'] for p in response.data['results'])
        self.assertEqual(names, ['Draft Place', 'Paused Place', 'Published Place'])

    def test_host_does_not_see_other_hosts_properties(self):
        self.client.force_authenticate(user=self.host)
        response = self.client.get('/api/v1/properties/host_properties/')

        names = [p['name'] for p in response.data['results']]
        self.assertNotIn('Not Mine', names)

    def test_guest_cannot_access_host_properties(self):
        self.client.force_authenticate(user=self.guest)
        response = self.client.get('/api/v1/properties/host_properties/')

        self.assertEqual(response.status_code, 403)

    def test_unauthenticated_cannot_access_host_properties(self):
        response = self.client.get('/api/v1/properties/host_properties/')

        self.assertEqual(response.status_code, 401)

    def test_host_properties_filters_by_status(self):
        self.client.force_authenticate(user=self.host)
        response = self.client.get(
            '/api/v1/properties/host_properties/', {'status': 'draft'}
        )

        self.assertEqual(response.data['count'], 1)
        self.assertEqual(response.data['results'][0]['name'], 'Draft Place')

    def test_host_properties_supports_pagination(self):
        for i in range(10):
            make_property(self.host, name=f'Extra {i}')

        self.client.force_authenticate(user=self.host)
        response = self.client.get('/api/v1/properties/host_properties/')

        self.assertEqual(response.data['count'], 13)
        self.assertEqual(len(response.data['results']), 10)
        self.assertIsNotNone(response.data['next'])
        self.assertIsNone(response.data['previous'])

        page_2 = self.client.get('/api/v1/properties/host_properties/', {'page': 2})
        self.assertEqual(len(page_2.data['results']), 3)
        self.assertIsNone(page_2.data['next'])


class HostStatsTestCase(APITestCase):
    def setUp(self):
        self.host = User.objects.create_user(
            username='host', password='testpass123', role='host'
        )
        self.other_host = User.objects.create_user(
            username='other_host', password='testpass123', role='host'
        )
        self.guest = User.objects.create_user(
            username='guest', password='testpass123', role='guest'
        )
        self.house = make_property(self.host, name='House', price_per_night='100.00')
        self.condo = make_property(
            self.host, name='Condo', price_per_night='50.00', status=Property.STATUS_DRAFT
        )
        self.others = make_property(self.other_host, name='Not Mine')

        self.next_start = date(2027, 3, 1)

        def book(prop, nights, status):
            check_in = self.next_start
            check_out = check_in + timedelta(days=nights)
            self.next_start = check_out + timedelta(days=1)
            return Booking.objects.create(
                property=prop,
                guest=self.guest,
                check_in_date=check_in,
                check_out_date=check_out,
                num_guests=1,
                status=status,
            )

        book(self.house, 3, Booking.STATUS_CONFIRMED)
        book(self.condo, 2, Booking.STATUS_COMPLETED)
        book(self.house, 5, Booking.STATUS_PENDING)
        book(self.house, 4, Booking.STATUS_CANCELLED)
        book(self.others, 2, Booking.STATUS_CONFIRMED)
        old = book(self.house, 10, Booking.STATUS_CONFIRMED)
        Booking.objects.filter(id=old.id).update(
            created_at=timezone.now() - timedelta(days=45)
        )

    def test_host_can_access_host_stats(self):
        self.client.force_authenticate(user=self.host)
        response = self.client.get('/api/v1/properties/host_stats/')

        self.assertEqual(response.status_code, 200)
        self.assertIn('total_listings', response.data)
        self.assertIn('bookings_last_30_days', response.data)
        self.assertIn('earnings_last_30_days', response.data)

    def test_host_stats_returns_correct_values(self):
        self.client.force_authenticate(user=self.host)
        response = self.client.get('/api/v1/properties/host_stats/')

        self.assertEqual(response.data['total_listings'], 2)
        self.assertEqual(response.data['bookings_last_30_days'], 3)
        self.assertEqual(Decimal(response.data['earnings_last_30_days']), Decimal('400.00'))

    def test_host_with_no_bookings_gets_zero(self):
        new_host = User.objects.create_user(
            username='new_host', password='testpass123', role='host'
        )
        self.client.force_authenticate(user=new_host)
        response = self.client.get('/api/v1/properties/host_stats/')

        self.assertEqual(response.data['total_listings'], 0)
        self.assertEqual(response.data['bookings_last_30_days'], 0)
        self.assertEqual(Decimal(response.data['earnings_last_30_days']), Decimal('0'))

    def test_guest_cannot_access_host_stats(self):
        self.client.force_authenticate(user=self.guest)
        response = self.client.get('/api/v1/properties/host_stats/')

        self.assertEqual(response.status_code, 403)

    def test_unauthenticated_cannot_access_host_stats(self):
        response = self.client.get('/api/v1/properties/host_stats/')

        self.assertEqual(response.status_code, 401)
