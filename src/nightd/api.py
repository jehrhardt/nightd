from pathlib import Path

from fastapi import APIRouter, FastAPI
from fastapi.staticfiles import StaticFiles

from nightd.model import HealthResponse

DEFAULT_FRONTEND_DIR = Path(__file__).resolve().parents[2] / "web" / "dist"

api_router = APIRouter(prefix="/api")


@api_router.get("/health")
def health() -> HealthResponse:
    return HealthResponse(status="ok")


def create_app(frontend_dir: Path | None = DEFAULT_FRONTEND_DIR) -> FastAPI:
    application = FastAPI(title="nightd")
    application.include_router(api_router)
    if frontend_dir is not None and frontend_dir.is_dir():
        application.mount(
            "/", StaticFiles(directory=frontend_dir, html=True), name="frontend"
        )
    return application


app = create_app()
