from importlib.metadata import version
from typing import Annotated

import typer
import uvicorn

app = typer.Typer(help="nightd CLI.", no_args_is_help=True)


def _version_callback(value: bool) -> None:
    if value:
        typer.echo(f"nightd {version('nightd')}")
        raise typer.Exit()


@app.callback()
def callback(
    show_version: Annotated[
        bool,
        typer.Option(
            "--version",
            callback=_version_callback,
            is_eager=True,
            help="Show the nightd version and exit.",
        ),
    ] = False,
) -> None:
    """Manage nightd."""


@app.command()
def serve(
    host: str = typer.Option("127.0.0.1", help="Host to bind the API server to."),
    port: int = typer.Option(8000, help="Port to bind the API server to."),
) -> None:
    """Start the nightd API server."""
    uvicorn.run("nightd.api:app", host=host, port=port)
