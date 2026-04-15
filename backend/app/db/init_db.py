from app.db.base import Base
from app.db.session import engine
from app.models import Task, User


def create_tables() -> None:
    Base.metadata.create_all(bind=engine)
