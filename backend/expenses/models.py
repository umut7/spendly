from django.db import models
from accounts.models import User


# Create your models here.
type_choices = [
    ("income", "Gelir"),
    ("expense", "Gider"),
]


class Category(models.Model):
    name = models.CharField(max_length=20)
    icon = models.CharField(max_length=50, blank=True, null=True)
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True)

    def __str__(self):
        return self.name


class Expense(models.Model):
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="expenses",
    )

    title = models.CharField(max_length=20)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    type = models.CharField(max_length=10, choices=type_choices, default="expense")
    created_at = models.DateTimeField(auto_now_add=True)
    category = models.ForeignKey(
        Category, on_delete=models.CASCADE, null=True, blank=True
    )
    date = models.DateField()

    def __str__(self):
        return self.title
