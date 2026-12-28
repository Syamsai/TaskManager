from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker

from app import database


def test_database_session(monkeypatch):
    engine = create_engine("sqlite://")
    monkeypatch.setattr(database, "SessionLocal", sessionmaker(bind=engine))
    dependency = database.get_db()
    session = next(dependency)
    try:
        assert session.execute(text("SELECT 1")).scalar_one() == 1
    finally:
        dependency.close()
        engine.dispose()
