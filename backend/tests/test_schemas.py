import pytest
from pydantic import ValidationError

from app.schemas import TaskCreate


def test_task_schema_normalizes_title():
    task = TaskCreate(title="  Learn Python  ")
    assert task.title == "Learn Python"
    assert task.status == "pending"


@pytest.mark.parametrize(
    "values",
    [
        {"title": "   "},
        {"title": "Valid", "status": "unknown"},
        {"title": "Valid", "priority": "urgent"},
        {"title": "Valid", "due_date": "not-a-date"},
    ],
)
def test_task_schema_rejects_invalid_input(values):
    with pytest.raises(ValidationError):
        TaskCreate(**values)
