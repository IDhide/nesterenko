from io import BytesIO

from django.core.files.base import ContentFile
from django.db import models
from PIL import Image


def compress_image(image_field, max_side=1920, quality=82):
    """Сжимает загруженное изображение: ресайз до max_side, JPEG quality=82.

    Выполняется только для свежезагруженных файлов (поле ещё не сохранено).
    """
    if not image_field or image_field._committed:
        return
    image_field.seek(0)
    img = Image.open(image_field).convert("RGB")
    img.thumbnail((max_side, max_side))
    buffer = BytesIO()
    img.save(buffer, format="JPEG", quality=quality, optimize=True)
    base = image_field.name.rsplit("/", 1)[-1].rsplit(".", 1)[0]
    image_field.save(f"{base}.jpg", ContentFile(buffer.getvalue()), save=False)


class Project(models.Model):
    """Проект: главное фото и короткое описание обязательны — это карточка."""

    title = models.CharField("Название", max_length=200)
    slug = models.SlugField("Slug (URL)", unique=True)
    short_description = models.CharField(
        "Короткое описание (для карточки)", max_length=300
    )
    main_image = models.ImageField("Главное изображение", upload_to="projects/")
    # Данные страницы проекта
    style = models.CharField("Стиль", max_length=120, blank=True)
    area = models.CharField("Площадь", max_length=60, blank=True)
    year = models.CharField("Год", max_length=10, blank=True)
    description = models.TextField(
        "Полное описание",
        blank=True,
        help_text="Абзацы разделяются пустой строкой.",
    )
    is_published = models.BooleanField("Опубликован", default=True)
    created_at = models.DateTimeField("Создан", auto_now_add=True)

    class Meta:
        verbose_name = "Проект"
        verbose_name_plural = "Проекты"
        ordering = ["-created_at"]

    def __str__(self):
        return self.title

    def save(self, *args, **kwargs):
        compress_image(self.main_image)
        super().save(*args, **kwargs)

    def to_card(self, request=None):
        build = request.build_absolute_uri if request is not None else (lambda u: u)
        return {
            "slug": self.slug,
            "title": self.title,
            "meta": self.short_description,
            "style": self.style,
            "area": self.area,
            "year": self.year,
            "image": build(self.main_image.url),
        }

    def to_detail(self, request=None):
        card = self.to_card(request)
        build = request.build_absolute_uri if request is not None else (lambda u: u)
        card["description"] = [
            p.strip() for p in self.description.split("\n\n") if p.strip()
        ]
        card["gallery"] = [build(img.image.url) for img in self.gallery.all()]
        try:
            ba = self.before_after
            card["beforeAfter"] = {
                "before": build(ba.before.url),
                "after": build(ba.after.url),
            }
        except BeforeAfter.DoesNotExist:
            card["beforeAfter"] = None
        return card


class BeforeAfter(models.Model):
    """Пара «до/после»: создаётся только с двумя фотографиями сразу."""

    project = models.OneToOneField(
        Project,
        on_delete=models.CASCADE,
        related_name="before_after",
        verbose_name="Проект",
    )
    before = models.ImageField("Фото «до»", upload_to="projects/ba/")
    after = models.ImageField("Фото «после»", upload_to="projects/ba/")

    class Meta:
        verbose_name = "До / После"
        verbose_name_plural = "До / После"

    def __str__(self):
        return f"До/после: {self.project.title}"

    def save(self, *args, **kwargs):
        compress_image(self.before)
        compress_image(self.after)
        super().save(*args, **kwargs)


class GalleryImage(models.Model):
    """Фотография галереи проекта."""

    project = models.ForeignKey(
        Project,
        on_delete=models.CASCADE,
        related_name="gallery",
        verbose_name="Проект",
    )
    image = models.ImageField("Фотография", upload_to="projects/gallery/")
    sort = models.PositiveIntegerField("Порядок", default=0)

    class Meta:
        verbose_name = "Фото галереи"
        verbose_name_plural = "Галерея"
        ordering = ["sort", "id"]

    def __str__(self):
        return f"Фото #{self.pk} — {self.project.title}"

    def save(self, *args, **kwargs):
        compress_image(self.image)
        super().save(*args, **kwargs)
