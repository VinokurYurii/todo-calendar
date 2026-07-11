from django.db import models


class Task(models.Model):
    class Status(models.TextChoices):
        NOT_DONE = "not_done", "Not done"
        DONE = "done", "Done"

    title = models.CharField(max_length=200)
    date = models.DateField(db_index=True)
    status = models.CharField(
        max_length=20, choices=Status.choices, default=Status.NOT_DONE
    )
    # Reserved for future subtask support (FR-013); unused this iteration.
    parent = models.ForeignKey(
        "self",
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="children",
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["date", "created_at"]

    def __str__(self) -> str:
        return f"{self.title} ({self.date})"
