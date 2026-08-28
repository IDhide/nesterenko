from django.contrib import admin


class DashboardSite(admin.AdminSite):
    site_header = "Нестеренко — админ-панель"
    site_title = "Админ-панель"
    index_title = "Панель управления"
    index_template = "admin/index.html"

    def index(self, request, extra_context=None):
        from core.models import Project
        from requests.models import Request

        extra_context = extra_context or {}
        extra_context["stats"] = {
            "new": Request.objects.filter(status=Request.Status.NEW).count(),
            "reviewed": Request.objects.filter(
                status=Request.Status.REVIEWED
            ).count(),
            "in_progress": Request.objects.filter(
                status=Request.Status.IN_PROGRESS
            ).count(),
            "done": Request.objects.filter(status=Request.Status.DONE).count(),
            "projects": Project.objects.count(),
        }
        extra_context["latest_requests"] = Request.objects.all()[:8]
        return super().index(request, extra_context)


site = DashboardSite(name="dashboard")


# Регистрируем модели на кастомном сайте с дашбордом
from django.contrib.auth.admin import GroupAdmin, UserAdmin  # noqa: E402
from django.contrib.auth.models import Group, User  # noqa: E402

from core.admin import GalleryImageAdmin, ProjectAdmin  # noqa: E402
from core.models import GalleryImage, Project  # noqa: E402
from requests.admin import RequestAdmin  # noqa: E402
from requests.models import Request, RequestComment  # noqa: E402

site.register(User, UserAdmin)
site.register(Group, GroupAdmin)
site.register(Project, ProjectAdmin)
site.register(GalleryImage, GalleryImageAdmin)
site.register(Request, RequestAdmin)
site.register(RequestComment)
