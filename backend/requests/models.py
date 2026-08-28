from django.db import models


class Request(models.Model):
    """Обращение с сайта. Хранится в отдельной базе requests.sqlite3."""

    class Status(models.TextChoices):
        NEW = "new", "Новая"
        REVIEWED = "reviewed", "Рассмотрено"
        IN_PROGRESS = "in_progress", "В работе"
        DONE = "done", "Заявка отработана"

    name = models.CharField("Имя", max_length=200)
    contact = models.CharField("Телефон или Telegram", max_length=200)
    object_type = models.CharField("Тип объекта", max_length=200, blank=True)
    message = models.TextField("Сообщение", blank=True)
    status = models.CharField(
        "Статус",
        max_length=20,
        choices=Status.choices,
        default=Status.NEW,
    )
    created_at = models.DateTimeField("Получена", auto_now_add=True)

    class Meta:
        verbose_name = "Заявка"
        verbose_name_plural = "Заявки"
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.name} — {self.get_status_display()}"


class RequestComment(models.Model):
    """Комментарий менеджера к заявке."""

    request = models.ForeignKey(
        Request,
        on_delete=models.CASCADE,
        related_name="comments",
        verbose_name="Заявка",
    )
    text = models.TextField("Комментарий")
    created_at = models.DateTimeField("Добавлен", auto_now_add=True)

    class Meta:
        verbose_name = "Комментарий"
        verbose_name_plural = "Комментарии"
        ordering = ["created_at"]

    def __str__(self):
        return f"Комментарий к заявке #{self.request_id}"
