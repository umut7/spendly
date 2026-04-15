from django.urls import path
from .views import (
    ExpenseDetailView,
    ExpenseListCreateView,
    CategoryDetailView,
    CategoryListCreateView,
    MonthlySummaryView,
    BalanceView,
)

urlpatterns = [
    path("expenses/", ExpenseListCreateView.as_view(), name="expenses"),
    path("expenses/summary/", MonthlySummaryView.as_view(), name="summary"),
    path("expenses/balance/", BalanceView.as_view(), name="balance"),
    path("expenses/<int:pk>/", ExpenseDetailView.as_view(), name="expense-detail"),
    path("categories/", CategoryListCreateView.as_view(), name="categories"),
    path("categories/<int:pk>/", CategoryDetailView.as_view(), name="category-detail"),
]
