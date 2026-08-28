class RequestsRouter:
    """Все модели приложения requests живут в отдельной базе requests.sqlite3."""

    app_label = "requests"

    def db_for_read(self, model, **hints):
        if model._meta.app_label == self.app_label:
            return "requests"
        return None

    def db_for_write(self, model, **hints):
        if model._meta.app_label == self.app_label:
            return "requests"
        return None

    def allow_migrate(self, db, app_label, model_name=None, **hints):
        if app_label == self.app_label:
            return db == "requests"
        return db == "default"
