from pathlib import Path

from fastapi.testclient import TestClient

from nightd.api import app, create_app


def test_health() -> None:
    client = TestClient(app)
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_frontend_serving(tmp_path: Path) -> None:
    (tmp_path / "index.html").write_text("<html><body>nightd</body></html>")
    client = TestClient(create_app(frontend_dir=tmp_path))

    index_response = client.get("/")
    assert index_response.status_code == 200
    assert "nightd" in index_response.text

    health_response = client.get("/api/health")
    assert health_response.status_code == 200
    assert health_response.json() == {"status": "ok"}
