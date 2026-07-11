from datetime import date

from django.db.models import QuerySet
from rest_framework import viewsets
from rest_framework.exceptions import ValidationError

from .models import Task
from .serializers import TaskSerializer


class TaskViewSet(viewsets.ModelViewSet[Task]):
    queryset = Task.objects.all()
    serializer_class = TaskSerializer

    def get_queryset(self) -> QuerySet[Task]:
        queryset = super().get_queryset()
        if self.action != "list":
            return queryset

        start = self.request.query_params.get("start")
        end = self.request.query_params.get("end")
        if not start or not end:
            raise ValidationError(
                {"detail": "Both 'start' and 'end' query parameters are required."}
            )
        try:
            date.fromisoformat(start)
            date.fromisoformat(end)
        except ValueError:
            raise ValidationError(
                {"detail": "'start' and 'end' must be valid ISO dates (YYYY-MM-DD)."}
            ) from None

        return queryset.filter(date__gte=start, date__lte=end)
