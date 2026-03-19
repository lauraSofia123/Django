from django.urls import path
from rest_framework.routers import DefaultRouter
from .views import UserViewSet


router_users = DefaultRouter()
router_users.register(
    prefix='users', viewset=UserViewSet, basename='users'
)

url_patterns = []

