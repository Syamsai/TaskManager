from fastapi.testclient import TestClient
from sqlalchemy import URL, create_engine
from sqlalchemy.orm import sessionmaker

import app.main as main
from app.database import get_db


def test_tasks_persist_across_app_restarts(tmp_path, monkeypatch):
    url = URL.create("sqlite", database=str(tmp_path / "test.db"))

    def run_app(engine):
        sessions = sessionmaker(bind=engine, expire_on_commit=False)

        def override_db():
            with sessions() as session:
                yield session

        monkeypatch.setattr(main, "engine", engine)
        main.app.dependency_overrides[get_db] = override_db
        return TestClient(main.app)

    first_engine = create_engine(url, connect_args={"check_same_thread": False})
    try:
        with run_app(first_engine) as client:
            response = client.post("/tasks", json={"title": "Persisted task"})
            assert response.status_code == 201
            task_id = response.json()["id"]
        first_engine.dispose()

        second_engine = create_engine(url, connect_args={"check_same_thread": False})
        try:
            with run_app(second_engine) as client:
                response = client.get(f"/tasks/{task_id}")
                assert response.status_code == 200
                assert response.json()["title"] == "Persisted task"
        finally:
            second_engine.dispose()
    finally:
        main.app.dependency_overrides.clear()
        first_engine.dispose()
