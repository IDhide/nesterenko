import json

from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_GET, require_POST

from core.models import Project
from requests.models import Request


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

    obj = Request.objects.create(
        name=name[:200],
        contact=contact[:200],
        object_type=str(data.get("object_type", ""))[:200],
        message=str(data.get("message", "")),
    )
    return JsonResponse({"ok": True, "id": obj.pk}, status=201)
