from django.contrib import admin

from .models import BeforeAfter, GalleryImage, Project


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
