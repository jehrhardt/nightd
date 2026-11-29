import typer
import uvicorn

app = typer.Typer(help="nightd CLI.", no_args_is_help=True)


@app.callback()
def callback() -> None:
    """Manage nightd."""


@app.command()
def serve(
    host: str = typer.Option("127.0.0.1", help="Host to bind the API server to."),
    port: int = typer.Option(8000, help="Port to bind the API server to."),
) -> None:
    """Start the nightd API server."""
    uvicorn.run("nightd.api:app", host=host, port=port)


@app.command()
def version() -> None:
    """Print the nightd version."""
    typer.echo("nightd 0.1.0")
