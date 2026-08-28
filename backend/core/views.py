import html
import json
import re

from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_GET, require_POST

from core.models import Article, Project, Review, SiteSettings
from core.telegram import notify_telegram
from requests.models import Request

EMAIL_RE = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]{2,}$")
TELEGRAM_RE = re.compile(r"^@[A-Za-z0-9_]{4,31}$")
PHONE_CHARS_RE = re.compile(r"^[+\d][\d\s()\-]*$")


def is_valid_contact(value: str) -> bool:
    """Телефон (10–11 цифр, можно +7/8, скобки, дефисы), e-mail или @telegram.

    Зеркалит фронтовую проверку (src/lib/validation.ts).
    """
    v = value.strip()
    if not v:
        return False
    if EMAIL_RE.match(v) or TELEGRAM_RE.match(v):
        return True
    if PHONE_CHARS_RE.match(v):
        digits = re.sub(r"\D", "", v)
        return len(digits) in (10, 11)
    return False


@require_GET
def project_list(request):
    """Карточки опубликованных проектов для портфолио."""
    projects = [
        p.to_card(request) for p in Project.objects.filter(is_published=True)
    ]
    return JsonResponse({"projects": projects})


@require_GET
def project_detail(request, slug):
    """Полная страница проекта: описание, галерея, до/после."""
    try:
        project = Project.objects.prefetch_related("gallery").get(
            slug=slug, is_published=True
        )
    except Project.DoesNotExist:
        return JsonResponse({"error": "not found"}, status=404)
    return JsonResponse(project.to_detail(request))


@csrf_exempt
@require_POST
def create_request(request):
    """Приём заявки с формы сайта в отдельную базу."""
    try:
        data = json.loads(request.body)
    except (json.JSONDecodeError, UnicodeDecodeError):
        return JsonResponse({"error": "Некорректный JSON"}, status=400)

    name = str(data.get("name", "")).strip()
    contact = str(data.get("contact", "")).strip()
    if not name or not contact:
        return JsonResponse(
            {"error": "Укажите имя и контакт для связи"}, status=400
        )
    if not is_valid_contact(contact):
        return JsonResponse(
            {
                "error": "Введите корректный телефон (+7 999 123-45-67), "
                "e-mail или @telegram"
            },
            status=400,
        )

    obj = Request.objects.create(
        name=name[:200],
        contact=contact[:200],
        object_type=str(data.get("object_type", ""))[:200],
        message=str(data.get("message", "")),
    )
    notify_telegram(
        "📩 Новая заявка\n"
        f"Имя: {html.escape(obj.name)}\n"
        f"Контакт: {html.escape(obj.contact)}\n"
        f"Тип объекта: {html.escape(obj.object_type)}\n"
        f"Сообщение: {html.escape(obj.message)}"
    )
    return JsonResponse({"ok": True, "id": obj.pk}, status=201)


@require_GET
def review_list(request):
    """Опубликованные отзывы для сайта."""
    reviews = [
        r.to_card(request)
        for r in Review.objects.filter(is_published=True).select_related("project")
    ]
    return JsonResponse({"reviews": reviews})


@require_GET
def site_settings(request):
    """Настройки сайта; если объект ещё не создан — дефолтная пустая структура."""
    obj = SiteSettings.objects.first()
    if obj is None:
        return JsonResponse(
            {
                "hero_subtitle": "",
                "about_text": "",
                "philosophy_p1": "",
                "philosophy_p2": "",
                "packages": [],
                "stages": [],
                "contacts": {
                    "email": "",
                    "telegram": "",
                    "whatsapp": "",
                    "instagram": "",
                    "max": "",
                },
                "images": {"portrait": None, "hero_poster": None, "contact_bg": None},
            }
        )
    return JsonResponse(obj.to_dict(request))


@require_GET
def article_list(request):
    """Карточки опубликованных статей блога."""
    articles = [
        a.to_card(request) for a in Article.objects.filter(is_published=True)
    ]
    return JsonResponse({"articles": articles})


@require_GET
def article_detail(request, slug):
    """Полная статья блога."""
    try:
        article = Article.objects.get(slug=slug, is_published=True)
    except Article.DoesNotExist:
        return JsonResponse({"error": "not found"}, status=404)
    return JsonResponse(article.to_detail(request))
