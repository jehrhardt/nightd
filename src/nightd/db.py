from collections.abc import Generator
from pathlib import Path

from sqlalchemy import Engine
from sqlmodel import Session, SQLModel, create_engine

DEFAULT_DB_PATH = Path("nightd.db")


def get_engine(db_path: Path | str = DEFAULT_DB_PATH) -> Engine:
    url = f"sqlite:///{db_path}"
    return create_engine(url, connect_args={"check_same_thread": False})


def init_db(engine: Engine) -> None:
    SQLModel.metadata.create_all(engine)


def get_session(engine: Engine) -> Generator[Session]:
    with Session(engine) as session:
        yield session
