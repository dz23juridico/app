from __future__ import annotations

from pathlib import Path
from types import SimpleNamespace
from uuid import uuid4

import pytest

from dz23_api.pages import get_page
from dz23_api.tenant_context import TenantContext


class _Connection:
    def __init__(self, row):
        self.row = row

    def execute(self, query, params):
        assert "current_setting('app.tenant_id', true)::uuid" in query
        assert params[1:] == (DOCUMENT_ID, CASE_ID)
        return self

    def fetchone(self):
        return self.row


TENANT_ID = uuid4()
CASE_ID = uuid4()
DOCUMENT_ID = uuid4()


def _context(row):
    return TenantContext(
        connection=_Connection(row),
        subject="user-a",
        tenant_id=TENANT_ID,
        role="advogado",
        scopes=frozenset({"casos:read"}),
    )


@pytest.fixture
def page_settings(tmp_path: Path, monkeypatch):
    settings = SimpleNamespace(
        upload_root=tmp_path,
        pdf_render_dpi=200,
        pdf_render_max_pixels=25_000_000,
    )
    monkeypatch.setattr("dz23_api.pages.get_settings", lambda: settings)
    return settings


def test_page_route_serves_ready_local_image(page_settings):
    upload_id = uuid4()
    object_path = page_settings.upload_root / str(TENANT_ID) / str(upload_id) / "object"
    object_path.parent.mkdir(parents=True)
    object_path.write_bytes(b"PNG-synthetic")
    row = (
        "evidencia.png",
        f"{TENANT_ID}/{upload_id}/evidencia.png",
        "local",
        "completed",
        "pronta",
    )

    response = get_page(CASE_ID, DOCUMENT_ID, 1, _context(row))

    assert response.status_code == 200
    assert response.media_type == "image/png"
    assert response.body == b"PNG-synthetic"
    assert response.headers["cache-control"] == "private, no-store"
    assert response.headers["x-content-type-options"] == "nosniff"


def test_page_route_rejects_storage_key_from_another_tenant(page_settings):
    other_tenant = uuid4()
    row = (
        "evidencia.png",
        f"{other_tenant}/{uuid4()}/evidencia.png",
        "local",
        "completed",
        "pronta",
    )

    with pytest.raises(Exception) as error:
        get_page(CASE_ID, DOCUMENT_ID, 1, _context(row))

    assert error.value.status_code == 404


def test_page_route_does_not_serve_unready_page(page_settings):
    row = (
        "evidencia.png",
        f"{TENANT_ID}/{uuid4()}/evidencia.png",
        "local",
        "completed",
        "pendente",
    )

    with pytest.raises(Exception) as error:
        get_page(CASE_ID, DOCUMENT_ID, 1, _context(row))

    assert error.value.status_code == 409
