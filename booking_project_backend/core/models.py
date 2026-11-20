# models here.

from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    class Role(models.TextChoices):
        GUEST = 'guest', 'Guest'
        HOST = 'host', 'Host'
        ADMIN = 'admin', 'Admin'

    role = models.CharField(
        max_length=10,
        choices=Role.choices,
        default=Role.GUEST,
    )

    @property
    def is_guest(self):
        return self.role == self.Role.GUEST

    @property
    def is_host(self):
        return self.role == self.Role.HOST

    @property
    def is_admin_role(self):
        return self.role == self.Role.ADMIN or self.is_staff

    def __str__(self):
        return f"{self.username} ({self.get_role_display()})"