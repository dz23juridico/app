"use client";

import { useEffect, useState } from "react";
import { Download, FileText, FolderOpen, RefreshCw, ShieldAlert } from "lucide-react";
import { getProjectDirectoryLevel } from "@/app/lib/mikeApi";
import { downloadDocumentFile } from "@/app/lib/downloadDocument";
import type { Document } from "@/app/components/shared/types";

type LoadState = "loading" | "ready" | "empty" | "error";

type CaseDocumentWorkspaceProps = {
    caseId: string;
};

function documentStatus(document: Document): string {
    if (document.status === "ready") return "Pronto para leitura";
    if (document.status === "processing") return "Processando leitura";
    if (document.status === "error") return "Leitura com erro";
    return "Aguardando leitura";
}

export function CaseDocumentWorkspace({ caseId }: CaseDocumentWorkspaceProps) {
    const [documents, setDocuments] = useState<Document[]>([]);
    const [state, setState] = useState<LoadState>("loading");
    const [error, setError] = useState<string | null>(null);
    const [downloadingId, setDownloadingId] = useState<string | null>(null);
    const [downloadError, setDownloadError] = useState<string | null>(null);

    async function fetchDocuments(signal?: AbortSignal) {
        return getProjectDirectoryLevel(caseId, { limit: 100, signal });
    }

    async function loadDocuments(signal?: AbortSignal) {
        setState("loading");
        setError(null);
        try {
            const result = await fetchDocuments(signal);
            if (signal?.aborted) return;
            setDocuments(result.documents);
            setState(result.documents.length > 0 ? "ready" : "empty");
        } catch {
            if (signal?.aborted) return;
            setDocuments([]);
            setError("Não foi possível carregar os autos autorizados.");
            setState("error");
        }
    }

    useEffect(() => {
        const controller = new AbortController();
        fetchDocuments(controller.signal)
            .then((result) => {
                if (controller.signal.aborted) return;
                setDocuments(result.documents);
                setState(result.documents.length > 0 ? "ready" : "empty");
            })
            .catch(() => {
                if (controller.signal.aborted) return;
                setDocuments([]);
                setError("Não foi possível carregar os autos autorizados.");
                setState("error");
            });
        return () => controller.abort();
    }, [caseId]);

    async function download(document: Document) {
        if (downloadingId) return;
        setDownloadingId(document.id);
        setDownloadError(null);
        try {
            await downloadDocumentFile(document.id, undefined, document.filename);
        } catch {
            setDownloadError("Não foi possível abrir este documento autorizado.");
        } finally {
            setDownloadingId(null);
        }
    }

    return (
        <section className="dz23-stack" aria-labelledby="case-document-workspace-title" data-testid="case-document-workspace">
            <div className="dz23-page-heading">
                <div>
                    <p className="dz23-kicker">CASO · AUTOS E DOCUMENTOS</p>
                    <h2 id="case-document-workspace-title">Documentos autorizados</h2>
                    <p>Abra os arquivos vinculados ao caso e confira a origem antes de usar qualquer informação.</p>
                </div>
                <span className="dz23-planning">Caso {caseId}</span>
            </div>

            <div className="dz23-governance" role="note">
                <ShieldAlert aria-hidden="true" size={19} />
                <span>Esta tela mostra somente o diretório retornado pelo servidor para este caso. Ela não inventa páginas, classificação ou conteúdo jurídico.</span>
            </div>

            {state === "loading" && <p className="dz23-muted" role="status">Carregando documentos autorizados…</p>}
            {state === "error" && <div className="dz23-panel"><p className="dz23-error" role="alert">{error}</p><button type="button" className="dz23-secondary" onClick={() => void loadDocuments()}><RefreshCw aria-hidden="true" size={16} /> Tentar novamente</button></div>}
            {state === "empty" && <div className="dz23-panel dz23-empty-state"><FolderOpen aria-hidden="true" size={28} /><h3>Nenhum documento encontrado</h3><p>O diretório autorizado deste caso não retornou arquivos.</p></div>}
            {state === "ready" && <div className="dz23-panel" role="list" aria-label="Documentos autorizados do caso">
                {documents.map((document) => <article className="dz23-document-row" key={document.id} role="listitem">
                    <FileText aria-hidden="true" size={19} />
                    <div><strong>{document.filename}</strong><span>{documentStatus(document)}{document.page_count != null ? ` · ${document.page_count} página(s)` : ""}</span></div>
                    <button type="button" className="dz23-secondary" onClick={() => void download(document)} disabled={downloadingId !== null} aria-label={`Abrir ${document.filename}`}>
                        <Download aria-hidden="true" size={16} /> {downloadingId === document.id ? "Abrindo…" : "Abrir arquivo"}
                    </button>
                </article>)}
                {downloadError && <p className="dz23-error" role="alert">{downloadError}</p>}
            </div>}
        </section>
    );
}
