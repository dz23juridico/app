"use client";

import { useState } from "react";
import {
    AlertTriangle,
    ArrowLeft,
    Check,
    CheckCircle2,
    ChevronRight,
    Clock3,
    FileCheck2,
    Gavel,
    Pause,
    Play,
    RotateCcw,
    ShieldAlert,
    Users,
} from "lucide-react";

type Screen = "tribunal" | "sessao" | "jurados" | "ata";
type SessionId = "tv01" | "tv04" | "tv05" | "tv16" | "tv17";

type Session = {
    id: SessionId;
    name: string;
    summary: string;
    phases: string[];
    participants: string[];
    requiredDocuments: string;
};

const sessions: Session[] = [
    {
        id: "tv05",
        name: "Tribunal do Júri",
        summary: "Preparação, conselho, instrução, debates e quesitos.",
        phases: ["Preparação do plenário", "Composição do conselho", "Instrução em plenário", "Debates", "Réplica e tréplica", "Quesitos", "Fechamento"],
        participants: ["Juiz presidente simulado", "Advogado do cliente", "Promotor simulado", "Conselho de jurados simulado"],
        requiredDocuments: "Pronúncia, rol de pessoas e quesitos em rascunho.",
    },
    {
        id: "tv01",
        name: "Juizado Especial Cível",
        summary: "Conciliação, instrução e fechamento de uma sessão cível.",
        phases: ["Abertura", "Conciliação", "Instrução", "Razões finais", "Fechamento"],
        participants: ["Conciliador simulado", "Advogado do cliente", "Parte simulada", "Testemunha simulada"],
        requiredDocuments: "Pedido, defesa e documentos que sustentam os fatos.",
    },
    {
        id: "tv04",
        name: "Audiência criminal",
        summary: "Prova oral, interrogatório e pontos para revisão da defesa.",
        phases: ["Abertura", "Testemunhas", "Prova pericial", "Interrogatório", "Encerramento"],
        participants: ["Juiz simulado", "Advogado do cliente", "Promotor simulado", "Testemunha simulada"],
        requiredDocuments: "Denúncia ou queixa, resposta à acusação e mapa de custódia.",
    },
    {
        id: "tv16",
        name: "Interrogatórios e questionamentos",
        summary: "Teste perguntas e registre pontos que pedem esclarecimento.",
        phases: ["Preparação", "Perguntas da defesa", "Perguntas da parte contrária", "Revisão"],
        participants: ["Advogado do cliente", "Parte simulada", "Perito simulado"],
        requiredDocuments: "Roteiro de perguntas e documentos relacionados ao ponto controvertido.",
    },
    {
        id: "tv17",
        name: "Análise e impugnação de laudo",
        summary: "Leia o laudo por etapas e registre perguntas para a perícia.",
        phases: ["Leitura do laudo", "Pontos técnicos", "Perguntas ao perito", "Conclusão da revisão"],
        participants: ["Advogado do cliente", "Perito simulado", "Assistente técnico simulado"],
        requiredDocuments: "Laudo pericial, quesitos e manifestação técnica disponível.",
    },
];

const jurorReadings = [
    { name: "Jurada 1 · leitura de clareza", text: "O vínculo entre a data do documento e a alegação precisa ser explicado." },
    { name: "Jurado 2 · leitura de clareza", text: "A diferença entre fato narrado e inferência não ficou evidente." },
    { name: "Jurada 3 · leitura de clareza", text: "A sequência dos acontecimentos ficou compreensível após a linha do tempo." },
];

const syntheticNotice = "Demonstração com dados inventados. A sessão é simulada: não é decisão, voto, previsão de resultado nem orientação para um caso real.";

function Badge({ children, tone = "slate" }: { children: React.ReactNode; tone?: "slate" | "violet" | "amber" | "green" }) {
    const colors = {
        slate: "border-slate-200 bg-slate-50 text-slate-700",
        violet: "border-violet-200 bg-violet-50 text-violet-800",
        amber: "border-amber-200 bg-amber-50 text-amber-800",
        green: "border-emerald-200 bg-emerald-50 text-emerald-800",
    } as const;
    return <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${colors[tone]}`}>{children}</span>;
}

function Notice({ children = syntheticNotice }: { children?: React.ReactNode }) {
    return (
        <div className="flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950" role="note">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
            <span>{children}</span>
        </div>
    );
}

export function TribunalVirtualDemoScreens() {
    const [screen, setScreen] = useState<Screen>("tribunal");
    const [selectedId, setSelectedId] = useState<SessionId>("tv05");
    const [started, setStarted] = useState(false);
    const [phaseIndex, setPhaseIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    const [reviewed, setReviewed] = useState(false);
    const [confirmed, setConfirmed] = useState(false);

    const selected = sessions.find((session) => session.id === selectedId) ?? sessions[0];
    const isLastPhase = phaseIndex === selected.phases.length - 1;
    const sessionFinished = started && phaseIndex === selected.phases.length - 1 && reviewed && confirmed;

    function openSession(id: SessionId) {
        setSelectedId(id);
        setPhaseIndex(0);
        setStarted(false);
        setPaused(false);
        setReviewed(false);
        setConfirmed(false);
        setScreen("sessao");
    }

    function goToTribunal() {
        setScreen("tribunal");
        setReviewed(false);
        setConfirmed(false);
    }

    return (
        <section aria-labelledby="tribunal-virtual-demo-title" className="mb-4 rounded-xl border border-violet-200 bg-violet-50/60 p-4 sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-violet-700">Demonstração simulada</p>
                    <h2 id="tribunal-virtual-demo-title" className="mt-1 text-xl font-semibold tracking-tight text-slate-950">DZ23 Tribunal Virtual</h2>
                    <p className="mt-1 max-w-3xl text-sm leading-6 text-slate-600">Ritos, papéis, fases e achados para preparar o advogado, com revisão humana antes da ata.</p>
                </div>
                <Badge tone="violet">Sem decisão automática</Badge>
            </div>

            <div className="mt-5 flex flex-wrap gap-1 border-b border-violet-200" role="tablist" aria-label="Telas do Tribunal Virtual">
                {([
                    ["tribunal", "Sessões"],
                    ["jurados", "Jurados simulados"],
                    ["sessao", "Sessão atual"],
                    ["ata", "Ata simulada"],
                ] as const).map(([id, label]) => (
                    <button key={id} type="button" role="tab" aria-selected={screen === id} className={`min-h-11 border-b-2 px-3 text-sm font-medium transition ${screen === id ? "border-violet-700 text-violet-800" : "border-transparent text-slate-600 hover:border-violet-300 hover:text-slate-900"}`} onClick={() => setScreen(id)}>
                        {label}
                    </button>
                ))}
            </div>

            {screen === "tribunal" && (
                <div role="tabpanel" aria-label="Sessões simuladas" className="mt-5 space-y-5">
                    <Notice />
                    <div className="grid gap-4 lg:grid-cols-4">
                        <article className="rounded-lg border border-violet-200 bg-white p-4 lg:col-span-2">
                            <div className="flex items-center gap-2 text-sm font-semibold text-slate-950"><Gavel className="h-4 w-4 text-violet-700" aria-hidden="true" />Tribunal do Júri completo</div>
                            <p className="mt-2 text-sm leading-6 text-slate-600">Sete fases para preparar debates, réplica, tréplica e quesitos. Jurados simulados fazem leituras de clareza, mas não votam.</p>
                            <button type="button" className="dz23-primary mt-4 inline-flex items-center gap-2" onClick={() => openSession("tv05")}>Abrir a sessão <ChevronRight className="h-4 w-4" aria-hidden="true" /></button>
                        </article>
                        <article className="rounded-lg border border-slate-200 bg-white p-4">
                            <div className="flex items-center gap-2 text-sm font-semibold text-slate-950"><Users className="h-4 w-4 text-violet-700" aria-hidden="true" />Jurados simulados</div>
                            <p className="mt-2 text-sm leading-6 text-slate-600">Leituras de pessoas leigas para encontrar trechos difíceis, sem voto ou tendência.</p>
                            <button type="button" className="dz23-secondary mt-4 inline-flex items-center gap-2" onClick={() => setScreen("jurados")}>Ver leituras <ChevronRight className="h-4 w-4" aria-hidden="true" /></button>
                        </article>
                        <article className="rounded-lg border border-slate-200 bg-white p-4">
                            <div className="flex items-center gap-2 text-sm font-semibold text-slate-950"><Clock3 className="h-4 w-4 text-violet-700" aria-hidden="true" />Sessão pausável</div>
                            <p className="mt-2 text-sm leading-6 text-slate-600">Pause, retome ou volte uma fase sem perder o caminho registrado.</p>
                            <Badge tone="green">Controle do advogado</Badge>
                        </article>
                    </div>
                    <div>
                        <div className="mb-3 flex items-end justify-between gap-3"><div><h3 className="text-base font-semibold text-slate-950">Todas as sessões</h3><p className="mt-1 text-sm text-slate-600">Escolha um rito sintético para explorar as telas.</p></div><Badge>{sessions.length} disponíveis nesta prévia</Badge></div>
                        <div className="grid gap-3 md:grid-cols-2">
                            {sessions.map((session) => <button key={session.id} type="button" className="rounded-lg border border-slate-200 bg-white p-4 text-left transition hover:border-violet-400 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600" onClick={() => openSession(session.id)}><div className="flex items-start justify-between gap-3"><span className="font-semibold text-slate-950">{session.name}</span><ChevronRight className="h-5 w-5 shrink-0 text-violet-700" aria-hidden="true" /></div><p className="mt-1 text-sm text-slate-600">{session.summary}</p><p className="mt-3 text-xs font-medium text-slate-500">{session.phases.length} fases · participantes simulados</p></button>)}
                        </div>
                    </div>
                </div>
            )}

            {screen === "jurados" && (
                <div role="tabpanel" aria-label="Jurados simulados" className="mt-5 space-y-4">
                    <button type="button" className="dz23-link-button" onClick={goToTribunal}><ArrowLeft className="h-4 w-4" aria-hidden="true" />Voltar às sessões</button>
                    <div><h3 className="text-lg font-semibold text-slate-950">Jurados simulados</h3><p className="mt-1 text-sm text-slate-600">A leitura serve para testar clareza do material. Não conta voto, não mostra tendência e não substitui a análise do advogado.</p></div>
                    <div className="space-y-3">{jurorReadings.map((reading) => <article key={reading.name} className="rounded-lg border border-slate-200 bg-white p-4"><div className="flex items-center gap-2 text-sm font-semibold text-slate-950"><Users className="h-4 w-4 text-violet-700" aria-hidden="true" />{reading.name}</div><p className="mt-2 text-sm leading-6 text-slate-700">{reading.text}</p><p className="mt-3 text-xs text-slate-500">Leitura simulada · sem voto e sem previsão de resultado</p></article>)}</div>
                    <Notice>Os jurados da demonstração não são pessoas reais e não emitem opinião sobre culpa, responsabilidade ou chance de êxito.</Notice>
                </div>
            )}

            {screen === "sessao" && (
                <div role="tabpanel" aria-label={`Sessão simulada: ${selected.name}`} className="mt-5 space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3"><button type="button" className="dz23-link-button" onClick={goToTribunal}><ArrowLeft className="h-4 w-4" aria-hidden="true" />Trocar o rito</button><Badge tone={sessionFinished ? "green" : "violet"}>{sessionFinished ? "Sessão concluída" : "Sessão simulada"}</Badge></div>
                    <div><h3 className="text-lg font-semibold text-slate-950">{selected.name}</h3><p className="mt-1 text-sm text-slate-600">Caso sintético de Helena Duarte · nenhum dado real foi utilizado.</p></div>
                    <Notice />
                    {phaseIndex === 0 && !started && <div className="grid gap-4 md:grid-cols-2"><article className="rounded-lg border border-slate-200 bg-white p-4"><h4 className="font-semibold text-slate-950">Antes de começar</h4><dl className="mt-3 space-y-3 text-sm"><div><dt className="font-medium text-slate-700">Documentos que o rito exige</dt><dd className="mt-1 text-slate-600">{selected.requiredDocuments}</dd></div><div><dt className="font-medium text-slate-700">Autos completos</dt><dd className="mt-1 text-slate-600">Conferência visual pendente do advogado.</dd></div><div><dt className="font-medium text-slate-700">Gasto estimado</dt><dd className="mt-1 text-slate-600">R$ 1,90 em valor de exemplo, com limite de R$ 5,00.</dd></div></dl><button type="button" className="dz23-primary mt-4" onClick={() => setStarted(true)}>Conferi, começar a sessão</button></article><Participants session={selected} /></div>}
                    {started && <Participants session={selected} />}
                    <div className="rounded-lg border border-slate-200 bg-white p-4"><h4 className="font-semibold text-slate-950">Fases da sessão</h4><ol className="mt-3 grid gap-2 sm:grid-cols-2">{selected.phases.map((phase, index) => <li key={phase} className={`flex items-center gap-3 rounded-md border px-3 py-2 text-sm ${index < phaseIndex || sessionFinished ? "border-emerald-200 bg-emerald-50 text-emerald-900" : index === phaseIndex ? "border-violet-300 bg-violet-50 text-violet-900" : "border-slate-200 text-slate-500"}`} aria-current={index === phaseIndex && !sessionFinished ? "step" : undefined}><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border text-xs font-bold">{index < phaseIndex || sessionFinished ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : index + 1}</span>{phase}</li>)}</ol></div>
                    {started && !sessionFinished && <div className="rounded-lg border border-violet-200 bg-white p-4"><div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-xs font-semibold uppercase tracking-[0.14em] text-violet-700">Fase {phaseIndex + 1} de {selected.phases.length}</p><h4 className="mt-1 text-base font-semibold text-slate-950">{selected.phases[phaseIndex]}</h4><p className="mt-1 text-sm text-slate-600">Fala simulada para preparar a revisão. O advogado pode pausar e registrar o caminho percorrido.</p></div>{paused && <Badge tone="amber">Pausada</Badge>}</div><div className="mt-4 rounded-md border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700"><strong>Debate simulado</strong><p className="mt-1">Alegação apresentada para conferência. A fonte e a pertinência devem ser verificadas nos autos antes de qualquer uso.</p></div><div className="mt-4 flex flex-wrap gap-2"><button type="button" className="dz23-secondary inline-flex items-center gap-2" onClick={() => setPaused((value) => !value)}>{paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}{paused ? "Retomar" : "Pausar"}</button>{phaseIndex > 0 && <button type="button" className="dz23-secondary inline-flex items-center gap-2" onClick={() => { setPhaseIndex((value) => value - 1); setReviewed(false); setConfirmed(false); }}><RotateCcw className="h-4 w-4" aria-hidden="true" />Voltar uma fase</button>}{!isLastPhase ? <button type="button" className="dz23-primary inline-flex items-center gap-2" disabled={paused} onClick={() => setPhaseIndex((value) => value + 1)}>Próxima fase <ChevronRight className="h-4 w-4" aria-hidden="true" /></button> : <button type="button" className="dz23-primary inline-flex items-center gap-2" disabled={paused} onClick={() => setReviewed(true)}>Terminar as falas <CheckCircle2 className="h-4 w-4" aria-hidden="true" /></button>}</div>{paused && <p className="mt-3 text-xs text-amber-800">A sessão está pausada. Retome para avançar.</p>}</div>}
                    {phaseIndex === selected.phases.length - 1 && reviewed && !confirmed && <ReviewPanel onReview={() => setReviewed(true)} onConfirm={() => { setConfirmed(true); setScreen("ata"); }} />}
                </div>
            )}

            {screen === "ata" && <MinutesScreen session={selected} available={sessionFinished} onBack={() => setScreen("sessao")} onReset={() => openSession(selected.id)} />}
            <p className="mt-5 flex items-center gap-2 border-t border-violet-200 pt-4 text-xs text-slate-600"><AlertTriangle className="h-4 w-4 text-amber-600" aria-hidden="true" />Demonstração com dados inventados · a conferência e a decisão continuam com o advogado.</p>
        </section>
    );
}

function Participants({ session }: { session: Session }) {
    return <article className="rounded-lg border border-slate-200 bg-white p-4"><h4 className="flex items-center gap-2 font-semibold text-slate-950"><Users className="h-4 w-4 text-violet-700" aria-hidden="true" />Quem participa</h4><ul className="mt-3 space-y-2 text-sm text-slate-700">{session.participants.map((participant) => <li key={participant} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />{participant}</li>)}</ul><p className="mt-4 text-xs text-slate-500">A conferência automática não é personagem da sessão.</p></article>;
}

function ReviewPanel({ onReview, onConfirm }: { onReview: () => void; onConfirm: () => void }) {
    return <div className="rounded-lg border border-amber-200 bg-amber-50 p-4"><div className="flex items-start gap-3"><FileCheck2 className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" /><div><h4 className="font-semibold text-amber-950">Conferência antes da ata</h4><p className="mt-1 text-sm leading-6 text-amber-900">A sessão terminou. Confira páginas, citações e contradições; depois confirme que você leu os achados. A ata só aparece após as duas ações.</p><div className="mt-4 flex flex-wrap gap-2"><button type="button" className="dz23-secondary" onClick={onReview}>Conferir automaticamente</button><button type="button" className="dz23-primary" onClick={onConfirm}>Confirmar e concluir</button></div></div></div></div>;
}

function MinutesScreen({ session, available, onBack, onReset }: { session: Session; available: boolean; onBack: () => void; onReset: () => void }) {
    return <div role="tabpanel" aria-label="Ata simulada" className="mt-5 space-y-4"><button type="button" className="dz23-link-button" onClick={onBack}><ArrowLeft className="h-4 w-4" aria-hidden="true" />Voltar à sessão</button>{available ? <><div><h3 className="text-lg font-semibold text-slate-950">Ata simulada · {session.name}</h3><p className="mt-1 text-sm text-slate-600">Somente os achados confirmados pelo advogado entram neste documento sintético.</p></div><Notice>Esta ata é um documento de treino, sem valor jurídico, com a marca de simulação. Não registra decisão, voto ou previsão de resultado.</Notice><article className="rounded-lg border border-slate-200 bg-white p-4"><div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-3"><div><p className="text-xs font-semibold uppercase tracking-[0.14em] text-violet-700">Ata · sessão encerrada</p><h4 className="mt-1 font-semibold text-slate-950">Achados para revisão humana</h4></div><Badge tone="green">Confirmada pelo advogado</Badge></div><dl className="mt-4 grid gap-4 sm:grid-cols-2"><div><dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Ponto a esclarecer</dt><dd className="mt-1 text-sm text-slate-700">A relação entre o documento e a alegação precisa ser conferida nos autos.</dd></div><div><dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Documento que falta</dt><dd className="mt-1 text-sm text-slate-700">Registro indicado no ensaio não foi apresentado nesta demonstração.</dd></div><div><dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Caminho percorrido</dt><dd className="mt-1 text-sm text-slate-700">{session.phases.join(" → ")}</dd></div><div><dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Uso permitido</dt><dd className="mt-1 text-sm text-slate-700">Preparação interna e revisão do advogado.</dd></div></dl></article><button type="button" className="dz23-secondary inline-flex items-center gap-2" onClick={onReset}><RotateCcw className="h-4 w-4" aria-hidden="true" />Recomeçar a sessão</button></> : <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center"><FileCheck2 className="mx-auto h-8 w-8 text-slate-400" aria-hidden="true" /><h3 className="mt-3 text-base font-semibold text-slate-950">A ata ainda não está disponível</h3><p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">Conclua todas as fases, faça a conferência automática e confirme a leitura como advogado. Nenhuma ata é gerada antes disso.</p><button type="button" className="dz23-primary mt-4" onClick={onBack}>Voltar à sessão</button></div>}</div>;
}

export default TribunalVirtualDemoScreens;
