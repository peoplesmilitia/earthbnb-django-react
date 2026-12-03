from django.contrib.auth import get_user_model
from rest_framework.test import APITestCase

from booking_app.models import Property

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