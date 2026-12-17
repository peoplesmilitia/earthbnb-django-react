from datetime import date, timedelta
from django.contrib.auth import get_user_model
from rest_framework import status
from rest_framework.test import APITestCase
from booking_app.models import Property, Booking

User = get_user_model()


class BookingViewSetTests(APITestCase):
    def setUp(self):
        self.host = User.objects.create_user(
            username='hostuser',
            email='host@example.com',
            password='password123',
            role='host',
        )
        self.guest = User.objects.create_user(
            username='guestuser',
            email='guest@example.com',
            password='password123',
            role='guest',
        )
        self.other_guest = User.objects.create_user(
            username='otherguest',
            email='other@example.com',
            password='password123',
            role='guest',
        )
        self.property = Property.objects.create(
            host=self.host,
            name='Cozy Downtown Loft',
            description='Nice loft in the city center',
            property_type='apartment',
            address='123 Main St',
            city='Edmonton',
            country='Canada',
            bedrooms=1,
            bathrooms=1,
            max_guests=2,
            price_per_night='120.00',
            status='published',
        )
        self.bookings_url = '/api/v1/bookings/'
        self.check_in = date.today() + timedelta(days=5)
        self.check_out = date.today() + timedelta(days=8)

    def test_create_booking_valid_data(self):
        self.client.force_authenticate(user=self.guest)
        payload = {
            'property': self.property.id,
            'check_in_date': str(self.check_in),
            'check_out_date': str(self.check_out),
            'num_guests': 2,
        }
        response = self.client.post(self.bookings_url, payload, format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Booking.objects.count(), 1)
        self.assertEqual(Booking.objects.first().guest, self.guest)

    def test_reject_booking_invalid_dates(self):
        self.client.force_authenticate(user=self.guest)
        payload = {
            'property': self.property.id,
            'check_in_date': str(self.check_out),
            'check_out_date': str(self.check_in),
            'num_guests': 1,
        }
        response = self.client.post(self.bookings_url, payload, format='json')
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertTrue(
            'check_out_date' in response.data or 'non_field_errors' in response.data
        )

    def test_reject_booking_exceeding_max_guests(self):
        self.client.force_authenticate(user=self.guest)
        payload = {
            'property': self.property.id,
            'check_in_date': str(self.check_in),
            'check_out_date': str(self.check_out),
            'num_guests': 5,
        }
        response = self.client.post(self.bookings_url, payload, format='json')
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertTrue(
            'num_guests' in response.data or 'non_field_errors' in response.data
        )

    def test_reject_overlapping_confirmed_booking(self):
        Booking.objects.create(
            property=self.property,
            guest=self.other_guest,
            check_in_date=self.check_in,
            check_out_date=self.check_out,
            num_guests=1,
            status='confirmed',
        )
        self.client.force_authenticate(user=self.guest)
        payload = {
            'property': self.property.id,
            'check_in_date': str(self.check_in + timedelta(days=1)),
            'check_out_date': str(self.check_out + timedelta(days=1)),
            'num_guests': 1,
        }
        response = self.client.post(self.bookings_url, payload, format='json')
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertTrue(len(response.data) > 0)

    def test_list_bookings_for_authenticated_user(self):
        Booking.objects.create(
            property=self.property,
            guest=self.guest,
            check_in_date=self.check_in,
            check_out_date=self.check_out,
            num_guests=1,
            status='pending',
        )
        Booking.objects.create(
            property=self.property,
            guest=self.other_guest,
            check_in_date=self.check_in + timedelta(days=10),
            check_out_date=self.check_out + timedelta(days=12),
            num_guests=1,
            status='pending',
        )
        self.client.force_authenticate(user=self.guest)
        response = self.client.get(self.bookings_url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        results = response.data if isinstance(response.data, list) else response.data.get('results', [])
        self.assertEqual(len(results), 1)
        self.assertEqual(results[0]['guest'], self.guest.id)

    def test_unauthenticated_user_cannot_create_or_list_bookings(self):
        list_response = self.client.get(self.bookings_url)
        self.assertEqual(list_response.status_code, status.HTTP_401_UNAUTHORIZED)

        payload = {
            'property': self.property.id,
            'check_in_date': str(self.check_in),
            'check_out_date': str(self.check_out),
            'num_guests': 1,
        }
        create_response = self.client.post(self.bookings_url, payload, format='json')
        self.assertEqual(create_response.status_code, status.HTTP_401_UNAUTHORIZED)

    def make_booking(self, guest, check_in, check_out, booking_status='confirmed'):
        return Booking.objects.create(
            property=self.property,
            guest=guest,
            check_in_date=check_in,
            check_out_date=check_out,
            num_guests=1,
            status=booking_status,
        )

    def test_booking_response_includes_price_breakdown(self):
        self.client.force_authenticate(user=self.guest)
        payload = {
            'property': self.property.id,
            'check_in_date': str(self.check_in),
            'check_out_date': str(self.check_out),
            'num_guests': 2,
        }
        response = self.client.post(self.bookings_url, payload, format='json')

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['nightly_rate'], '120.00')
        self.assertEqual(response.data['num_nights'], 3)
        self.assertEqual(response.data['subtotal'], '360.00')
        self.assertEqual(response.data['total_price'], '360.00')

    def test_guest_can_cancel_own_booking(self):
        booking = self.make_booking(self.guest, self.check_in, self.check_out)
        self.client.force_authenticate(user=self.guest)
        response = self.client.post(f'{self.bookings_url}{booking.id}/cancel/')

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['status'], Booking.STATUS_CANCELLED)
        booking.refresh_from_db()
        self.assertEqual(booking.status, Booking.STATUS_CANCELLED)

    def test_cannot_cancel_other_users_booking(self):
        booking = self.make_booking(self.other_guest, self.check_in, self.check_out)
        self.client.force_authenticate(user=self.guest)
        response = self.client.post(f'{self.bookings_url}{booking.id}/cancel/')

        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)
        booking.refresh_from_db()
        self.assertEqual(booking.status, Booking.STATUS_CONFIRMED)

    def test_cannot_cancel_past_booking(self):
        booking = self.make_booking(
            self.guest,
            date.today() - timedelta(days=5),
            date.today() - timedelta(days=2),
        )
        self.client.force_authenticate(user=self.guest)
        response = self.client.post(f'{self.bookings_url}{booking.id}/cancel/')

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        booking.refresh_from_db()
        self.assertEqual(booking.status, Booking.STATUS_CONFIRMED)

    def test_cannot_cancel_already_cancelled_booking(self):
        booking = self.make_booking(
            self.guest, self.check_in, self.check_out, booking_status=Booking.STATUS_CANCELLED
        )
        self.client.force_authenticate(user=self.guest)
        response = self.client.post(f'{self.bookings_url}{booking.id}/cancel/')

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertEqual(response.data['detail'], 'This booking cannot be cancelled.')

    def test_unauthenticated_user_cannot_cancel_booking(self):
        booking = self.make_booking(self.guest, self.check_in, self.check_out)
        response = self.client.post(f'{self.bookings_url}{booking.id}/cancel/')

        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)
