-- F2-10: aceite humano explícito para lacunas do inventário.
-- A escrita será liberada junto do step-up/MFA da AP-23; esta migração só
-- estabelece o armazenamento tenant-scoped que o contador pode consultar.
ALTER TABLE f201_document_pages
    DROP CONSTRAINT IF EXISTS f201_document_pages_status_check;
ALTER TABLE f201_document_pages
    ADD CONSTRAINT f201_document_pages_status_check
    CHECK (status IN ('pendente', 'processando', 'pronta', 'falhou', 'ilegivel',
                      'retirada por sigilo'));

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'f201_pages_tenant_id_id_key'
    ) THEN
        ALTER TABLE f201_document_pages
            ADD CONSTRAINT f201_pages_tenant_id_id_key UNIQUE (tenant_id, id);
    END IF;
END $$;

CREATE TABLE IF NOT EXISTS f209_inventory_acceptances (
    id uuid PRIMARY KEY,
    tenant_id uuid NOT NULL REFERENCES f102_tenants(id) ON DELETE RESTRICT,
    case_id uuid NOT NULL,
    document_id uuid,
    page_id uuid,
    justification text NOT NULL CHECK (length(trim(justification)) BETWEEN 1 AND 4000),
    accepted_by text NOT NULL CHECK (length(trim(accepted_by)) BETWEEN 1 AND 255),
    mfa_verified_at timestamptz NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT f209_acceptance_target_check CHECK (
        (document_id IS NOT NULL AND page_id IS NULL)
        OR (document_id IS NULL AND page_id IS NOT NULL)
    ),
    CONSTRAINT f209_acceptance_case_fk
        FOREIGN KEY (tenant_id, case_id) REFERENCES f102_cases(tenant_id, id)
        ON DELETE RESTRICT,
    CONSTRAINT f209_acceptance_document_fk
        FOREIGN KEY (tenant_id, document_id) REFERENCES f201_documents(tenant_id, id)
        ON DELETE CASCADE,
    CONSTRAINT f209_acceptance_page_fk
        FOREIGN KEY (tenant_id, page_id) REFERENCES f201_document_pages(tenant_id, id)
        ON DELETE CASCADE
);

CREATE UNIQUE INDEX IF NOT EXISTS f209_acceptance_document_once_idx
    ON f209_inventory_acceptances (tenant_id, document_id)
    WHERE document_id IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS f209_acceptance_page_once_idx
    ON f209_inventory_acceptances (tenant_id, page_id)
    WHERE page_id IS NOT NULL;

CREATE OR REPLACE FUNCTION f209_validate_acceptance_target()
RETURNS trigger
LANGUAGE plpgsql
AS $$
DECLARE
    target_case uuid;
BEGIN
    IF NEW.document_id IS NOT NULL THEN
        SELECT case_id INTO target_case
        FROM f201_documents
        WHERE tenant_id = NEW.tenant_id AND id = NEW.document_id;
    ELSE
        SELECT d.case_id INTO target_case
        FROM f201_document_pages AS p
        JOIN f201_documents AS d
          ON d.tenant_id = p.tenant_id AND d.id = p.document_id
        WHERE p.tenant_id = NEW.tenant_id AND p.id = NEW.page_id;
    END IF;
    IF target_case IS NULL OR target_case <> NEW.case_id THEN
        RAISE EXCEPTION 'aceite do inventário não corresponde ao caso';
    END IF;
    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS f209_validate_acceptance_target ON f209_inventory_acceptances;
CREATE TRIGGER f209_validate_acceptance_target
    BEFORE INSERT OR UPDATE ON f209_inventory_acceptances
    FOR EACH ROW EXECUTE FUNCTION f209_validate_acceptance_target();

ALTER TABLE f209_inventory_acceptances ENABLE ROW LEVEL SECURITY;
ALTER TABLE f209_inventory_acceptances FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS f209_acceptances_select ON f209_inventory_acceptances;
CREATE POLICY f209_acceptances_select ON f209_inventory_acceptances
    FOR SELECT USING (tenant_id = current_setting('app.tenant_id', true)::uuid);
DROP POLICY IF EXISTS f209_acceptances_insert ON f209_inventory_acceptances;
CREATE POLICY f209_acceptances_insert ON f209_inventory_acceptances
    FOR INSERT WITH CHECK (tenant_id = current_setting('app.tenant_id', true)::uuid);

COMMENT ON TABLE f209_inventory_acceptances IS
    'Aceite específico de lacuna do inventário; a escrita exige step-up MFA da AP-23.';
