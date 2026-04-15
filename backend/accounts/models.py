from django.db import models
from django.contrib.auth.models import AbstractUser


# Create your models here.
class User(AbstractUser):
    role_choices = (
        ("admin", "Admin"),
        ("user", "User"),
    )

    role = models.CharField(max_length=20, choices=role_choices, default="user")
