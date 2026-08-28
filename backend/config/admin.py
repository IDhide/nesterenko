from django.conf import settings
from django.contrib import admin


class DashboardSite(admin.AdminSite):
    site_header = "Нестеренко — админ-панель"
    site_title = "Админ-панель"
    index_title = "Панель управления"
    index_template = "admin/index.html"

    def index(self, request, extra_context=None):
        from core.models import Article, Project, Review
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
            "articles": Article.objects.count(),
            "reviews": Review.objects.count(),
        }
        extra_context["latest_requests"] = Request.objects.all()[:8]
        return super().index(request, extra_context)


if settings.ADMIN_2FA_REQUIRED:
    # Обязательная 2FA: вход в админку только с подтверждённым TOTP-устройством.
    # Логика повторяет OTPAdminSite из django-otp (в 1.7 OTPRequiredMixin удалён).
    from django_otp.admin import OTPAdminAuthenticationForm

    class SecureDashboardSite(DashboardSite):
        login_form = OTPAdminAuthenticationForm

        def has_permission(self, request):
            return super().has_permission(request) and request.user.is_verified()

    site = SecureDashboardSite(name="dashboard")
else:
    site = DashboardSite(name="dashboard")


# Регистрируем модели на кастомном сайте с дашбордом
from django.contrib.auth.admin import GroupAdmin, UserAdmin  # noqa: E402
from django.contrib.auth.models import Group, User  # noqa: E402

from core.admin import (  # noqa: E402
    ArticleAdmin,
    GalleryImageAdmin,
    ProjectAdmin,
    ReviewAdmin,
    SiteSettingsAdmin,
)
from core.models import (  # noqa: E402
    Article,
    GalleryImage,
    Project,
    Review,
    SiteSettings,
)
from requests.admin import RequestAdmin  # noqa: E402
from requests.models import Request, RequestComment  # noqa: E402

site.register(User, UserAdmin)
site.register(Group, GroupAdmin)
site.register(Project, ProjectAdmin)
site.register(GalleryImage, GalleryImageAdmin)
site.register(Review, ReviewAdmin)
site.register(SiteSettings, SiteSettingsAdmin)
site.register(Article, ArticleAdmin)
site.register(Request, RequestAdmin)
site.register(RequestComment)

# TOTP-устройства для 2FA (django-otp)
from django_otp.plugins.otp_totp.admin import TOTPDeviceAdmin  # noqa: E402
from django_otp.plugins.otp_totp.models import TOTPDevice  # noqa: E402

site.register(TOTPDevice, TOTPDeviceAdmin)
