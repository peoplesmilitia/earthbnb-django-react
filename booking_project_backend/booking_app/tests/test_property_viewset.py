import os
import tempfile
from io import StringIO
from datetime import date
from decimal import Decimal

from django.contrib.auth import get_user_model
from django.core.management import call_command
from rest_framework.test import APITestCase

from booking_app.models import Amenity, Booking, Property, PropertyAmenity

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


class PropertyViewSetTestCase(APITestCase):
    def setUp(self):
        self.host = User.objects.create_user(
            username='host',
            password='testpass123',
            role='host',
        )
        self.other_host = User.objects.create_user(
            username='other_host',
            password='testpass123',
            role='host',
        )
        self.guest = User.objects.create_user(
            username='guest',
            password='testpass123',
            role='guest',
        )
        self.wifi = Amenity.objects.create(name='Wi-Fi')
        self.pool = Amenity.objects.create(name='Pool')

        self.condo = make_property(
            self.host,
            name='Downtown Condo',
            property_type=Property.TYPE_CONDO,
            city='Edmonton',
            country='Canada',
            bedrooms=1,
            max_guests=2,
            price_per_night='80.00',
        )
        self.villa = make_property(
            self.host,
            name='Beach Villa',
            property_type=Property.TYPE_VILLA,
            city='Cancun',
            country='Mexico',
            bedrooms=4,
            max_guests=8,
            price_per_night='400.00',
        )
        self.cabin = make_property(
            self.other_host,
            name='Lake Cabin',
            property_type=Property.TYPE_CABIN,
            city='Jasper',
            country='Canada',
            bedrooms=3,
            max_guests=6,
            price_per_night='200.00',
        )
        self.draft = make_property(
            self.host,
            name='Draft House',
            status=Property.STATUS_DRAFT,
        )

        PropertyAmenity.objects.create(property=self.condo, amenity=self.wifi)
        PropertyAmenity.objects.create(property=self.villa, amenity=self.wifi)
        PropertyAmenity.objects.create(property=self.villa, amenity=self.pool)

        self.payload = {
            'name': 'New Listing',
            'description': 'Brand new place.',
            'property_type': Property.TYPE_APARTMENT,
            'address': '99 New St',
            'city': 'Calgary',
            'country': 'Canada',
            'bedrooms': 2,
            'bathrooms': 1,
            'max_guests': 3,
            'price_per_night': '150.00',
            'status': Property.STATUS_PUBLISHED,
            'amenities': [self.wifi.id],
        }

    def get_ids(self, response):
        return sorted(p['id'] for p in response.data['results'])

    def test_list_without_filters_returns_published_only(self):
        response = self.client.get('/api/v1/properties/')

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data['count'], 3)
        self.assertNotIn(self.draft.id, self.get_ids(response))

    def test_list_is_public(self):
        response = self.client.get('/api/v1/properties/')

        self.assertEqual(response.status_code, 200)

    def test_list_includes_nested_host_and_amenities(self):
        response = self.client.get('/api/v1/properties/', {'city': 'Edmonton'})

        result = response.data['results'][0]
        self.assertEqual(result['host']['username'], 'host')
        self.assertEqual(result['amenities'][0]['name'], 'Wi-Fi')

    def test_list_is_paginated_10_per_page(self):
        for i in range(10):
            make_property(self.host, name=f'Extra {i}')

        response = self.client.get('/api/v1/properties/')

        self.assertEqual(response.data['count'], 13)
        self.assertEqual(len(response.data['results']), 10)
        self.assertIsNotNone(response.data['next'])

        page_2 = self.client.get('/api/v1/properties/', {'page': 2})
        self.assertEqual(len(page_2.data['results']), 3)

    def test_filter_by_city_is_case_insensitive(self):
        response = self.client.get('/api/v1/properties/', {'city': 'edmonton'})

        self.assertEqual(self.get_ids(response), [self.condo.id])

    def test_filter_by_country(self):
        response = self.client.get('/api/v1/properties/', {'country': 'Canada'})

        self.assertEqual(self.get_ids(response), sorted([self.condo.id, self.cabin.id]))

    def test_filter_by_property_type(self):
        response = self.client.get('/api/v1/properties/', {'property_type': 'villa'})

        self.assertEqual(self.get_ids(response), [self.villa.id])

    def test_filter_by_added_property_type(self):
        studio = make_property(self.host, name='Tiny Studio', property_type=Property.TYPE_STUDIO)

        response = self.client.get('/api/v1/properties/', {'property_type': 'studio'})

        self.assertEqual(response.status_code, 200)
        self.assertEqual(self.get_ids(response), [studio.id])

    def test_filter_by_status(self):
        self.client.force_authenticate(user=self.host)
        response = self.client.get('/api/v1/properties/', {'status': 'draft'})

        self.assertEqual(self.get_ids(response), [self.draft.id])

    def test_filter_by_status_hides_other_hosts_drafts(self):
        self.client.force_authenticate(user=self.other_host)
        response = self.client.get('/api/v1/properties/', {'status': 'draft'})

        self.assertEqual(self.get_ids(response), [])

    def test_filter_by_min_price(self):
        response = self.client.get('/api/v1/properties/', {'min_price': 200})

        self.assertEqual(self.get_ids(response), sorted([self.villa.id, self.cabin.id]))

    def test_filter_by_max_price(self):
        response = self.client.get('/api/v1/properties/', {'max_price': 100})

        self.assertEqual(self.get_ids(response), [self.condo.id])

    def test_filter_by_price_range(self):
        response = self.client.get(
            '/api/v1/properties/', {'min_price': 100, 'max_price': 300}
        )

        self.assertEqual(self.get_ids(response), [self.cabin.id])

    def test_filter_by_bedrooms(self):
        response = self.client.get('/api/v1/properties/', {'bedrooms': 3})

        self.assertEqual(self.get_ids(response), sorted([self.villa.id, self.cabin.id]))

    def test_filter_by_max_guests(self):
        response = self.client.get('/api/v1/properties/', {'max_guests': 7})

        self.assertEqual(self.get_ids(response), [self.villa.id])

    def test_filter_by_host(self):
        response = self.client.get('/api/v1/properties/', {'host': self.other_host.id})

        self.assertEqual(self.get_ids(response), [self.cabin.id])

    def test_filter_by_single_amenity(self):
        response = self.client.get('/api/v1/properties/', {'amenities': [self.wifi.id]})

        self.assertEqual(self.get_ids(response), sorted([self.condo.id, self.villa.id]))

    def test_filter_by_amenities_uses_and_logic(self):
        response = self.client.get(
            '/api/v1/properties/', {'amenities': [self.wifi.id, self.pool.id]}
        )

        self.assertEqual(self.get_ids(response), [self.villa.id])

    def test_multiple_filters_combined(self):
        response = self.client.get(
            '/api/v1/properties/',
            {'country': 'Canada', 'min_price': 150, 'bedrooms': 2},
        )

        self.assertEqual(self.get_ids(response), [self.cabin.id])

    def test_filters_with_no_matches_return_empty(self):
        response = self.client.get('/api/v1/properties/', {'city': 'Tokyo'})

        self.assertEqual(response.data['count'], 0)

    def test_retrieve_property_when_logged_in(self):
        self.client.force_authenticate(user=self.guest)
        response = self.client.get(f'/api/v1/properties/{self.condo.id}/')

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data['name'], 'Downtown Condo')

    def test_retrieve_is_public(self):
        response = self.client.get(f'/api/v1/properties/{self.condo.id}/')

        self.assertEqual(response.status_code, 200)

    def test_logged_out_user_cannot_retrieve_draft(self):
        response = self.client.get(f'/api/v1/properties/{self.draft.id}/')

        self.assertEqual(response.status_code, 404)

    def test_guest_cannot_retrieve_someone_elses_draft(self):
        self.client.force_authenticate(user=self.guest)
        response = self.client.get(f'/api/v1/properties/{self.draft.id}/')

        self.assertEqual(response.status_code, 404)

    def test_host_can_retrieve_own_draft(self):
        self.client.force_authenticate(user=self.host)
        response = self.client.get(f'/api/v1/properties/{self.draft.id}/')

        self.assertEqual(response.status_code, 200)

    def test_host_can_create_property(self):
        self.client.force_authenticate(user=self.host)
        response = self.client.post('/api/v1/properties/', self.payload, format='json')

        self.assertEqual(response.status_code, 201)
        prop = Property.objects.get(id=response.data['id'])
        self.assertEqual(prop.name, 'New Listing')
        self.assertEqual(prop.host, self.host)
        self.assertEqual(list(prop.amenities.all()), [self.wifi])

    def test_create_ignores_host_in_request(self):
        self.client.force_authenticate(user=self.host)
        payload = {**self.payload, 'host': self.other_host.id}
        response = self.client.post('/api/v1/properties/', payload, format='json')

        prop = Property.objects.get(id=response.data['id'])
        self.assertEqual(prop.host, self.host)

    def test_guest_cannot_create_property(self):
        self.client.force_authenticate(user=self.guest)
        response = self.client.post('/api/v1/properties/', self.payload, format='json')

        self.assertEqual(response.status_code, 403)
        self.assertFalse(Property.objects.filter(name='New Listing').exists())

    def test_unauthenticated_cannot_create_property(self):
        response = self.client.post('/api/v1/properties/', self.payload, format='json')

        self.assertEqual(response.status_code, 401)

    def test_create_rejects_zero_price(self):
        self.client.force_authenticate(user=self.host)
        payload = {**self.payload, 'price_per_night': '0.00'}
        response = self.client.post('/api/v1/properties/', payload, format='json')

        self.assertEqual(response.status_code, 400)
        self.assertIn('price_per_night', response.data)

    def test_create_rejects_zero_guests(self):
        self.client.force_authenticate(user=self.host)
        payload = {**self.payload, 'max_guests': 0}
        response = self.client.post('/api/v1/properties/', payload, format='json')

        self.assertEqual(response.status_code, 400)
        self.assertIn('max_guests', response.data)

    def test_create_rejects_negative_bedrooms_and_bathrooms(self):
        self.client.force_authenticate(user=self.host)
        payload = {**self.payload, 'bedrooms': -1, 'bathrooms': -1}
        response = self.client.post('/api/v1/properties/', payload, format='json')

        self.assertEqual(response.status_code, 400)
        self.assertIn('bedrooms', response.data)
        self.assertIn('bathrooms', response.data)

    def test_create_requires_name(self):
        self.client.force_authenticate(user=self.host)
        payload = {**self.payload}
        del payload['name']
        response = self.client.post('/api/v1/properties/', payload, format='json')

        self.assertEqual(response.status_code, 400)
        self.assertIn('name', response.data)

    def test_owner_can_update_property(self):
        self.client.force_authenticate(user=self.host)
        payload = {**self.payload, 'name': 'Updated Condo'}
        response = self.client.put(
            f'/api/v1/properties/{self.condo.id}/', payload, format='json'
        )

        self.assertEqual(response.status_code, 200)
        self.condo.refresh_from_db()
        self.assertEqual(self.condo.name, 'Updated Condo')
        self.assertEqual(self.condo.city, 'Calgary')

    def test_owner_can_partially_update_property(self):
        self.client.force_authenticate(user=self.host)
        response = self.client.patch(
            f'/api/v1/properties/{self.condo.id}/', {'status': 'paused'}, format='json'
        )

        self.assertEqual(response.status_code, 200)
        self.condo.refresh_from_db()
        self.assertEqual(self.condo.status, 'paused')
        self.assertEqual(self.condo.name, 'Downtown Condo')

    def test_owner_can_change_amenities(self):
        self.client.force_authenticate(user=self.host)
        response = self.client.patch(
            f'/api/v1/properties/{self.condo.id}/',
            {'amenities': [self.pool.id]},
            format='json',
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(list(self.condo.amenities.all()), [self.pool])

    def test_other_host_cannot_update_property(self):
        self.client.force_authenticate(user=self.other_host)
        response = self.client.patch(
            f'/api/v1/properties/{self.condo.id}/', {'name': 'Hacked'}, format='json'
        )

        self.assertEqual(response.status_code, 403)
        self.condo.refresh_from_db()
        self.assertEqual(self.condo.name, 'Downtown Condo')

    def test_guest_cannot_update_property(self):
        self.client.force_authenticate(user=self.guest)
        response = self.client.patch(
            f'/api/v1/properties/{self.condo.id}/', {'name': 'Hacked'}, format='json'
        )

        self.assertEqual(response.status_code, 403)

    def test_owner_can_delete_property(self):
        self.client.force_authenticate(user=self.host)
        response = self.client.delete(f'/api/v1/properties/{self.condo.id}/')

        self.assertEqual(response.status_code, 204)
        self.assertFalse(Property.objects.filter(id=self.condo.id).exists())

    def test_other_host_cannot_delete_property(self):
        self.client.force_authenticate(user=self.other_host)
        response = self.client.delete(f'/api/v1/properties/{self.condo.id}/')

        self.assertEqual(response.status_code, 403)
        self.assertTrue(Property.objects.filter(id=self.condo.id).exists())

    def test_unauthenticated_cannot_delete_property(self):
        response = self.client.delete(f'/api/v1/properties/{self.condo.id}/')

        self.assertEqual(response.status_code, 401)

    def test_retrieve_returns_latitude_and_longitude(self):
        self.condo.latitude = Decimal('53.546100')
        self.condo.longitude = Decimal('-113.493800')
        self.condo.save()

        response = self.client.get(f'/api/v1/properties/{self.condo.id}/')

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data['latitude'], '53.546100')
        self.assertEqual(response.data['longitude'], '-113.493800')

    def test_list_returns_null_coordinates_when_missing(self):
        response = self.client.get('/api/v1/properties/', {'city': 'Jasper'})

        result = response.data['results'][0]
        self.assertIsNone(result['latitude'])
        self.assertIsNone(result['longitude'])

    def test_owner_can_update_coordinates(self):
        self.client.force_authenticate(user=self.host)
        response = self.client.patch(
            f'/api/v1/properties/{self.condo.id}/',
            {'latitude': '53.546100', 'longitude': '-113.493800'},
            format='json',
        )

        self.assertEqual(response.status_code, 200)
        self.condo.refresh_from_db()
        self.assertEqual(self.condo.latitude, Decimal('53.546100'))
        self.assertEqual(self.condo.longitude, Decimal('-113.493800'))

    def test_update_rejects_out_of_range_coordinates(self):
        self.client.force_authenticate(user=self.host)
        response = self.client.patch(
            f'/api/v1/properties/{self.condo.id}/',
            {'latitude': '95.000000', 'longitude': '-190.000000'},
            format='json',
        )

        self.assertEqual(response.status_code, 400)
        self.assertIn('latitude', response.data)
        self.assertIn('longitude', response.data)

    def test_retrieve_returns_average_rating_and_host_cannot_set_it(self):
        self.condo.average_rating = Decimal('4.50')
        self.condo.save()

        response = self.client.get(f'/api/v1/properties/{self.condo.id}/')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data['average_rating'], '4.50')

        self.client.force_authenticate(user=self.host)
        patch_response = self.client.patch(
            f'/api/v1/properties/{self.condo.id}/',
            {'average_rating': '5.00'},
            format='json',
        )
        self.assertEqual(patch_response.status_code, 200)
        self.condo.refresh_from_db()
        self.assertEqual(self.condo.average_rating, Decimal('4.50'))

    def test_model_str_methods(self):
        link = PropertyAmenity.objects.get(property=self.condo, amenity=self.wifi)

        self.assertEqual(str(self.wifi), 'Wi-Fi')
        self.assertEqual(str(self.condo), 'Downtown Condo (Edmonton, Canada)')
        self.assertEqual(str(link), 'Downtown Condo (Edmonton, Canada) — Wi-Fi')


class PropertyAvailabilityFilterTestCase(APITestCase):
    def setUp(self):
        self.host = User.objects.create_user(
            username='host', password='testpass123', role='host'
        )
        self.guest = User.objects.create_user(
            username='guest', password='testpass123', role='guest'
        )
        self.booked = make_property(self.host, name='Booked Place')
        self.free = make_property(self.host, name='Free Place')

        Booking.objects.create(
            property=self.booked,
            guest=self.guest,
            check_in_date=date(2027, 1, 10),
            check_out_date=date(2027, 1, 15),
            num_guests=2,
            status=Booking.STATUS_CONFIRMED,
        )

    def search(self, check_in, check_out):
        response = self.client.get(
            '/api/v1/properties/',
            {'check_in_date': check_in, 'check_out_date': check_out},
        )
        return sorted(p['name'] for p in response.data['results'])

    def test_overlapping_booking_hides_property(self):
        self.assertEqual(self.search('2027-01-12', '2027-01-18'), ['Free Place'])

    def test_booking_inside_requested_dates_hides_property(self):
        self.assertEqual(self.search('2027-01-01', '2027-01-31'), ['Free Place'])

    def test_back_to_back_stay_is_allowed(self):
        self.assertEqual(
            self.search('2027-01-15', '2027-01-20'), ['Booked Place', 'Free Place']
        )

    def test_non_overlapping_dates_show_property(self):
        self.assertEqual(
            self.search('2027-02-01', '2027-02-05'), ['Booked Place', 'Free Place']
        )

    def test_cancelled_booking_does_not_block(self):
        Booking.objects.update(status=Booking.STATUS_CANCELLED)

        self.assertEqual(
            self.search('2027-01-12', '2027-01-18'), ['Booked Place', 'Free Place']
        )

    def test_only_one_date_does_not_filter(self):
        response = self.client.get('/api/v1/properties/', {'check_in_date': '2027-01-12'})

        self.assertEqual(response.data['count'], 2)


class LoadPropertiesCoordinatesTestCase(APITestCase):
    HEADER = (
        'id,title,description,property_type,address,city,country,'
        'bedrooms,bathrooms,max_guests,price_per_night,status,amenities'
    )

    def setUp(self):
        self.host = User.objects.create_user(
            username='host', password='testpass123', role='host'
        )

    def load(self, content):
        handle, path = tempfile.mkstemp(suffix='.csv')
        with os.fdopen(handle, 'w', encoding='utf-8', newline='') as csv_file:
            csv_file.write(content)
        try:
            call_command('load_properties', path, host='host', stdout=StringIO())
        finally:
            os.remove(path)

    def test_loads_latitude_and_longitude_when_present(self):
        self.load(
            f'{self.HEADER},latitude,longitude\n'
            '1,Mapped Loft,Nice.,apartment,1 Main St,Edmonton,Canada,'
            '1,1.0,2,90.00,published,Wi-Fi,53.546100,-113.493800\n'
        )

        prop = Property.objects.get(name='Mapped Loft')
        self.assertEqual(prop.latitude, Decimal('53.546100'))
        self.assertEqual(prop.longitude, Decimal('-113.493800'))

    def test_coordinates_are_optional(self):
        self.load(
            f'{self.HEADER}\n'
            '1,Plain Loft,Nice.,apartment,1 Main St,Edmonton,Canada,'
            '1,1.0,2,90.00,published,Wi-Fi\n'
        )

        prop = Property.objects.get(name='Plain Loft')
        self.assertIsNone(prop.latitude)
        self.assertIsNone(prop.longitude)

    def make_existing(self, **overrides):
        return make_property(self.host, name='Mapped Loft', city='Edmonton', **overrides)

    def mapped_loft_csv(self):
        return (
            f'{self.HEADER},latitude,longitude\n'
            '1,Mapped Loft,Nice.,apartment,1 Main St,Edmonton,Canada,'
            '1,1.0,2,90.00,published,Wi-Fi,53.546100,-113.493800\n'
        )

    def test_fills_missing_coordinates_on_existing_property(self):
        prop = self.make_existing()

        self.load(self.mapped_loft_csv())

        prop.refresh_from_db()
        self.assertEqual(prop.latitude, Decimal('53.546100'))
        self.assertEqual(prop.longitude, Decimal('-113.493800'))
        self.assertEqual(Property.objects.filter(name='Mapped Loft').count(), 1)

    def test_does_not_overwrite_existing_coordinates(self):
        prop = self.make_existing(latitude=Decimal('10.000000'), longitude=Decimal('20.000000'))

        self.load(self.mapped_loft_csv())

        prop.refresh_from_db()
        self.assertEqual(prop.latitude, Decimal('10.000000'))
        self.assertEqual(prop.longitude, Decimal('20.000000'))