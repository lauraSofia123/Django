from rest_framework import status
from rest_framework.test import APITestCase

from users.models import User


class UserApiTests(APITestCase):
    def setUp(self):
        self.admin = User.objects.create_superuser(
            username='admin',
            email='admin@example.com',
            password='Admin12345',
        )
        self.client.force_authenticate(user=self.admin)

    def test_create_user_hashes_password_and_hides_it_in_response(self):
        payload = {
            'username': 'teacher01',
            'email': 'teacher01@example.com',
            'first_name': 'Teach',
            'last_name': 'Er',
            'password': 'Secret123',
            'is_active': True,
            'is_staff': False,
        }

        response = self.client.post('/api/users/', payload, format='json')

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertNotIn('password', response.data)

        user = User.objects.get(email='teacher01@example.com')
        self.assertTrue(user.check_password('Secret123'))
