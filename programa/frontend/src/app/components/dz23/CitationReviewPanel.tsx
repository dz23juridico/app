"use client";

import { ExternalLink, FileCheck2, FileWarning } from "lucide-react";

export type CitationReviewItem = {
    id: string;
    chatId: string;
    filename?: string | null;
    page?: number | null;
    quote?: string | null;
};

type CitationReviewPanelProps = {
    citations: readonly CitationReviewItem[];
    loading?: boolean;
    error?: string | null;
    onRetry?: () => void;
    compact?: boolean;
};

export function CitationReviewPanel({ citations, loading = false, error = null, onRetry, compact = false }: CitationReviewPanelProps) {
    return (
        <section className="dz23-panel dz23-stack" aria-labelledby="citation-review-title" data-testid="citation-review-panel">
            {!compact && <div className="dz23-page-heading">
                <div>
                    <p className="dz23-kicker">CASO · FONTES</p>
                    <h2 id="citation-review-title">Citações para conferir</h2>
                    <p>As citações retornadas pela IA ficam separadas das fontes confirmadas pelo advogado.</p>
                </div>
                <span className="dz23-planning">Revisão humana</span>
            </div>}

            {loading && <p className="dz23-muted" role="status">Carregando citações…</p>}
            {error && <div className="dz23-notice dz23-error" role="alert"><FileWarning aria-hidden="true" size={18} /><span>{error}</span>{onRetry && <button type="button" className="dz23-secondary" onClick={onRetry}>Tentar carregar fontes novamente</button>}</div>}
            {!loading && !error && citations.length === 0 && <p className="dz23-muted">Nenhuma citação foi retornada pelas conversas deste caso.</p>}
            {!loading && !error && citations.length > 0 && <div className="dz23-stack" role="list" aria-label="Citações retornadas pela IA">
                {citations.map((citation) => <article className="dz23-stage-block" key={citation.id} role="listitem">
                    <div className="dz23-card-heading"><FileCheck2 aria-hidden="true" size={18} /><strong>{citation.filename || "Fonte sem nome"}{citation.page != null ? ` · fls. ${citation.page}` : ""}</strong><span className="dz23-planning">Retornada pela IA</span></div>
                    <p>{citation.quote || "A conversa não retornou trecho textual."}</p>
                    <a className="dz23-link-button" href={`/assistant/chat/${encodeURIComponent(citation.chatId)}`}><ExternalLink aria-hidden="true" size={15} /> Conferir conversa</a>
                </article>)}
            </div>}
            <p className="dz23-notice"><FileWarning aria-hidden="true" size={18} /><span>Uma citação retornada pela IA não é prova confirmada. A confirmação, a origem e a folha precisam ser conferidas pelo advogado.</span></p>
        </section>
    );
}
