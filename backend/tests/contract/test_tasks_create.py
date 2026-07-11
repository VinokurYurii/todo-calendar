import pytest
from rest_framework.test import APIClient

from tasks.models import Task


@pytest.mark.django_db
class TestTasksCreate:
    def setup_method(self):
        self.client = APIClient()

    def test_creates_task_with_not_done_status(self):
        response = self.client.post(
            "/api/tasks/", {"title": "Buy groceries", "date": "2026-07-14"}
        )

        assert response.status_code == 201
        body = response.json()
        assert body["title"] == "Buy groceries"
        assert body["date"] == "2026-07-14"
        assert body["status"] == "not_done"
        assert Task.objects.count() == 1

    def test_ignores_client_supplied_status(self):
        response = self.client.post(
            "/api/tasks/",
            {"title": "Sneaky", "date": "2026-07-14", "status": "done"},
        )

        assert response.status_code == 201
        assert response.json()["status"] == "not_done"

    def test_blank_title_is_rejected(self):
        response = self.client.post(
            "/api/tasks/", {"title": "   ", "date": "2026-07-14"}
        )

        assert response.status_code == 400
        assert "title" in response.json()
        assert Task.objects.count() == 0

    def test_missing_title_is_rejected(self):
        response = self.client.post("/api/tasks/", {"date": "2026-07-14"})

        assert response.status_code == 400
        assert "title" in response.json()
