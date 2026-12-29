"use client";

import { FormEvent, useState } from "react";
import { AlertCircle, BookOpen, Database, Search, ShieldCheck } from "lucide-react";

type LegalSearchResult = {
    path: string;
    snippet: string;
};

type LegalSearchResponse = {
    state: "ready" | "unavailable";
    reason?: string;
    results: LegalSearchResult[];
    inspectedFiles?: number;
    truncated?: boolean;
};

type DesktopBridge = {
    legalKnowledge?: {
        search: (term: string) => Promise<LegalSearchResponse>;
    };
};

function bridge(): DesktopBridge["legalKnowledge"] | undefined {
    return (window as Window & { mikeDesktop?: DesktopBridge }).mikeDesktop
        ?.legalKnowledge;
}

function unavailableCopy(reason?: string) {
    switch (reason) {
        case "corpus_not_available":
            return {
                title: "O acervo ainda não está disponível",
                body: "O programa encontrou o repositório, mas ele ainda não contém um corpus de leis consultável.",
            };
        case "snapshot_missing":
            return {
                title: "O acervo ainda não foi instalado",
                body: "Abra o programa conectado à internet para concluir o download do snapshot local.",
            };
        case "rate_limited":
            return {
                title: "Limite temporário atingido",
                body: "Aguarde um minuto antes de fazer outra consulta local.",
            };
        case "not_authorized":
            return {
                title: "Consulta indisponível nesta origem",
                body: "A consulta do acervo local só pode ser feita pelo programa instalado em modo local.",
            };
        case "invalid_query":
            return {
                title: "Não foi possível consultar este termo",
                body: "Use pelo menos 3 caracteres e tente novamente.",
            };
        default:
            return {
                title: "Consulta local indisponível",
                body: "Não foi possível acessar o acervo local nesta sessão.",
            };
    }
}

export default function LegalResearchPage() {
    const [query, setQuery] = useState("");
    const [response, setResponse] = useState<LegalSearchResponse | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const term = query.trim();
        setError(null);
        setResponse(null);
        if (term.length < 3) {
            setError("Digite pelo menos 3 caracteres para pesquisar.");
            return;
        }
        const search = bridge()?.search;
        if (!search) {
            setResponse({
                state: "unavailable",
                reason: "not_authorized",
                results: [],
            });
            return;
        }
        setLoading(true);
        try {
            setResponse(await search(term));
        } catch {
            setError("A consulta falhou nesta sessão. Tente novamente.");
        } finally {
            setLoading(false);
        }
    }

    const unavailable = response?.state === "unavailable" ? unavailableCopy(response.reason) : null;

    return (
        <div className="min-h-full overflow-y-auto bg-[#f7f8fc] px-4 py-5 text-slate-950 sm:px-6 lg:px-10 lg:py-8 dark:bg-[#0b1422] dark:text-white">
            <div className="mx-auto max-w-5xl">
                <header className="mb-7">
                    <div className="mb-3 flex items-center gap-2 text-violet-700 dark:text-violet-300">
                        <BookOpen className="h-5 w-5" aria-hidden="true" />
                        <span className="text-xs font-bold uppercase tracking-[0.18em]">Pesquisa jurídica</span>
                    </div>
                    <h1 className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Consulte o acervo local de legislação</h1>
                    <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">
                        Pesquise somente o snapshot instalado no programa. Cada resultado é um trecho de arquivo local e precisa ser conferido na fonte oficial antes de qualquer uso jurídico.
                    </p>
                </header>

                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 dark:border-slate-700 dark:bg-slate-900" aria-labelledby="search-heading">
                    <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
                        <div>
                            <h2 id="search-heading" className="text-lg font-semibold">Buscar no snapshot</h2>
                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">A consulta não envia o termo para um provedor externo.</p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-950/30 dark:text-emerald-200">
                            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                            Somente leitura
                        </span>
                    </div>
                    <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
                        <label htmlFor="legal-search" className="sr-only">Termo da pesquisa jurídica</label>
                        <div className="relative min-w-0 flex-1">
                            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                            <input
                                id="legal-search"
                                value={query}
                                onChange={(event) => setQuery(event.target.value)}
                                placeholder="Ex.: responsabilidade civil, contrato, Código Civil"
                                maxLength={200}
                                className="min-h-11 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:border-slate-600 dark:bg-slate-950"
                            />
                        </div>
                        <button type="submit" disabled={loading} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#5b35d5] px-5 text-sm font-semibold text-white transition hover:bg-[#4c27bd] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2">
                            <Search className="h-4 w-4" aria-hidden="true" />
                            {loading ? "Consultando…" : "Pesquisar"}
                        </button>
                    </form>
                    {error && (
                        <p role="alert" className="mt-3 flex items-center gap-2 text-sm text-red-700 dark:text-red-300">
                            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />{error}
                        </p>
                    )}
                </section>

                {unavailable && (
                    <section className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-400/30 dark:bg-amber-950/20" role="status">
                        <div className="flex gap-3">
                            <Database className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-300" aria-hidden="true" />
                            <div>
                                <h2 className="font-semibold text-amber-950 dark:text-amber-100">{unavailable.title}</h2>
                                <p className="mt-1 text-sm leading-6 text-amber-900/80 dark:text-amber-100/80">{unavailable.body}</p>
                            </div>
                        </div>
                    </section>
                )}

                {response?.state === "ready" && response.results.length === 0 && (
                    <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-7 text-center dark:border-slate-700 dark:bg-slate-900" role="status">
                        <Search className="mx-auto h-6 w-6 text-slate-400" aria-hidden="true" />
                        <h2 className="mt-3 font-semibold">Nenhum trecho encontrado</h2>
                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Tente outro termo ou uma expressão mais curta.</p>
                    </section>
                )}

                {response?.state === "ready" && response.results.length > 0 && (
                    <section className="mt-5" aria-labelledby="results-heading">
                        <div className="mb-3 flex items-center justify-between gap-3">
                            <h2 id="results-heading" className="text-lg font-semibold">Trechos encontrados</h2>
                            <span className="text-xs text-slate-500 dark:text-slate-400">{response.results.length} resultado(s)</span>
                        </div>
                        <div className="space-y-3">
                            {response.results.map((result) => (
                                <article key={result.path} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                                    <p className="font-mono text-xs text-violet-700 dark:text-violet-300">{result.path}</p>
                                    <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-700 dark:text-slate-200">{result.snippet}</p>
                                </article>
                            ))}
                        </div>
                        {response.truncated && <p className="mt-3 text-xs text-amber-700 dark:text-amber-300">A busca atingiu o limite de leitura; refine o termo para ver resultados mais específicos.</p>}
                    </section>
                )}

                <p className="mt-7 text-xs leading-5 text-slate-500 dark:text-slate-400">
                    Base local em implantação. O resultado não confirma vigência, validade, interpretação ou aplicabilidade de uma norma.
                </p>
            </div>
        </div>
    );
}
