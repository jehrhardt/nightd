from pytest import MonkeyPatch
from typer.testing import CliRunner

from nightd import cli
from nightd.cli import app

runner = CliRunner()


def test_cli_no_args_prints_help() -> None:
    result = runner.invoke(app, [])
    assert "nightd CLI." in result.stdout
    assert "serve" in result.stdout


def test_cli_help() -> None:
    result = runner.invoke(app, ["--help"])
    assert result.exit_code == 0
    assert "nightd CLI." in result.stdout
    assert "serve" in result.stdout


def test_cli_serve(monkeypatch: MonkeyPatch) -> None:
    calls: list[tuple[str, str, int]] = []

    def fake_run(target: str, *, host: str, port: int) -> None:
        calls.append((target, host, port))

    monkeypatch.setattr(cli.uvicorn, "run", fake_run)
    result = runner.invoke(app, ["serve"])
    assert result.exit_code == 0
    assert calls == [("nightd.api:app", "127.0.0.1", 8000)]


def test_cli_version_option() -> None:
    result = runner.invoke(app, ["--version"])
    assert result.exit_code == 0
    assert "nightd 0.1.0" in result.stdout
