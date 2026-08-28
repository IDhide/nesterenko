from django.conf import settings
from django.conf.urls.static import static
from django.urls import path

from config.admin import site
from core import views

urlpatterns = [
    path("admin/", site.urls),
    path("api/projects/", views.project_list, name="api-projects"),
    path("api/projects/<slug:slug>/", views.project_detail, name="api-project"),
    path("api/requests/", views.create_request, name="api-request-create"),
]

# В dev-режиме раздаём загруженные изображения
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
