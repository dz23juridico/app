import { CalendarDays, FileSearch, ShieldAlert } from "lucide-react";

export type CaseTimelineEvent = {
    id: string;
    date: string | null;
    title: string;
    detail?: string | null;
    source?: string | null;
};

type CaseTimelineReadOnlyProps = {
    events: readonly CaseTimelineEvent[];
    loading?: boolean;
    error?: string | null;
    onRetry?: () => void;
};

function formatDate(value: string | null): string {
    if (!value) return "Data não informada";
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? "Data não informada" : parsed.toLocaleDateString("pt-BR");
}

export function CaseTimelineReadOnly({ events, loading = false, error = null, onRetry }: CaseTimelineReadOnlyProps) {
    return (
        <section className="dz23-panel dz23-stack" aria-labelledby="case-timeline-title" data-testid="case-timeline-read-only">
            <div className="dz23-page-heading">
                <div>
                    <p className="dz23-kicker">CASO · LINHA DO TEMPO</p>
                    <h2 id="case-timeline-title">Linha do tempo com fonte</h2>
                    <p>Eventos são exibidos somente quando vierem de uma origem autorizada.</p>
                </div>
                <span className="dz23-planning">Somente leitura</span>
            </div>

            {loading && <p className="dz23-muted" role="status">Carregando eventos autorizados…</p>}
            {error && <div className="dz23-notice dz23-error" role="alert"><ShieldAlert aria-hidden="true" size={18} /><span>{error}</span>{onRetry && <button type="button" className="dz23-secondary" onClick={onRetry}>Tentar carregar eventos novamente</button>}</div>}
            {!loading && !error && events.length === 0 && <div className="dz23-empty-state"><CalendarDays aria-hidden="true" size={26} /><h3>Nenhum evento com fonte</h3><p>A linha do tempo permanece vazia até o motor retornar eventos rastreáveis.</p></div>}
            {!loading && !error && events.length > 0 && <ol className="dz23-stack" aria-label="Eventos autorizados do caso">
                {events.map((event) => <li className="dz23-stage-block" key={event.id}>
                    <div className="dz23-card-heading"><CalendarDays aria-hidden="true" size={17} /><strong>{event.title}</strong><span>{formatDate(event.date)}</span></div>
                    {event.detail && <p>{event.detail}</p>}
                    {event.source ? <p className="dz23-muted"><FileSearch aria-hidden="true" size={14} /> Fonte: {event.source}</p> : <p className="dz23-error"><ShieldAlert aria-hidden="true" size={14} /> Fonte ausente — pendente de conferência</p>}
                </li>)}
            </ol>}
            <p className="dz23-notice"><ShieldAlert aria-hidden="true" size={18} /><span>Esta tela não cria datas nem andamentos. Evento sem fonte nunca é apresentado como fato confirmado.</span></p>
        </section>
    );
}
