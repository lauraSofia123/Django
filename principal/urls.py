from django.contrib import admin
from django.urls import path, include
from django.views.generic import TemplateView

from rest_framework import permissions
from drf_yasg.views import get_schema_view
from drf_yasg import openapi
from users.api.router import router_users

schema_view = get_schema_view(
    openapi.Info(
        title="Motrikids API",
        default_version='v1',
        description="API del proyecto Motrikids",
    ),
    public=True,
    permission_classes=(permissions.AllowAny,),
)


urlpatterns = [
    path('', TemplateView.as_view(template_name='frontend/index.html'), name='frontend-home'),
    path('client/', TemplateView.as_view(template_name='frontend/index.html'), name='frontend-client'),
    path('swagger<format>/', schema_view.without_ui(cache_timeout=0), name='schema-json'),
   path('swagger/', schema_view.with_ui('swagger', cache_timeout=0), name='schema-swagger-ui'),
   path('redoc/', schema_view.with_ui('redoc', cache_timeout=0), name='schema-redoc'),
    path('admin/', admin.site.urls),
    path('api/', include(router_users.urls)),
]
