DROP TABLE IF EXISTS f209_inventory_acceptances CASCADE;
DROP FUNCTION IF EXISTS f209_validate_acceptance_target();
ALTER TABLE f201_document_pages
    DROP CONSTRAINT IF EXISTS f201_document_pages_status_check;
ALTER TABLE f201_document_pages
    ADD CONSTRAINT f201_document_pages_status_check
    CHECK (status IN ('pendente', 'processando', 'pronta', 'falhou', 'ilegivel'));
