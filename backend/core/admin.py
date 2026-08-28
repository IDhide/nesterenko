from django.contrib import admin

from .models import Article, BeforeAfter, GalleryImage, Project, Review, SiteSettings


class BeforeAfterInline(admin.StackedInline):
    """«До/после» необязательно, но обе фотографии обязательны сразу —
    это обеспечивают обязательные поля модели."""

    model = BeforeAfter
    extra = 0
    max_num = 1
    can_delete = True


class GalleryInline(admin.TabularInline):
    model = GalleryImage
    extra = 3


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ("title", "slug", "is_published", "created_at")
    list_filter = ("is_published",)
    search_fields = ("title", "short_description")
    prepopulated_fields = {"slug": ("title",)}
    inlines = [BeforeAfterInline, GalleryInline]
    fieldsets = (
        (
            "Карточка (обязательно)",
            {"fields": ("title", "slug", "short_description", "main_image")},
        ),
        (
            "Страница проекта",
            {"fields": ("style", "area", "year", "description")},
        ),
        ("Публикация", {"fields": ("is_published",)}),
    )


@admin.register(GalleryImage)
class GalleryImageAdmin(admin.ModelAdmin):
    list_display = ("__str__", "project", "sort")
    list_filter = ("project",)


@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ("name", "project", "is_published", "sort")
    list_filter = ("is_published",)
    list_editable = ("is_published", "sort")
    search_fields = ("name", "text")


@admin.register(SiteSettings)
class SiteSettingsAdmin(admin.ModelAdmin):
    """Настройки сайта — singleton: добавление запрещено, если объект уже есть."""

    fieldsets = (
        (
            "Тексты",
            {
                "fields": (
                    "hero_subtitle",
                    "about_text",
                    "philosophy_p1",
                    "philosophy_p2",
                )
            },
        ),
        ("Пакеты и этапы", {"fields": ("packages", "stages")}),
        (
            "Контакты",
            {
                "fields": (
                    "contact_email",
                    "contact_telegram",
                    "contact_whatsapp",
                    "contact_instagram",
                    "contact_max",
                )
            },
        ),
        ("Изображения", {"fields": ("portrait", "hero_poster", "contact_bg")}),
    )

    def has_add_permission(self, request):
        return not SiteSettings.objects.exists()


@admin.register(Article)
class ArticleAdmin(admin.ModelAdmin):
    list_display = ("title", "slug", "is_published", "published_at")
    list_filter = ("is_published",)
    search_fields = ("title", "excerpt")
    prepopulated_fields = {"slug": ("title",)}
