from fastapi import FastAPI

from nightd.model import HealthResponse

app = FastAPI(title="nightd")


@app.get("/health")
def health() -> HealthResponse:
    return HealthResponse(status="ok")
