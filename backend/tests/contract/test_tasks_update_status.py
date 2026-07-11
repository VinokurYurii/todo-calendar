import pytest
from rest_framework.test import APIClient

from tasks.models import Task


@pytest.mark.django_db
class TestTasksUpdateStatus:
    def setup_method(self):
        self.client = APIClient()

    def test_toggles_to_done(self):
        task = Task.objects.create(title="Buy groceries", date="2026-07-14")

        response = self.client.patch(
            f"/api/tasks/{task.id}/", {"status": "done"}, format="json"
        )

        assert response.status_code == 200
        assert response.json()["status"] == "done"
        task.refresh_from_db()
        assert task.status == "done"

    def test_toggles_back_to_not_done(self):
        task = Task.objects.create(
            title="Buy groceries", date="2026-07-14", status="done"
        )

        response = self.client.patch(
            f"/api/tasks/{task.id}/", {"status": "not_done"}, format="json"
        )

        assert response.status_code == 200
        assert response.json()["status"] == "not_done"

    def test_invalid_status_is_rejected(self):
        task = Task.objects.create(title="Buy groceries", date="2026-07-14")

        response = self.client.patch(
            f"/api/tasks/{task.id}/", {"status": "archived"}, format="json"
        )

        assert response.status_code == 400

    def test_unknown_task_returns_404(self):
        response = self.client.patch(
            "/api/tasks/999999/", {"status": "done"}, format="json"
        )

        assert response.status_code == 404
