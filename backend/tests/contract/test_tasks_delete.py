import pytest
from rest_framework.test import APIClient

from tasks.models import Task


@pytest.mark.django_db
class TestTasksDelete:
    def setup_method(self):
        self.client = APIClient()

    def test_deletes_task(self):
        task = Task.objects.create(title="Buy groceries", date="2026-07-14")

        response = self.client.delete(f"/api/tasks/{task.id}/")

        assert response.status_code == 204
        assert not Task.objects.filter(id=task.id).exists()

    def test_unknown_task_returns_404(self):
        response = self.client.delete("/api/tasks/999999/")

        assert response.status_code == 404
