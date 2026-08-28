from django.contrib import admin

from .models import Request, RequestComment


class CommentInline(admin.TabularInline):
    model = RequestComment
    extra = 1
    fields = ("text", "created_at")
    readonly_fields = ("created_at",)


@admin.register(Request)
class RequestAdmin(admin.ModelAdmin):
    list_display = ("name", "contact", "object_type", "status", "created_at")
    # Статус меняется выпадающим флажком прямо в списке заявок
    list_editable = ("status",)
    list_filter = ("status", "created_at")
    search_fields = ("name", "contact", "message")
    inlines = [CommentInline]
    actions = ["mark_reviewed", "mark_in_progress", "mark_done"]

    @admin.action(description="Отметить: Рассмотрено")
    def mark_reviewed(self, request, queryset):
        queryset.update(status=Request.Status.REVIEWED)

    @admin.action(description="Отметить: В работе")
    def mark_in_progress(self, request, queryset):
        queryset.update(status=Request.Status.IN_PROGRESS)

    @admin.action(description="Отметить: Заявка отработана")
    def mark_done(self, request, queryset):
        queryset.update(status=Request.Status.DONE)
