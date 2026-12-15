from django.contrib.auth import get_user_model
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase

User = get_user_model()


class AuthenticationTests(APITestCase):
    def setUp(self):
        self.register_url = reverse('auth-register')
        self.login_url = reverse('auth-login')
        self.refresh_url = reverse('auth-token-refresh')
        self.me_url = reverse('auth-me')

        self.user = User.objects.create_user(
            username='existinguser',
            email='existing@example.com',
            password='StrongPassword123!',
            role=User.ROLE_GUEST,
        )

    def test_register_valid_user(self):
        payload = {
            'username': 'newguest',
            'email': 'newguest@example.com',
            'password': 'StrongPassword123!',
            'role': User.ROLE_GUEST,
        }
        response = self.client.post(self.register_url, payload, format='json')

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['username'], 'newguest')
        self.assertNotIn('password', response.data)

    def test_register_duplicate_username_fails(self):
        payload = {
            'username': 'existinguser',
            'email': 'unique@example.com',
            'password': 'StrongPassword123!',
            'role': User.ROLE_GUEST,
        }
        response = self.client.post(self.register_url, payload, format='json')

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_register_duplicate_email_fails(self):
        payload = {
            'username': 'uniqueuser',
            'email': 'EXISTING@example.com',
            'password': 'StrongPassword123!',
            'role': User.ROLE_HOST,
        }
        response = self.client.post(self.register_url, payload, format='json')

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_login_valid_credentials_returns_tokens(self):
        response = self.client.post(
            self.login_url,
            {'username': 'existinguser', 'password': 'StrongPassword123!'},
            format='json',
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('access', response.data)
        self.assertIn('refresh', response.data)

    def test_login_invalid_credentials_fails(self):
        response = self.client.post(
            self.login_url,
            {'username': 'existinguser', 'password': 'WrongPassword!'},
            format='json',
        )

        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_token_refresh_returns_new_access_token(self):
        login = self.client.post(
            self.login_url,
            {'username': 'existinguser', 'password': 'StrongPassword123!'},
            format='json',
        )
        response = self.client.post(
            self.refresh_url,
            {'refresh': login.data['refresh']},
            format='json',
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('access', response.data)

    def test_me_endpoint_with_valid_token(self):
        login = self.client.post(
            self.login_url,
            {'username': 'existinguser', 'password': 'StrongPassword123!'},
            format='json',
        )
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {login.data['access']}")
        response = self.client.get(self.me_url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['username'], 'existinguser')
        self.assertEqual(response.data['email'], 'existing@example.com')

    def test_me_endpoint_without_authentication_fails(self):
        response = self.client.get(self.me_url)

        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)
