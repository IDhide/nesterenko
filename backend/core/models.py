from io import BytesIO

from django.core.files.base import ContentFile
from django.db import models
from django.utils import timezone
from PIL import Image


def compress_image(image_field, max_side=1920, quality=82):
    """Сжимает загруженное изображение: ресайз до max_side, WebP quality=82.

    Выполняется только для свежезагруженных файлов (поле ещё не сохранено).
    """
    if not image_field or image_field._committed:
        return
    image_field.seek(0)
    img = Image.open(image_field).convert("RGB")
    img.thumbnail((max_side, max_side))
    buffer = BytesIO()
    img.save(buffer, format="WEBP", quality=quality, method=4)
    base = image_field.name.rsplit("/", 1)[-1].rsplit(".", 1)[0]
    image_field.save(f"{base}.webp", ContentFile(buffer.getvalue()), save=False)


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


class Review(models.Model):
    """Отзыв клиента, опционально привязанный к проекту."""

    name = models.CharField("Имя", max_length=120)
    text = models.TextField("Текст отзыва")
    project = models.ForeignKey(
        Project,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="reviews",
        verbose_name="Проект",
    )
    photo = models.ImageField("Фото клиента", upload_to="reviews/", blank=True)
    sort = models.PositiveIntegerField("Порядок", default=0)
    is_published = models.BooleanField("Опубликован", default=True)
    created_at = models.DateTimeField("Создан", auto_now_add=True)

    class Meta:
        verbose_name = "Отзыв"
        verbose_name_plural = "Отзывы"
        ordering = ["sort", "-created_at"]

    def __str__(self):
        return f"{self.name}: {self.text[:50]}"

    def save(self, *args, **kwargs):
        compress_image(self.photo)
        super().save(*args, **kwargs)

    def to_card(self, request=None):
        build = request.build_absolute_uri if request is not None else (lambda u: u)
        return {
            "name": self.name,
            "text": self.text,
            "project_title": self.project.title if self.project else None,
            "project_slug": self.project.slug if self.project else None,
            "photo": build(self.photo.url) if self.photo else None,
        }


class SiteSettings(models.Model):
    """Настройки сайта — singleton: всегда один объект с pk=1."""

    hero_subtitle = models.TextField("Подзаголовок на главной", blank=True)
    about_text = models.TextField("Обо мне", blank=True)
    philosophy_p1 = models.TextField("Философия, абзац 1", blank=True)
    philosophy_p2 = models.TextField("Философия, абзац 2", blank=True)
    packages = models.JSONField(
        "Пакеты услуг",
        default=list,
        blank=True,
        help_text='Список {"title", "essence", "items": [...]}.',
    )
    stages = models.JSONField(
        "Этапы работы",
        default=list,
        blank=True,
        help_text='Список {"word", "title", "text"}.',
    )
    contact_email = models.CharField("E-mail", max_length=200, blank=True)
    contact_telegram = models.CharField("Telegram", max_length=200, blank=True)
    contact_whatsapp = models.CharField("WhatsApp", max_length=200, blank=True)
    contact_instagram = models.CharField("Instagram", max_length=200, blank=True)
    contact_max = models.CharField("MAX", max_length=200, blank=True)
    portrait = models.ImageField("Портрет", upload_to="site/", blank=True)
    hero_poster = models.ImageField("Постер главной", upload_to="site/", blank=True)
    contact_bg = models.ImageField(
        "Фон блока контактов", upload_to="site/", blank=True
    )

    class Meta:
        verbose_name = "Настройки сайта"
        verbose_name_plural = "Настройки сайта"

    def __str__(self):
        return "Настройки сайта"

    def save(self, *args, **kwargs):
        self.pk = 1
        compress_image(self.portrait)
        compress_image(self.hero_poster)
        compress_image(self.contact_bg)
        super().save(*args, **kwargs)

    def to_dict(self, request=None):
        build = request.build_absolute_uri if request is not None else (lambda u: u)

        def img(field):
            return build(field.url) if field else None

        return {
            "hero_subtitle": self.hero_subtitle,
            "about_text": self.about_text,
            "philosophy_p1": self.philosophy_p1,
            "philosophy_p2": self.philosophy_p2,
            "packages": self.packages,
            "stages": self.stages,
            "contacts": {
                "email": self.contact_email,
                "telegram": self.contact_telegram,
                "whatsapp": self.contact_whatsapp,
                "instagram": self.contact_instagram,
                "max": self.contact_max,
            },
            "images": {
                "portrait": img(self.portrait),
                "hero_poster": img(self.hero_poster),
                "contact_bg": img(self.contact_bg),
            },
        }


class Article(models.Model):
    """Статья блога."""

    title = models.CharField("Название", max_length=200)
    slug = models.SlugField("Slug (URL)", unique=True)
    cover = models.ImageField("Обложка", upload_to="blog/")
    excerpt = models.CharField("Анонс", max_length=300)
    text = models.TextField(
        "Текст",
        help_text="Абзацы разделяются пустой строкой.",
    )
    is_published = models.BooleanField("Опубликована", default=True)
    published_at = models.DateTimeField("Дата публикации", default=timezone.now)

    class Meta:
        verbose_name = "Статья"
        verbose_name_plural = "Статьи"
        ordering = ["-published_at"]

    def __str__(self):
        return self.title

    def save(self, *args, **kwargs):
        compress_image(self.cover)
        super().save(*args, **kwargs)

    def to_card(self, request=None):
        build = request.build_absolute_uri if request is not None else (lambda u: u)
        return {
            "slug": self.slug,
            "title": self.title,
            "excerpt": self.excerpt,
            "cover": build(self.cover.url),
            "published_at": self.published_at.isoformat(),
        }

    def to_detail(self, request=None):
        card = self.to_card(request)
        card["text"] = [p.strip() for p in self.text.split("\n\n") if p.strip()]
        return card
