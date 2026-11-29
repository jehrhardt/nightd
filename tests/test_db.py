from pathlib import Path

from sqlmodel import Session, select

from nightd.db import get_engine, get_session, init_db


def test_sqlite_db_session(tmp_path: Path) -> None:
    db_file = tmp_path / "test.db"
    engine = get_engine(db_file)
    init_db(engine)

    sessions = get_session(engine)
    session = next(sessions)
    assert isinstance(session, Session)
    result = session.exec(select(1)).one()
    assert result == 1
    sessions.close()
