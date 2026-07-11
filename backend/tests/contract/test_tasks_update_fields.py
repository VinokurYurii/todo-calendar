import pytest
from rest_framework.test import APIClient

from tasks.models import Task


@pytest.mark.django_db
class TestTasksUpdateFields:
    def setup_method(self):
        self.client = APIClient()

    def test_edits_title(self):
        task = Task.objects.create(title="Buy groceries", date="2026-07-14")

        response = self.client.patch(
            f"/api/tasks/{task.id}/",
            {"title": "Buy groceries and milk"},
            format="json",
        )

        assert response.status_code == 200
        assert response.json()["title"] == "Buy groceries and milk"

    def test_reschedules_to_another_day(self):
        task = Task.objects.create(title="Buy groceries", date="2026-07-14")

        response = self.client.patch(
            f"/api/tasks/{task.id}/", {"date": "2026-07-20"}, format="json"
        )

        assert response.status_code == 200
        assert response.json()["date"] == "2026-07-20"

    def test_blank_title_edit_is_rejected(self):
        task = Task.objects.create(title="Buy groceries", date="2026-07-14")

        response = self.client.patch(
            f"/api/tasks/{task.id}/", {"title": "   "}, format="json"
        )

        assert response.status_code == 400
        task.refresh_from_db()
        assert task.title == "Buy groceries"
