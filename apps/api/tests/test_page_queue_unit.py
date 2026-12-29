from __future__ import annotations

import uuid

from dz23_api.page_inventory import enqueue_page_inventory
from dz23_api.page_processing import enqueue_page_processing


class _Result:
    def __init__(self, row):
        self._row = row

    def fetchone(self):
        return self._row


class _Connection:
    def __init__(self, *rows):
        self.rows = iter(rows)
        self.calls = []

    def execute(self, query, params):
        self.calls.append((str(query), params))
        return _Result(next(self.rows))


def test_inventory_enqueue_reads_existing_id_after_conflict():
    tenant_id = uuid.uuid4()
    document_id = uuid.uuid4()
    existing_id = uuid.uuid4()
    connection = _Connection(None, (existing_id,))

    assert enqueue_page_inventory(connection, tenant_id, document_id) == existing_id
    assert len(connection.calls) == 2
    assert "ON CONFLICT" in connection.calls[0][0]
    assert "SELECT id FROM f207_page_inventory_jobs" in connection.calls[1][0]
    assert connection.calls[1][1] == (tenant_id, document_id)


def test_page_processing_enqueue_reads_existing_id_after_conflict():
    tenant_id = uuid.uuid4()
    page_id = uuid.uuid4()
    existing_id = uuid.uuid4()
    connection = _Connection(None, (existing_id,))

    assert enqueue_page_processing(connection, tenant_id, page_id) == existing_id
    assert len(connection.calls) == 2
    assert "ON CONFLICT" in connection.calls[0][0]
    assert "SELECT id FROM f208_page_processing_jobs" in connection.calls[1][0]
    assert connection.calls[1][1] == (tenant_id, page_id)
