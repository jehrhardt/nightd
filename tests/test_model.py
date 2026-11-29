from nightd.model import HealthResponse


def test_health_response_default() -> None:
    model = HealthResponse()
    assert model.status == "ok"


def test_health_response_custom() -> None:
    model = HealthResponse(status="degraded")
    assert model.status == "degraded"
