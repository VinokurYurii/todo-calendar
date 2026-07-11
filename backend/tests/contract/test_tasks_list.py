import pytest
from rest_framework.test import APIClient

from tasks.models import Task


@pytest.mark.django_db
class TestTasksList:
    def setup_method(self):
        self.client = APIClient()

    def test_empty_range_returns_empty_list(self):
        response = self.client.get(
            "/api/tasks/", {"start": "2026-07-01", "end": "2026-07-31"}
        )

        assert response.status_code == 200
        assert response.json() == []

    def test_filters_by_date_range(self):
        Task.objects.create(title="In range", date="2026-07-15")
        Task.objects.create(title="Before range", date="2026-06-30")
        Task.objects.create(title="After range", date="2026-08-01")

        response = self.client.get(
            "/api/tasks/", {"start": "2026-07-01", "end": "2026-07-31"}
        )

        assert response.status_code == 200
        titles = [t["title"] for t in response.json()]
        assert titles == ["In range"]

    def test_missing_start_or_end_returns_400(self):
        response = self.client.get("/api/tasks/", {"start": "2026-07-01"})

        assert response.status_code == 400
        assert "detail" in response.json()
