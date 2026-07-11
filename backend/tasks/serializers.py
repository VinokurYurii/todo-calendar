from typing import Any

from rest_framework import serializers

from .models import Task


class TaskSerializer(serializers.ModelSerializer[Task]):
    class Meta:
        model = Task
        fields = [
            "id",
            "title",
            "date",
            "status",
            "parent",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "parent", "created_at", "updated_at"]

    def validate_title(self, value: str) -> str:
        stripped = value.strip()
        if not stripped:
            raise serializers.ValidationError("This field may not be blank.")
        return stripped

    def create(self, validated_data: dict[str, Any]) -> Task:
        # Status is always initialized to "not_done" on creation (FR-006),
        # regardless of what a client sends.
        validated_data.pop("status", None)
        return Task.objects.create(**validated_data)
