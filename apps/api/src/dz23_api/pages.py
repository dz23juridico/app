from __future__ import annotations

import tempfile
from pathlib import Path
from uuid import UUID

from fastapi import APIRouter, HTTPException, Response

from .config import get_settings
from .pdf_render import PdfRenderUnavailable, render_pdf_page
from .storage import local_object_path
from .tenant_context import CasesReadContext

IMAGE_TYPES = {
    ".tif": "image/tiff",
    ".tiff": "image/tiff",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
}
MAX_PAGE_RESPONSE_BYTES = 50 * 1024 * 1024

router = APIRouter(prefix="/api/v1", tags=["páginas"])


def _read_bounded(path: Path) -> bytes:
    if not path.is_file():
        raise HTTPException(status_code=404, detail="Página não encontrada.")
    size = path.stat().st_size
    if size > MAX_PAGE_RESPONSE_BYTES:
        raise HTTPException(status_code=413, detail="Página excede o limite de visualização.")
    return path.read_bytes()


@router.get(
    "/casos/{case_id}/documentos/{document_id}/paginas/{page_number}",
    response_class=Response,
    responses={200: {"content": {"image/png": {}, "image/jpeg": {}, "image/tiff": {}}}},
)
def get_page(
    case_id: UUID,
    document_id: UUID,
    page_number: int,
    context: CasesReadContext,
) -> Response:
    if page_number < 1:
        raise HTTPException(status_code=404, detail="Página não encontrada.")

    row = context.connection.execute(
        """
        SELECT d.original_name, d.storage_key, s.storage_backend, s.state,
               p.status
        FROM f201_documents AS d
        JOIN f201_document_pages AS p
          ON p.tenant_id = d.tenant_id AND p.document_id = d.id
         AND p.page_number = %s
        LEFT JOIN LATERAL (
            SELECT storage_backend, state
            FROM f202_upload_sessions
            WHERE tenant_id = d.tenant_id AND document_id = d.id
            ORDER BY created_at DESC
            LIMIT 1
        ) AS s ON true
        JOIN f102_cases AS c
          ON c.tenant_id = d.tenant_id AND c.id = d.case_id
        WHERE d.tenant_id = current_setting('app.tenant_id', true)::uuid
          AND d.id = %s AND d.case_id = %s AND c.deleted_at IS NULL
        """,
        (page_number, document_id, case_id),
    ).fetchone()
    # Do not distinguish another tenant/case/document from a missing page.
    if row is None:
        raise HTTPException(status_code=404, detail="Página não encontrada.")
    original_name, storage_key, storage_backend, upload_state, page_status = row
    if upload_state != "completed":
        raise HTTPException(status_code=409, detail="O documento ainda não está disponível.")
    if page_status != "pronta":
        raise HTTPException(status_code=409, detail="A página ainda não está pronta para leitura.")
    if storage_backend != "local":
        raise HTTPException(
            status_code=503,
            detail="O leitor deste armazenamento ainda não está disponível.",
        )

    settings = get_settings()
    try:
        source = local_object_path(settings, context.tenant_id, storage_key)
    except ValueError as exc:
        raise HTTPException(status_code=404, detail="Página não encontrada.") from exc
    suffix = Path(original_name).suffix.lower()
    try:
        if suffix in IMAGE_TYPES:
            content = _read_bounded(source)
            media_type = IMAGE_TYPES[suffix]
        elif suffix in {".pdf", ".pdfa"}:
            with tempfile.TemporaryDirectory(prefix="dz23-page-") as temp_dir:
                rendered = render_pdf_page(
                    source,
                    page_number,
                    Path(temp_dir),
                    dpi=settings.pdf_render_dpi,
                    max_pixels=settings.pdf_render_max_pixels,
                )
                content = _read_bounded(rendered.path)
            media_type = "image/png"
        else:
            raise HTTPException(status_code=415, detail="Formato não visualizável.")
    except PdfRenderUnavailable as exc:
        raise HTTPException(
            status_code=422, detail="Não foi possível renderizar a página."
        ) from exc

    return Response(
        content=content,
        media_type=media_type,
        headers={
            "Cache-Control": "private, no-store",
            "X-Content-Type-Options": "nosniff",
        },
    )
