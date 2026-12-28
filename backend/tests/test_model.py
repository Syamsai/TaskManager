from sqlalchemy import create_engine
from sqlalchemy.orm import Session

from app.database import Base
from app.models import Task


def test_task_model_persists_defaults():
    engine = create_engine("sqlite://")
    Base.metadata.create_all(engine)
    with Session(engine) as session:
        task = Task(title="Learn Python")
        session.add(task)
        session.commit()
        saved = session.get(Task, task.id)
        assert saved is not None
        assert saved.title == "Learn Python"
        assert saved.status == "pending"
        assert saved.priority == "medium"
        assert saved.created_at is not None
        assert saved.due_date is None
    engine.dispose()
