from rest_framework import generics
from .models import Category, Expense
from .serializers import CategorySerializer, ExpenseSerializer
from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView
from rest_framework.response import Response
from django.db.models import Sum
from datetime import date
from rest_framework.pagination import PageNumberPagination
from django.db.models import Q


class CategoryListCreateView(generics.ListCreateAPIView):
    queryset = Category.objects.all().order_by("name")
    serializer_class = CategorySerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Category.objects.filter(Q(user=self.request.user) | Q(user__isnull=True))

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class CategoryDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [IsAuthenticated]


class ExpensePagination(PageNumberPagination):
    page_size = 10


class ExpenseListCreateView(generics.ListCreateAPIView):
    queryset = Expense.objects.all().order_by("-date")
    serializer_class = ExpenseSerializer
    pagination_class = ExpensePagination
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        queryset = Expense.objects.filter(user=self.request.user).order_by("-date")
        category = self.request.query_params.get("category")
        if category:
            queryset = queryset.filter(category_id=category)
        return queryset

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class ExpenseDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Expense.objects.all()
    serializer_class = ExpenseSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Expense.objects.filter(user=self.request.user)


class MonthlySummaryView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        today = date.today()
        year = int(request.query_params.get("year", today.year))
        month = int(request.query_params.get("month", today.month))

        expenses = Expense.objects.filter(
            user=request.user, date__year=year, date__month=month
        )

        total = expenses.aggregate(total=Sum("amount"))["total"] or 0

        by_category = [
            {"category": item["category__name"], "total": item["total"]}
            for item in expenses.values("category__name").annotate(total=Sum("amount"))
        ]

        income = (
            expenses.filter(type="income").aggregate(total=Sum("amount"))["total"] or 0
        )
        expense = (
            expenses.filter(type="expense").aggregate(total=Sum("amount"))["total"] or 0
        )

        return Response(
            {
                "total": total,
                "income": income,
                "expense": expense,
                "by_category": by_category,
            }
        )


class BalanceView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        expenses = Expense.objects.filter(user=request.user)
        income = (
            expenses.filter(type="income").aggregate(total=Sum("amount"))["total"] or 0
        )
        expense = (
            expenses.filter(type="expense").aggregate(total=Sum("amount"))["total"] or 0
        )
        return Response(
            {"balance": income - expense, "income": income, "expense": expense}
        )
