"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
    Bot,
    CheckCircle2,
    ChevronRight,
    CircleHelp,
    FilePlus2,
    FileText,
    FolderOpen,
    Grid2X2,
    Gavel,
    ListChecks,
    Moon,
    Search,
    Settings2,
    ShieldCheck,
    Sun,
    X,
} from "lucide-react";
import Image from "next/image";
import { createProject, getChat, getDocumentStatuses, getProjectDirectoryLevel, getProjectMemory, getProjectPeople, listChats, listDocumentVersions, listProjectChats, listProjects, listTabularReviews, searchProjectDirectory, streamChat, uploadProjectDocuments } from "@/app/lib/mikeApi";
import { downloadDocumentFile } from "@/app/lib/downloadDocument";
import { readSseFrames } from "@/app/lib/sse";

type LocalCase = { id: string; name: string };
type ShellCitation = { filename?: string | null; page?: number | null; quote?: string | null };

function citationsFromChat(detail: Awaited<ReturnType<typeof getChat>>): ShellCitation[] {
    const lastAssistant = [...detail.messages].reverse().find((item) => item.role === "assistant" && item.content);
    return Array.isArray(lastAssistant?.citations)
        ? lastAssistant.citations.map((citation) => {
            const source = citation as unknown as { filename?: string | null; page?: number | null; quote?: string | null };
            return { filename: source.filename, page: source.page, quote: source.quote };
        })
        : [];
}

type Screen = "inicio" | "conversa" | "casos" | "novo" | "biblioteca" | "tabela" | "estudio" | "roteiros" | "aprovacoes" | "pronta" | "escritorio" | "ia" | "config" | "caso" | "tribunal" | "areas" | "contratos" | "revisao";
type CatalogScreenId = "conversa" | "biblioteca" | "tabela" | "estudio" | "roteiros" | "aprovacoes" | "pronta" | "escritorio" | "tribunal" | "areas" | "contratos" | "revisao";
type CaseStage = "documentos" | "sofia" | "inventario" | "provas" | "angulos" | "quadro" | "debate" | "pedidos" | "peca" | "tabela" | "tribunal" | "memoria" | "aprovacoes" | "pronta";

const primaryNavigation: Array<{ id: Screen; label: string; icon: typeof Bot }> = [
    { id: "inicio", label: "Sofia", icon: Bot },
    { id: "casos", label: "Casos", icon: FolderOpen },
];

const legalNavigation: Array<{ id: Screen; label: string; icon: typeof Bot }> = [
    { id: "tribunal", label: "Tribunal Virtual", icon: Gavel },
    { id: "areas", label: "Áreas do Direito", icon: Grid2X2 },
    { id: "contratos", label: "Contratos e pareceres", icon: FileText },
    { id: "revisao", label: "Revisão em tabela", icon: ListChecks },
    { id: "estudio", label: "Estúdio", icon: FileText },
    { id: "biblioteca", label: "Biblioteca", icon: FolderOpen },
    { id: "roteiros", label: "Roteiros", icon: ListChecks },
];

const officeNavigation: Array<{ id: Screen; label: string; icon: typeof Bot }> = [
    { id: "aprovacoes", label: "Aprovações", icon: ShieldCheck },
    { id: "escritorio", label: "Escritório", icon: Grid2X2 },
];

const programNavigation: Array<{ id: Screen; label: string; icon: typeof Bot }> = [
    { id: "config", label: "Configurações", icon: Settings2 },
];

const navigation = [
    ...primaryNavigation,
    { id: "novo" as Screen, label: "Novo caso", icon: FilePlus2 },
    { id: "conversa" as Screen, label: "Conversa", icon: Bot },
    ...legalNavigation,
    ...officeNavigation,
    { id: "pronta" as Screen, label: "Peça pronta", icon: CheckCircle2 },
    { id: "ia" as Screen, label: "Conectar minha IA", icon: Grid2X2 },
    ...programNavigation,
];

const help: Record<Screen, { title: string; body: string }> = {
    inicio: { title: "Sofia", body: "Use esta tela para orientar o próximo passo do trabalho. A Sofia organiza informações; a decisão continua com você." },
    conversa: { title: "Conversa", body: "Organize uma conversa de trabalho com a Sofia. Respostas jurídicas dependem de fontes e revisão humana." },
    casos: { title: "Casos", body: "Aqui ficam os casos criados neste computador. Nenhum caso é enviado ou inventado por esta tela." },
    novo: { title: "Novo caso", body: "Crie um caso e depois anexe os autos. O programa só salva quando você confirmar." },
    biblioteca: { title: "Biblioteca", body: "Consulte documentos e modelos autorizados. Conteúdo jurídico só aparece quando vier de uma fonte disponível." },
    tabela: { title: "Tabela", body: "Compare informações estruturadas com rastreabilidade. A tabela permanece vazia até receber dados autorizados." },
    estudio: { title: "Estúdio", body: "Prepare documentos e elementos visuais com revisão humana. A exportação só será liberada após validação." },
    roteiros: { title: "Roteiros", body: "Use roteiros para organizar tarefas repetíveis. Nenhuma ação sensível é executada automaticamente." },
    aprovacoes: { title: "Aprovações", body: "Reúna itens que exigem decisão humana. A aprovação não pode ser simulada pelo programa." },
    pronta: { title: "Peça pronta", body: "Visualize apenas documentos aprovados e auditados. Não existe peça pronta sem revisão do advogado." },
    escritorio: { title: "Escritório", body: "Administre prazos, agenda, publicações e clientes quando os módulos estiverem homologados." },
    ia: { title: "Conectar minha IA", body: "Escolha uma conexão oficial. O programa nunca pede a senha da sua conta nem mostra uma chave guardada." },
    config: { title: "Configurações", body: "Ajuste o programa, a segurança e as conexões do escritório. A tela não altera permissões sozinha." },
    caso: { title: "Caso", body: "Acompanhe documentos, evidências, debate, pedidos e aprovação. A peça só fica pronta depois das conferências exigidas." },
    tribunal: { title: "Tribunal Virtual", body: "Prepare uma simulação de rito com dados controlados. A simulação não é decisão, voto nem previsão de resultado." },
    areas: { title: "Áreas do Direito", body: "Consulte a cobertura prevista por área. A disponibilidade depende de fontes, contratos e homologação." },
    contratos: { title: "Contratos e pareceres", body: "Organize análises consultivas com premissas e posições contrárias. Nenhum parecer é gerado sem revisão." },
    revisao: { title: "Revisão em tabela", body: "Compare documentos autorizados com rastreabilidade. A tabela permanece vazia até receber dados do motor." },
};

export function DZ23ProgramShell() {
    const [screen, setScreen] = useState<Screen>("inicio");
    const [dark, setDark] = useState(false);
    const [helpOpen, setHelpOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [searchResults, setSearchResults] = useState<LocalCase[]>([]);
    const [searchBusy, setSearchBusy] = useState(false);
    const [searchError, setSearchError] = useState<string | null>(null);
    const [message, setMessage] = useState("");
    const [caseCreated, setCaseCreated] = useState(false);
    const [caseId, setCaseId] = useState<string | null>(null);
    const [caseStage, setCaseStage] = useState<CaseStage>("documentos");
    const [cases, setCases] = useState<LocalCase[]>([]);
    const [casesLoading, setCasesLoading] = useState(true);
    const [casesError, setCasesError] = useState<string | null>(null);
    const [essentialOnly, setEssentialOnly] = useState(false);
    const [assistantResponse, setAssistantResponse] = useState("");
    const [assistantLoading, setAssistantLoading] = useState(false);
    const [assistantError, setAssistantError] = useState<string | null>(null);
    const [assistantChatId, setAssistantChatId] = useState<string | null>(null);
    const [assistantCitations, setAssistantCitations] = useState<ShellCitation[]>([]);
    const assistantAbortRef = useRef<AbortController | null>(null);

    useEffect(() => {
        let active = true;
        listProjects()
            .then((projects) => {
                if (!active) return;
                setCases(projects.map((project) => ({ id: project.id, name: project.name })));
                setCaseCreated(projects.length > 0);
            })
            .catch(() => {
                if (active) setCasesError("Não foi possível carregar os casos deste computador.");
            })
            .finally(() => {
                if (active) setCasesLoading(false);
            });
        return () => { active = false; };
    }, []);

    useEffect(() => {
        let active = true;
        listChats({ limit: 1 })
            .then(async (chats) => {
                const latest = chats[0];
                if (!latest || !active) return;
                setAssistantChatId(latest.id);
                const detail = await getChat(latest.id);
                if (!active) return;
                const lastAssistantMessage = [...detail.messages].reverse().find((item) => item.role === "assistant" && item.content);
                if (lastAssistantMessage) setAssistantResponse(lastAssistantMessage.content);
                setAssistantCitations(citationsFromChat(detail));
            })
            .catch(() => {
                if (active) setAssistantError("Não foi possível restaurar a conversa da Sofia neste computador.");
            });
        return () => { active = false; };
    }, []);

    const filteredNavigation = useMemo(
        () => navigation.filter((item) => item.label.toLowerCase().includes(query.toLowerCase())),
        [query],
    );

    const go = (next: Screen) => {
        setScreen(next);
        setSearchOpen(false);
        setMessage("");
    };

    const searchCases = async () => {
        const trimmed = query.trim();
        if (!trimmed || searchBusy) return;
        setSearchBusy(true);
        setSearchError(null);
        try {
            const projects = await searchProjectDirectory({ search: trimmed, limit: 20 });
            setSearchResults(projects.map((project) => ({ id: project.id, name: project.name })));
        } catch {
            setSearchResults([]);
            setSearchError("Não foi possível buscar nos casos autorizados.");
        } finally {
            setSearchBusy(false);
        }
    };

    const openCase = (id: string) => {
        setCaseId(id);
        setCaseCreated(true);
        setCaseStage("documentos");
        go("caso");
    };

    const createCase = async (name: string, area: string) => {
        const project = await createProject(name, undefined, area);
        setCaseId(project.id);
        setCaseCreated(true);
        setCases((current) => [...current.filter((item) => item.id !== project.id), { id: project.id, name: project.name }]);
        setCaseStage("documentos");
        go("caso");
    };

    const sendToSofia = async () => {
        const trimmed = message.trim();
        if (!trimmed || assistantLoading) {
            if (!trimmed) setAssistantError("Escreva uma mensagem antes de enviar.");
            return;
        }
        assistantAbortRef.current?.abort();
        const controller = new AbortController();
        assistantAbortRef.current = controller;
        setAssistantLoading(true);
        setAssistantError(null);
        setAssistantResponse("");
        setAssistantCitations([]);
        let streamedChatId = assistantChatId;
        try {
            const response = await streamChat({
                messages: [{ role: "user", content: trimmed }],
                chat_id: assistantChatId ?? undefined,
                signal: controller.signal,
            });
            if (!response.ok) throw new Error("Não foi possível iniciar a conversa com a Sofia.");
            for await (const frame of readSseFrames(response, { signal: controller.signal })) {
                const data = frame as { type?: string; chatId?: string; text?: string; message?: string; safe_to_display?: boolean };
                if (data.type === "chat_id" && typeof data.chatId === "string") {
                    streamedChatId = data.chatId;
                    setAssistantChatId(data.chatId);
                } else if (data.type === "content_delta" && typeof data.text === "string") {
                    setAssistantResponse((current) => current + data.text);
                } else if (data.type === "error") {
                    setAssistantError(data.safe_to_display && data.message ? data.message : "A Sofia não conseguiu concluir esta resposta.");
                }
            }
            if (streamedChatId) setAssistantCitations(citationsFromChat(await getChat(streamedChatId)));
        } catch (error) {
            if (!controller.signal.aborted) {
                setAssistantError(error instanceof Error ? error.message : "A Sofia não conseguiu responder.");
            }
        } finally {
            if (assistantAbortRef.current === controller) assistantAbortRef.current = null;
            setAssistantLoading(false);
        }
    };

    return (
        <div className={dark ? "dz23-shell dz23-shell-dark" : "dz23-shell"}>
            <aside className="dz23-sidebar" aria-label="Menu principal">
                <div className="dz23-brand">
                    <Image src="/dz23-logo.png" alt="DZ23 Jurídico.IA" width={180} height={48} priority />
                </div>
                <p className="dz23-nav-label">TRABALHO</p>
                <nav className="dz23-nav">
                    {primaryNavigation.map(({ id, label, icon: Icon }) => (
                        <button key={id} type="button" className={screen === id ? "active" : ""} onClick={() => go(id)}>
                            <Icon aria-hidden="true" size={17} /> <span>{label}</span>
                        </button>
                    ))}
                    <button type="button" onClick={() => setSearchOpen(true)}>
                        <Search aria-hidden="true" size={17} /> <span>Buscar em tudo</span>
                    </button>
                </nav>
                {!essentialOnly && <>
                    <p className="dz23-nav-label">TRABALHO JURÍDICO</p>
                    <nav className="dz23-nav">
                        {legalNavigation.map(({ id, label, icon: Icon }) => (
                            <button key={id} type="button" className={screen === id ? "active" : ""} onClick={() => go(id)}>
                                <Icon aria-hidden="true" size={17} /> <span>{label}</span>
                            </button>
                        ))}
                    </nav>
                    <p className="dz23-nav-label">ESCRITÓRIO</p>
                    <nav className="dz23-nav">
                        {officeNavigation.map(({ id, label, icon: Icon }) => (
                            <button key={id} type="button" className={screen === id ? "active" : ""} onClick={() => go(id)}>
                                <Icon aria-hidden="true" size={17} /> <span>{label}</span>
                            </button>
                        ))}
                    </nav>
                    {cases.length > 0 && <>
                        <p className="dz23-nav-label">CASOS RECENTES</p>
                        <nav className="dz23-nav">
                            {cases.slice(0, 5).map((item) => (
                                <button key={item.id} type="button" onClick={() => openCase(item.id)}>
                                    <FolderOpen aria-hidden="true" size={17} /> <span>{item.name}</span>
                                </button>
                            ))}
                        </nav>
                    </>}
                </>}
                <p className="dz23-nav-label">PROGRAMA</p>
                <nav className="dz23-nav">
                    {programNavigation.map(({ id, label, icon: Icon }) => (
                        <button key={id} type="button" className={screen === id ? "active" : ""} onClick={() => go(id)}>
                            <Icon aria-hidden="true" size={17} /> <span>{label}</span>
                        </button>
                    ))}
                    <button type="button" onClick={() => setEssentialOnly((value) => !value)} aria-pressed={essentialOnly}>
                        <Settings2 aria-hidden="true" size={17} /> <span>{essentialOnly ? "Mostrar tudo" : "Mostrar só o essencial"}</span>
                    </button>
                </nav>
                <div className="dz23-sidebar-footer">
                    <span className="dz23-status-dot" aria-hidden="true" /> Só neste computador
                    <small>Servidor do escritório é opcional</small>
                </div>
            </aside>

            <main className="dz23-main">
                <header className="dz23-header">
                    <div>
                        <h1>{help[screen].title}</h1>
                    </div>
                    <div className="dz23-header-actions">
                        <button type="button" className="dz23-header-text-button" onClick={() => setHelpOpen(true)}><CircleHelp size={17} aria-hidden="true" /> Como usar esta tela</button>
                        <button type="button" className="dz23-header-text-button" onClick={() => setSearchOpen(true)} aria-label="Buscar" title="Buscar (Ctrl K)"><Search size={17} aria-hidden="true" /> Buscar</button>
                        <button type="button" className="dz23-icon-button" onClick={() => setDark((value) => !value)} aria-label={dark ? "Usar tema claro" : "Usar tema escuro"} title="Trocar tema">{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
                    </div>
                </header>

                <section className="dz23-content" aria-live="polite">
                    {screen === "inicio" && <HomeScreen onNavigate={go} message={message} setMessage={setMessage} caseCreated={caseCreated} onSendMessage={() => void sendToSofia()} assistantResponse={assistantResponse} assistantCitations={assistantCitations} assistantLoading={assistantLoading} assistantError={assistantError} />}
                    {screen === "conversa" && <SofiaConversationScreen message={message} setMessage={setMessage} onSendMessage={() => void sendToSofia()} assistantResponse={assistantResponse} assistantCitations={assistantCitations} assistantLoading={assistantLoading} assistantError={assistantError} />}
                    {screen === "casos" && <CasesScreen onNavigate={go} cases={cases} loading={casesLoading} error={casesError} onOpen={openCase} />}
                    {screen === "novo" && <NewCaseScreen onNavigate={go} onCreate={createCase} />}
                    {(["biblioteca", "tabela", "estudio", "roteiros", "aprovacoes", "pronta", "escritorio", "tribunal", "areas", "contratos", "revisao"] as CatalogScreenId[]).includes(screen as CatalogScreenId) && <CatalogScreen screen={screen as CatalogScreenId} />}
                    {screen === "caso" && <CaseFlow key={caseId ?? "nenhum-caso"} stage={caseStage} onStageChange={setCaseStage} hasCase={caseCreated} caseId={caseId} />}
                    {screen === "ia" && <ConnectAiScreen />}
                    {screen === "config" && <ConfigScreen onNavigate={go} />}
                </section>
                <footer className="dz23-footer">DZ23 Jurídico.IA · Este programa está em implantação · A decisão é do advogado</footer>
            </main>

            {helpOpen && <Modal title={help[screen].title} onClose={() => setHelpOpen(false)}><p>{help[screen].body}</p><p className="dz23-muted">Se algo não estiver disponível, o programa informa “Em planejamento”.</p></Modal>}
            {searchOpen && <Modal title="Buscar" onClose={() => setSearchOpen(false)}><label className="dz23-field"><span>O que você procura?</span><input autoFocus value={query} onChange={(event) => { setQuery(event.target.value); setSearchResults([]); setSearchError(null); }} onKeyDown={(event) => { if (event.key === "Enter") { event.preventDefault(); void searchCases(); } }} placeholder="Digite uma tela, ação ou caso" /></label><div className="dz23-search-results"><p className="dz23-search-section-label">Telas e ações</p>{filteredNavigation.map((item) => <button type="button" key={item.id} onClick={() => go(item.id)}>{item.label}<ChevronRight size={16} /></button>)}{filteredNavigation.length === 0 && <p className="dz23-muted">Nenhuma tela encontrada.</p>}<div className="dz23-search-case-action"><button type="button" className="dz23-secondary" onClick={() => void searchCases()} disabled={!query.trim() || searchBusy}>{searchBusy ? "Buscando…" : "Buscar nos casos autorizados"}</button></div>{searchError && <p className="dz23-error" role="alert">{searchError}</p>}{searchResults.length > 0 && <><p className="dz23-search-section-label">Casos encontrados</p>{searchResults.map((item) => <button type="button" key={item.id} onClick={() => { openCase(item.id); setSearchOpen(false); }}>{item.name}<FolderOpen size={16} /></button>)}</>}</div></Modal>}
        </div>
    );
}

function HomeScreen({ onNavigate, message, setMessage, caseCreated, onSendMessage, assistantResponse, assistantCitations, assistantLoading, assistantError }: { onNavigate: (screen: Screen) => void; message: string; setMessage: (value: string) => void; caseCreated: boolean; onSendMessage: () => void; assistantResponse: string; assistantCitations: ShellCitation[]; assistantLoading: boolean; assistantError: string | null }) {
    const startRows = [
        ["Conectar a sua IA", "ChatGPT, Claude ou chave de API", "Conectar", () => onNavigate("ia")],
        ["Abrir um caso e anexar os autos", "De uma página até 20 mil", "Anexar", () => onNavigate("novo")],
        ["Ver a análise", "Provas, riscos e o que falta", "Ver exemplo", () => onNavigate("casos")],
        ["Escrever e aprovar a peça", "A IA escreve. Quem aprova é você", "Ver exemplo", () => onNavigate("aprovacoes")],
    ] as const;
    return <div className="dz23-home-grid">
        <section className="dz23-home-intro" aria-labelledby="dz23-home-title">
            <div className="dz23-home-greeting"><Image src="/dz23-logo.png" alt="" width={48} height={48} priority /><h2 id="dz23-home-title">Olá. Vamos começar.</h2></div>
            <div className="dz23-home-compose">
                <label className="dz23-field"><span className="sr-only">Mensagem para a Sofia</span><textarea value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Pergunte sobre um caso, peça uma minuta ou anexe documentos" rows={3} /></label>
                <div className="dz23-compose-footer"><div className="dz23-actions"><button type="button" className="dz23-secondary" onClick={() => onNavigate("novo")}>＋ Anexar documentos</button><button type="button" className="dz23-secondary" onClick={() => { if (!message) setMessage("Modo automático selecionado — a conexão autorizada será escolhida pelo servidor."); }}>Automático</button></div><button type="button" className="dz23-primary dz23-send-button" aria-label="Enviar mensagem para a Sofia" onClick={onSendMessage} disabled={assistantLoading} aria-busy={assistantLoading}>{assistantLoading ? "…" : "→"}</button></div>
            </div>
            {assistantError && <p className="dz23-error" role="alert">{assistantError}</p>}
            {assistantResponse && <div className="dz23-panel dz23-sofia-response" aria-live="polite"><strong>Sofia IA</strong><p>{assistantResponse}</p><CitationNote citations={assistantCitations} /></div>}
            <p className="dz23-home-disclaimer">A IA pode errar. Confira as páginas citadas antes de usar.</p>
            <div className="dz23-quick-actions" aria-label="Ações rápidas">{[["Abrir caso novo", "novo"], ["Montar pedidos", "caso"], ["Escrever a peça", "estudio"], ["Conferir citações", "revisao"], ["Debater uma tese", "tribunal"], ["Comparar documentos", "biblioteca"]].map(([label, target]) => <button type="button" className="dz23-quick-chip" key={label} onClick={() => onNavigate(target as Screen)}>{label}</button>)}</div>
        </section>
        <section className="dz23-panel dz23-start-panel" aria-labelledby="dz23-start-title">
            <div className="dz23-start-heading"><div><p className="dz23-kicker">PRIMEIROS PASSOS</p><h2 id="dz23-start-title">Por onde começar</h2></div><span className="dz23-planning">Programa em implantação</span></div>
            {startRows.map(([title, description, action, onClick], index) => <div className="dz23-start-row" key={title}><div><strong>{index + 1}. {title}</strong><p>{description}</p></div><button type="button" className="dz23-secondary" onClick={onClick}>{action}</button></div>)}
            <p className="dz23-notice"><ShieldCheck size={18} aria-hidden="true" /><span>{caseCreated ? "Há casos criados neste computador." : "O DZ23 começa vazio neste computador e só mostra dados autorizados."} A decisão final continua com o advogado.</span></p>
        </section>
    </div>;
}

const catalogContent: Record<CatalogScreenId, { kicker: string; description: string; blocks: string[] }> = {
    conversa: { kicker: "SOFIA IA", description: "Organize a próxima tarefa com contexto separado por caso e revisão humana.", blocks: ["Contexto do caso", "Pergunta para a Sofia", "Fontes que precisam ser conferidas"] },
    biblioteca: { kicker: "TRABALHO", description: "Documentos e modelos autorizados ficam organizados para consulta.", blocks: ["Documentos do caso", "Modelos do escritório", "Busca com origem"] },
    tabela: { kicker: "TRABALHO", description: "Estruture comparações sem perder a origem de cada informação.", blocks: ["Colunas do caso", "Linhas para revisão", "Exportação auditada"] },
    estudio: { kicker: "PRODUÇÃO", description: "Prepare uma peça e seus elementos visuais com controle de versão.", blocks: ["Editor do documento", "Elementos visuais", "Versões e comentários"] },
    roteiros: { kicker: "PRODUÇÃO", description: "Roteiros ajudam a repetir tarefas sem executar ações sensíveis sozinhos.", blocks: ["Roteiros salvos", "Etapas do trabalho", "Revisão antes de executar"] },
    aprovacoes: { kicker: "GOVERNANÇA", description: "Toda decisão final continua nas mãos do advogado responsável.", blocks: ["Itens pendentes", "Citações para conferir", "Histórico da aprovação"] },
    pronta: { kicker: "ENTREGA", description: "Só aparecem documentos que passaram pela aprovação humana.", blocks: ["Peças aprovadas", "Exportação DOCX/PDF", "Trilha de auditoria"] },
    escritorio: { kicker: "ESCRITÓRIO", description: "Módulos de escritório serão habilitados por etapa, sem prometer dados inexistentes.", blocks: ["Prazos e agenda", "Clientes e publicações", "Financeiro básico"] },
    tribunal: { kicker: "ANÁLISE", description: "Prepare uma sessão simulada com papéis e limites claros, sem decisão ou previsão de resultado.", blocks: ["Escolha do rito", "Papéis e limites", "Sessão e ata simuladas"] },
    areas: { kicker: "COBERTURA", description: "Veja as áreas previstas para o programa e o que ainda depende de fontes e homologação.", blocks: ["Áreas habilitadas", "Requisitos por área", "Fontes a validar"] },
    contratos: { kicker: "CONSULTIVO", description: "Organize contratos e pareceres com premissas, versões e posições contrárias.", blocks: ["Contratos", "Pareceres", "Comparação de versões"] },
    revisao: { kicker: "REVISÃO", description: "Compare documentos autorizados em tabela, preservando a origem de cada informação.", blocks: ["Pergunta comum", "Documentos selecionados", "Resultados para conferir"] },
};

function SofiaConversationScreen({ message, setMessage, onSendMessage, assistantResponse, assistantCitations, assistantLoading, assistantError }: { message: string; setMessage: (value: string) => void; onSendMessage: () => void; assistantResponse: string; assistantCitations: ShellCitation[]; assistantLoading: boolean; assistantError: string | null }) {
    return <div className="dz23-stack"><div className="dz23-page-heading"><div><p className="dz23-kicker">SOFIA IA</p><h2>Conversa</h2><p>Continue a conversa persistida com o motor Mike. A resposta depende da conexão autorizada e deve ser revisada.</p></div><span className="dz23-planning">Revisão humana</span></div><div className="dz23-panel dz23-conversation-panel"><label className="dz23-field"><span>Mensagem para a Sofia</span><textarea value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Pergunte sobre um caso ou peça o próximo passo" rows={6} /></label><div className="dz23-actions"><button type="button" className="dz23-primary" onClick={onSendMessage} disabled={assistantLoading} aria-busy={assistantLoading}>{assistantLoading ? "Consultando…" : "Enviar para a Sofia"}</button></div>{assistantError && <p className="dz23-error" role="alert">{assistantError}</p>}{assistantResponse ? <div className="dz23-sofia-response" aria-live="polite"><strong>Resposta da Sofia</strong><p>{assistantResponse}</p><CitationNote citations={assistantCitations} /></div> : <p className="dz23-muted">A conversa será exibida aqui depois que o motor responder.</p>}</div></div>;
}

function CitationNote({ citations }: { citations: ShellCitation[] }) {
    return <div className="dz23-citation-note"><strong>Fontes da resposta</strong>{citations.length > 0 ? <ul>{citations.map((citation, index) => <li key={`${citation.filename ?? "fonte"}-${citation.page ?? index}`}>{citation.filename || "Fonte do caso"}{citation.page != null ? ` · fls. ${citation.page}` : ""}</li>)}</ul> : <span>Nenhuma página foi retornada pelo motor para esta resposta.</span>}</div>;
}

const officeSections = [
    ["prazos", "Prazos", ["Prazos confirmados", "Sugestões para revisar", "Calendário do caso"]],
    ["agenda", "Agenda", ["Compromissos", "Audiências", "Disponibilidade do escritório"]],
    ["publicacoes", "Publicações", ["Publicações recebidas", "Itens para conferir", "Origem da publicação"]],
    ["clientes", "Clientes", ["Pessoas atendidas", "Portal do cliente", "Permissões de acesso"]],
    ["consulta", "Consulta", ["Pesquisa processual", "Fontes oficiais", "Resultado para revisar"]],
    ["precedentes", "Precedentes", ["Precedentes salvos", "Citações", "Validação da fonte"]],
    ["calculos", "Cálculos", ["Cálculo solicitado", "Parâmetros", "Memória do cálculo"]],
    ["recursos", "Recursos", ["Recursos em acompanhamento", "Prazos relacionados", "Documentos do recurso"]],
    ["audiencia", "Audiência", ["Audiências agendadas", "Transcrição autorizada", "Atas para revisão"]],
    ["financeiro", "Financeiro", ["Lançamentos", "Honorários", "Relatórios"]],
    ["gestao", "Gestão", ["Indicadores", "Papéis do escritório", "Configuração do espaço"]],
] as const;

function CatalogScreen({ screen }: { screen: CatalogScreenId }) {
    const content = catalogContent[screen];
    const [officeSection, setOfficeSection] = useState<(typeof officeSections)[number][0]>("prazos");
    const selectedOffice = officeSections.find(([id]) => id === officeSection) ?? officeSections[0];
    const blocks = screen === "escritorio" ? selectedOffice[2] : content.blocks;
    const title = screen === "escritorio" ? selectedOffice[1] : help[screen].title;
    return <div className="dz23-stack"><div className="dz23-page-heading"><div><p className="dz23-kicker">{content.kicker}</p><h2>{title}</h2><p>{content.description}</p></div><span className="dz23-planning">Em planejamento</span></div>{screen === "escritorio" && <div className="dz23-case-tabs" role="tablist" aria-label="Módulos do escritório">{officeSections.map(([id, label]) => <button key={id} type="button" role="tab" aria-selected={officeSection === id} className={officeSection === id ? "active" : ""} onClick={() => setOfficeSection(id)}>{label}</button>)}</div>}<div className="dz23-panel dz23-stage-grid">{blocks.map((block) => <div className="dz23-stage-block" key={block}><strong>{block}</strong><span>Será habilitado após contrato, permissões e homologação.</span></div>)}<p className="dz23-notice">Esta tela não apresenta dados fictícios nem declara uma função operacional que ainda não foi validada.</p></div></div>;
}

function CasesScreen({ onNavigate, cases, loading, error, onOpen }: { onNavigate: (screen: Screen) => void; cases: LocalCase[]; loading: boolean; error: string | null; onOpen: (id: string) => void }) {
    return <div className="dz23-stack"><div className="dz23-page-heading"><div><p className="dz23-kicker">TRABALHO</p><h2>Casos</h2><p>{loading ? "Carregando seus casos…" : cases.length ? `${cases.length} caso(s) disponível(is) neste computador.` : "Neste computador, ainda não há casos disponíveis."}</p></div><button type="button" className="dz23-primary" onClick={() => onNavigate("novo")}>Novo caso</button></div>{error && <p className="dz23-error" role="alert">{error}</p>}{loading ? <div className="dz23-empty-state"><p>Carregando casos…</p></div> : cases.length > 0 ? <div className="dz23-stack">{cases.map((item) => <div className="dz23-case-row" key={item.id}><div><span className="dz23-kicker">CASO</span><h3>{item.name}</h3><p>Os autos e documentos permanecem sob as permissões do servidor.</p></div><button type="button" className="dz23-secondary" onClick={() => onOpen(item.id)}>Abrir caso</button></div>)}</div> : <div className="dz23-empty-state"><FolderOpen size={28} /><h3>Nenhum caso criado</h3><p>Crie o primeiro caso para começar a organizar autos e evidências.</p><button type="button" className="dz23-secondary" onClick={() => onNavigate("novo")}>Criar caso</button></div>}</div>;
}

function NewCaseScreen({ onNavigate, onCreate }: { onNavigate: (screen: Screen) => void; onCreate: (name: string, area: string) => Promise<void> }) {
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);
    async function submit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setBusy(true);
        setError(null);
        const data = new FormData(event.currentTarget);
        const client = String(data.get("client") ?? "").trim();
        const opposing = String(data.get("opposing") ?? "").trim();
        const area = String(data.get("area") ?? "").trim();
        if (!client || !opposing || !area) { setError("Preencha cliente, parte contrária e área do Direito."); setBusy(false); return; }
        try { await onCreate(`${client} contra ${opposing}`, area); } catch { setError("Não foi possível criar o caso. Verifique a conexão local e tente novamente."); setBusy(false); }
    }
    return <div className="dz23-stack"><div className="dz23-page-heading"><div><p className="dz23-kicker">TRABALHO</p><h2>Novo caso</h2><p>Preencha o básico. Você poderá anexar os documentos na próxima etapa.</p></div></div><form className="dz23-panel dz23-form-grid" onSubmit={submit}><label className="dz23-field"><span>Cliente</span><input name="client" required placeholder="Nome da cliente ou do cliente" /></label><label className="dz23-field"><span>Parte contrária</span><input name="opposing" required placeholder="Nome da parte contrária" /></label><label className="dz23-field"><span>Área do Direito</span><select name="area" required defaultValue=""><option value="" disabled>Escolha uma área</option><option>Consumidor</option><option>Trabalhista</option><option>Cível</option><option>Criminal</option><option>Outra área</option></select></label><label className="dz23-field dz23-field-wide"><span>O que aconteceu</span><textarea name="description" rows={5} placeholder="Descreva os fatos com suas palavras" /></label>{error && <p className="dz23-error dz23-field-wide" role="alert">{error}</p>}<div className="dz23-actions dz23-field-wide"><button type="submit" className="dz23-primary" disabled={busy}>{busy ? "Criando…" : "Criar caso"}</button><button type="button" className="dz23-secondary" onClick={() => onNavigate("inicio")} disabled={busy}>Cancelar</button></div></form></div>; }

const caseStages: Array<{ id: CaseStage; label: string; icon: typeof FileText }> = [
    { id: "documentos", label: "Documentos", icon: FileText },
    { id: "sofia", label: "Sofia do caso", icon: Bot },
    { id: "inventario", label: "Inventário", icon: ListChecks },
    { id: "provas", label: "Provas", icon: CheckCircle2 },
    { id: "angulos", label: "Ângulos", icon: Grid2X2 },
    { id: "quadro", label: "Quadro", icon: ListChecks },
    { id: "debate", label: "Debate", icon: Bot },
    { id: "pedidos", label: "Pedidos", icon: Gavel },
    { id: "peca", label: "Peça", icon: FileText },
    { id: "tabela", label: "Tabela", icon: ListChecks },
    { id: "tribunal", label: "Tribunal", icon: Gavel },
    { id: "memoria", label: "Memória", icon: FolderOpen },
    { id: "aprovacoes", label: "Aprovações", icon: ShieldCheck },
    { id: "pronta", label: "Peça pronta", icon: CheckCircle2 },
];

function isInventoryStage(stage: CaseStage): boolean {
    return stage === "inventario";
}

function CaseFlow({ stage: activeStage, onStageChange, hasCase, caseId }: { stage: CaseStage; onStageChange: (stage: CaseStage) => void; hasCase: boolean; caseId: string | null }) {
    const [notice, setNotice] = useState("");
    const [uploading, setUploading] = useState(false);
    const [documents, setDocuments] = useState<Array<{ id: string; filename: string; status: string; fileType: string | null; pageCount: number | null; textlessPages: number | null }>>([]);
    const [documentsHasMore, setDocumentsHasMore] = useState(false);
    const [selectedDocumentId, setSelectedDocumentId] = useState<string | null>(null);
    const [documentVersions, setDocumentVersions] = useState<Array<{ id: string; version_number: number | null; source: string; created_at: string; filename: string | null }>>([]);
    const [versionsLoading, setVersionsLoading] = useState(false);
    const [versionsError, setVersionsError] = useState<string | null>(null);
    const [downloadState, setDownloadState] = useState<{ documentId: string | null; error: string | null }>({ documentId: null, error: null });
    const [tabularState, setTabularState] = useState<{ caseId: string; reviews: Array<{ id: string; title: string | null; is_running?: boolean; is_complete?: boolean; updated_at: string }>; error: string | null }>({ caseId: "", reviews: [], error: null });
    const [tabularRetry, setTabularRetry] = useState(0);
    const [documentsLoading, setDocumentsLoading] = useState(Boolean(caseId));
    const [documentsError, setDocumentsError] = useState<string | null>(null);
    const [peopleState, setPeopleState] = useState<{ caseId: string; data: Awaited<ReturnType<typeof getProjectPeople>> | null; error: string | null }>({ caseId: "", data: null, error: null });
    const [memoryState, setMemoryState] = useState<{ caseId: string; data: Awaited<ReturnType<typeof getProjectMemory>> | null; error: string | null }>({ caseId: "", data: null, error: null });
    const [peopleRetry, setPeopleRetry] = useState(0);
    const [memoryRetry, setMemoryRetry] = useState(0);
    const stage = activeStage;
    const currentIndex = caseStages.findIndex((item) => item.id === stage);
    const selectStage = (next: CaseStage) => { setNotice(""); onStageChange(next); };
    async function refreshDocuments(offset = 0, append = false) {
        if (!caseId) return;
        setDocumentsLoading(true);
        setDocumentsError(null);
        try {
            const directory = await getProjectDirectoryLevel(caseId, offset > 0 ? { limit: 100, offset } : { limit: 100 });
            const nextDocuments = directory.documents.map((document) => ({ id: document.id, filename: document.filename, status: document.status, fileType: document.file_type, pageCount: document.page_count, textlessPages: document.textless_page_count ?? null }));
            setDocuments((current) => append ? [...current, ...nextDocuments] : nextDocuments);
            setDocumentsHasMore(directory.documentsHasMore);
        } catch {
            setDocumentsError("Não foi possível carregar os documentos deste caso.");
        } finally {
            setDocumentsLoading(false);
        }
    }
    async function refreshDocumentStatuses() {
        if (documents.length === 0 || documentsLoading) return;
        setDocumentsLoading(true);
        setDocumentsError(null);
        try {
            const statuses = await getDocumentStatuses(documents.map((document) => document.id));
            const byId = new Map(statuses.map((document) => [document.id, document]));
            setDocuments((current) => current.map((document) => {
                const latest = byId.get(document.id);
                return latest ? { ...document, status: latest.status, fileType: latest.file_type, pageCount: latest.page_count, textlessPages: latest.textless_page_count ?? null } : document;
            }));
        } catch {
            setDocumentsError("Não foi possível atualizar os estados dos documentos deste caso.");
        } finally {
            setDocumentsLoading(false);
        }
    }
    useEffect(() => {
        if (!caseId) return;
        let active = true;
        getProjectDirectoryLevel(caseId, { limit: 100 })
            .then((directory) => {
                if (active) {
                    setDocuments(directory.documents.map((document) => ({ id: document.id, filename: document.filename, status: document.status, fileType: document.file_type, pageCount: document.page_count, textlessPages: document.textless_page_count ?? null })));
                    setDocumentsHasMore(directory.documentsHasMore);
                }
            })
            .catch(() => {
                if (active) setDocumentsError("Não foi possível carregar os documentos deste caso.");
            })
            .finally(() => {
                if (active) setDocumentsLoading(false);
            });
        return () => { active = false; };
    }, [caseId]);
    useEffect(() => {
        if (!caseId) return;
        let active = true;
        getProjectMemory(caseId)
            .then((memory) => { if (active) setMemoryState({ caseId, data: memory, error: null }); })
            .catch(() => { if (active) setMemoryState({ caseId, data: null, error: "Não foi possível carregar a memória autorizada deste caso." }); });
        return () => { active = false; };
    }, [caseId, memoryRetry]);
    useEffect(() => {
        if (!caseId) return;
        let active = true;
        listTabularReviews(caseId, { limit: 20, includeStatus: true })
            .then((reviews) => { if (active) setTabularState({ caseId, reviews: reviews.map((review) => ({ id: review.id, title: review.title, is_running: review.is_running, is_complete: review.is_complete, updated_at: review.updated_at })), error: null }); })
            .catch(() => { if (active) setTabularState({ caseId, reviews: [], error: "Não foi possível carregar as revisões deste caso." }); });
        return () => { active = false; };
    }, [caseId, tabularRetry]);
    useEffect(() => {
        if (!caseId) return;
        let active = true;
        getProjectPeople(caseId)
            .then((result) => { if (active) setPeopleState({ caseId, data: result, error: null }); })
            .catch(() => { if (active) setPeopleState({ caseId, data: null, error: "Não foi possível verificar as pessoas autorizadas deste caso." }); });
        return () => { active = false; };
    }, [caseId, peopleRetry]);
    async function attachFiles(event: React.ChangeEvent<HTMLInputElement>) {
        const files = Array.from(event.target.files ?? []);
        event.currentTarget.value = "";
        if (!caseId || files.length === 0) return;
        setUploading(true);
        setNotice("");
        try {
            const outcomes = await uploadProjectDocuments(caseId, files.map((file) => ({ file })));
            const failed = outcomes.filter((outcome) => outcome.status !== "completed");
            setNotice(failed.length === 0 ? `${outcomes.length} arquivo(s) enviado(s) para a fila de leitura.` : `${failed.length} arquivo(s) não puderam ser enviados; revise a fila.`);
            await refreshDocuments();
        } catch {
            setNotice("Não foi possível enviar os arquivos. Nenhum documento foi considerado confirmado.");
        } finally { setUploading(false); }
    }
    async function toggleDocumentVersions(documentId: string) {
        if (selectedDocumentId === documentId) {
            setSelectedDocumentId(null);
            setDocumentVersions([]);
            setVersionsError(null);
            return;
        }
        setSelectedDocumentId(documentId);
        setDocumentVersions([]);
        setVersionsError(null);
        setVersionsLoading(true);
        try {
            const result = await listDocumentVersions(documentId);
            setDocumentVersions(result.versions.map((version) => ({ id: version.id, version_number: version.version_number, source: version.source, created_at: version.created_at, filename: version.filename })));
        } catch {
            setVersionsError("Não foi possível carregar as versões deste documento.");
        } finally {
            setVersionsLoading(false);
        }
    }
    async function retryDocumentVersions(documentId: string) {
        setVersionsError(null);
        setVersionsLoading(true);
        try {
            const result = await listDocumentVersions(documentId);
            setDocumentVersions(result.versions.map((version) => ({ id: version.id, version_number: version.version_number, source: version.source, created_at: version.created_at, filename: version.filename })));
        } catch {
            setVersionsError("Não foi possível carregar as versões deste documento.");
        } finally {
            setVersionsLoading(false);
        }
    }
    async function downloadDocument(documentId: string, filename: string) {
        if (downloadState.documentId) return;
        setDownloadState({ documentId, error: null });
        try {
            await downloadDocumentFile(documentId, undefined, filename);
        } catch {
            setDownloadState({ documentId: null, error: "Não foi possível baixar este documento autorizado." });
            return;
        }
        setDownloadState({ documentId: null, error: null });
    }
    if (!hasCase || !caseId) return <div className="dz23-empty-state"><FolderOpen size={28} /><h3>Nenhum caso selecionado</h3><p>Crie um caso antes de abrir os autos.</p></div>;
    const documentRows = documents.map((document) => (
        <div className="dz23-document-row" key={document.id}>
            <FileText size={17} aria-hidden="true" />
            <span>{document.filename}</span>
            <span className="dz23-planning">
                {document.status === "ready" ? "Pronto para leitura" : document.status === "error" ? "Erro" : "Na fila de leitura"}
            </span>
            <small>
                {document.pageCount == null
                    ? "Páginas ainda não calculadas"
                    : `${document.pageCount} página(s)${document.textlessPages ? ` · ${document.textlessPages} sem texto` : ""}`}
                {document.fileType ? ` · ${document.fileType.toUpperCase()}` : ""}
            </small>
            <button type="button" className="dz23-link-button" onClick={() => void downloadDocument(document.id, document.filename)} disabled={downloadState.documentId !== null}>{downloadState.documentId === document.id ? "Baixando…" : "Baixar arquivo"}</button>
            <button type="button" className="dz23-link-button" onClick={() => void toggleDocumentVersions(document.id)}>{selectedDocumentId === document.id ? "Ocultar versões" : "Ver versões"}</button>
            {downloadState.error && downloadState.documentId === null && <span className="dz23-error" role="alert">{downloadState.error}</span>}
            {selectedDocumentId === document.id && <div className="dz23-document-versions" aria-live="polite">{versionsLoading && <span className="dz23-muted">Carregando versões…</span>}{versionsError && <><span className="dz23-error" role="alert">{versionsError}</span><button type="button" className="dz23-link-button" onClick={() => void retryDocumentVersions(document.id)} disabled={versionsLoading}>Tentar novamente</button></>}{!versionsLoading && !versionsError && documentVersions.length === 0 && <span className="dz23-muted">Nenhuma versão retornada para este documento.</span>}{documentVersions.map((version) => <span key={version.id}>Versão {version.version_number ?? "sem número"} · {version.source} · {new Date(version.created_at).toLocaleDateString("pt-BR")}</span>)}</div>}
        </div>
    ));
    if (isInventoryStage(activeStage)) {
        return <InventorySummary stage={activeStage} onStageChange={onStageChange} documents={documents} loading={documentsLoading} error={documentsError} onRefresh={() => void refreshDocuments()} />;
    }
    if (activeStage === "provas") return <CaseEvidenceSurface stage={activeStage} onStageChange={onStageChange} caseId={caseId} />;
    if (activeStage === "sofia") return <CaseSofiaSurface stage={activeStage} onStageChange={onStageChange} caseId={caseId} />;
    if (activeStage === "angulos") return <CaseAnglesSurface stage={activeStage} onStageChange={onStageChange} caseId={caseId} reviews={tabularState.caseId === caseId ? tabularState.reviews : []} reviewsLoading={Boolean(caseId && tabularState.caseId !== caseId)} reviewsError={tabularState.caseId === caseId ? tabularState.error : null} />;
    if (activeStage === "quadro") return <CasePeopleSurface stage={activeStage} onStageChange={onStageChange} people={peopleState.caseId === caseId ? peopleState.data : null} loading={Boolean(caseId && peopleState.caseId !== caseId)} error={peopleState.caseId === caseId ? peopleState.error : null} onRetry={() => setPeopleRetry((current) => current + 1)} />;
    if (activeStage === "debate") return <CaseDebateSurface stage={activeStage} onStageChange={onStageChange} caseId={caseId} />;
    if (activeStage === "pedidos") return <CaseStageSurface stage={activeStage} onStageChange={onStageChange} title="Pedidos" description="Organize pedidos somente depois de relacioná-los aos fatos e às evidências confirmadas." blocks={["Pedidos identificados", "Evidências relacionadas", "Pontos para revisão"]} />;
    if (activeStage === "peca") return <CaseStageSurface stage={activeStage} onStageChange={onStageChange} title="Peça" description="A redação só avança com fontes conferidas, citações válidas e revisão humana." blocks={["Estrutura da peça", "Citações a validar", "Alterações da IA"]} />;
    if (activeStage === "tabela") return <CaseTableSurface stage={activeStage} onStageChange={onStageChange} reviews={tabularState.caseId === caseId ? tabularState.reviews : []} loading={Boolean(caseId && tabularState.caseId !== caseId)} error={tabularState.caseId === caseId ? tabularState.error : null} onRetry={() => setTabularRetry((current) => current + 1)} />;
    if (activeStage === "tribunal") return <CaseStageSurface stage={activeStage} onStageChange={onStageChange} title="Tribunal" description="Consultas oficiais dependem de integração homologada e não podem ser simuladas." blocks={["Tribunal e processo", "Movimentos oficiais", "Última consulta"]} />;
    if (activeStage === "memoria") return <CaseMemorySurface stage={activeStage} onStageChange={onStageChange} memory={memoryState.caseId === caseId ? memoryState.data : null} loading={Boolean(caseId && memoryState.caseId !== caseId)} error={memoryState.caseId === caseId ? memoryState.error : null} onRetry={() => setMemoryRetry((current) => current + 1)} />;
    if (activeStage === "aprovacoes") return <CaseStageSurface stage={activeStage} onStageChange={onStageChange} title="Aprovações" description="A aprovação é sempre humana e permanece bloqueada até o caso ter autos e fontes conferidas." status="Aprovação indisponível" blocks={["Aprovação do advogado", "Pendências obrigatórias", "Histórico de decisões"]} />;
    if (activeStage === "pronta") return <CaseStageSurface stage={activeStage} onStageChange={onStageChange} title="Peça pronta" description="Nenhuma peça pronta existe neste caso. O programa não cria documento fictício." status="Em planejamento" blocks={["Documento aprovado", "Exportação", "Auditoria"]} />;
    return <div className="dz23-stack"><div className="dz23-page-heading"><div><p className="dz23-kicker">CASO LOCAL</p><h2>Caso criado por você</h2><p>Autos e informações ficam neste computador até uma conexão autorizada.</p></div><span className="dz23-planning">Processo ainda não anexado</span></div><div className="dz23-case-tabs" role="tablist" aria-label="Etapas do caso">{caseStages.map(({ id, label, icon: Icon }) => <button key={id} type="button" role="tab" aria-selected={stage === id} className={stage === id ? "active" : ""} onClick={() => selectStage(id)}><Icon size={16} aria-hidden="true" />{label}</button>)}</div><div className="dz23-panel dz23-case-panel" aria-busy={documentsLoading}><p className="dz23-kicker">{String(currentIndex + 1).padStart(2, "0")} / {String(caseStages.length).padStart(2, "0")}</p><h3>{caseStages[currentIndex].label}</h3>{stage === "documentos" && <><p>Anexe os autos para começar. A fila de leitura, arquivos repetidos, senha e tipo recusado ficam nesta etapa.</p><label className="dz23-upload-button dz23-secondary">{uploading ? "Enviando…" : "Anexar documentos"}<input type="file" multiple accept=".pdf,.jpg,.jpeg,.png,.tiff,.zip" onChange={attachFiles} disabled={uploading} /></label><div className="dz23-document-list" aria-live="polite"><div className="dz23-document-list-heading"><strong>Documentos deste caso</strong><button type="button" className="dz23-link-button" onClick={() => void refreshDocuments()} disabled={documentsLoading}>{documentsLoading ? "Atualizando…" : "Atualizar"}</button><button type="button" className="dz23-link-button" onClick={() => void refreshDocumentStatuses()} disabled={documentsLoading || documents.length === 0}>{documentsLoading ? "Atualizando…" : "Atualizar estados"}</button></div>{documentsError && <p className="dz23-error" role="alert">{documentsError}</p>}{documentsLoading && documents.length === 0 && <p className="dz23-muted">Carregando documentos…</p>}{!documentsLoading && !documentsError && documents.length === 0 && <p className="dz23-muted">Nenhum documento anexado.</p>}{documentRows}{documentsHasMore && <button type="button" className="dz23-secondary" onClick={() => void refreshDocuments(documents.length, true)} disabled={documentsLoading}>{documentsLoading ? "Carregando…" : "Carregar mais documentos"}</button>}</div></>}{stage === "inventario" && <><p>O inventário será montado a partir dos documentos confirmados. Nenhum número de página é inventado.</p><span className="dz23-planning">Aguardando leitura dos autos</span></>}{stage === "pedidos" && <><p>Os pedidos serão organizados com suas evidências. Esta tela não promete resultado nem chance de ganhar.</p><span className="dz23-planning">Em planejamento</span></>}{stage === "peca" && <><p>A peça só pode avançar depois da conferência das citações e das mudanças da IA.</p><span className="dz23-planning">Aguardando autos e citações</span></>}{stage === "aprovacoes" && <><p>A aprovação é sempre humana e ficará bloqueada até existirem autos, citações confirmadas e segundo fator.</p><span className="dz23-planning">Aprovação indisponível</span></>}{stage === "pronta" && <><p>Nenhuma peça pronta existe neste caso. O programa não cria documento fictício.</p><span className="dz23-planning">Em planejamento</span></>}{notice && <p className="dz23-notice" role="status">{notice}</p>}</div><div className="dz23-case-navigation"><button type="button" className="dz23-secondary" disabled={currentIndex === 0} onClick={() => selectStage(caseStages[currentIndex - 1].id)}>Anterior</button><button type="button" className="dz23-primary" disabled={currentIndex === caseStages.length - 1} onClick={() => selectStage(caseStages[currentIndex + 1].id)}>Próxima etapa</button></div></div>;
}

function CasePeopleSurface({ stage, onStageChange, people, loading, error, onRetry }: { stage: CaseStage; onStageChange: (stage: CaseStage) => void; people: Awaited<ReturnType<typeof getProjectPeople>> | null; loading: boolean; error: string | null; onRetry: () => void }) {
    const memberRows = people?.members ?? [];
    return <div className="dz23-stack"><div className="dz23-page-heading"><div><p className="dz23-kicker">CASO · ACESSO</p><h2>Quadro</h2><p>Pessoas autorizadas neste caso, retornadas pelo motor Mike.</p></div><span className="dz23-planning">Permissões do servidor</span></div><CaseStageTabs stage={stage} onStageChange={onStageChange} /><div className="dz23-panel dz23-stage-grid">{loading && <p className="dz23-muted">Verificando pessoas autorizadas…</p>}{error && <><p className="dz23-error" role="alert">{error}</p><button type="button" className="dz23-secondary" onClick={onRetry}>Tentar verificar novamente</button></>}{!loading && !error && people && <><div className="dz23-stage-block"><strong>Responsável</strong><span>{people.owner?.display_name || "Responsável não informado"}{people.owner?.role ? ` · ${people.owner.role}` : ""}</span></div><div className="dz23-stage-block"><strong>Pessoas com acesso</strong><span>{memberRows.length === 0 ? "Nenhuma pessoa adicional autorizada." : `${memberRows.length} pessoa(s) autorizada(s)`}</span></div>{memberRows.map((member, index) => <div className="dz23-stage-block" key={`${member.email}-${index}`}><strong>{member.display_name || "Pessoa autorizada"}</strong><span>{member.role || "Acesso concedido ao caso"}</span></div>)}</>}<p className="dz23-notice">O programa não amplia nem altera permissões nesta tela. A identidade e a empresa vêm do acesso autenticado.</p></div></div>;
}

function CaseTableSurface({ stage, onStageChange, reviews, loading, error, onRetry }: { stage: CaseStage; onStageChange: (stage: CaseStage) => void; reviews: Array<{ id: string; title: string | null; is_running?: boolean; is_complete?: boolean; updated_at: string }>; loading: boolean; error: string | null; onRetry: () => void }) {
    return <div className="dz23-stack"><div className="dz23-page-heading"><div><p className="dz23-kicker">CASO · REVISÃO</p><h2>Tabela do caso</h2><p>Revisões tabulares já existentes neste caso, retornadas pelo motor Mike.</p></div><span className="dz23-planning">Dados do motor</span></div><CaseStageTabs stage={stage} onStageChange={onStageChange} /><div className="dz23-panel dz23-stage-grid">{loading && <p className="dz23-muted">Carregando revisões…</p>}{error && <><p className="dz23-error" role="alert">{error}</p><button type="button" className="dz23-secondary" onClick={onRetry}>Tentar carregar revisões novamente</button></>}{!loading && !error && reviews.length === 0 && <p className="dz23-muted">Nenhuma revisão tabular foi criada neste caso.</p>}{reviews.map((review) => <div className="dz23-stage-block" key={review.id}><strong>{review.title || "Revisão sem título"}</strong><span>{review.is_running ? "Em execução" : review.is_complete ? "Concluída" : "Aguardando dados"} · atualizada em {new Date(review.updated_at).toLocaleDateString("pt-BR")}</span><a className="dz23-link-button" href={`/tabular-reviews/${encodeURIComponent(review.id)}`}>Abrir revisão</a></div>)}<p className="dz23-notice">Esta tela não calcula nem edita resultados. A revisão completa permanece sob as permissões e controles do motor.</p></div></div>;
}

function CaseMemorySurface({ stage, onStageChange, memory, loading, error, onRetry }: { stage: CaseStage; onStageChange: (stage: CaseStage) => void; memory: Awaited<ReturnType<typeof getProjectMemory>> | null; loading: boolean; error: string | null; onRetry: () => void }) {
    return <div className="dz23-stack"><div className="dz23-page-heading"><div><p className="dz23-kicker">CASO · MEMÓRIA</p><h2>Memória do caso</h2><p>Conteúdo retornado pela memória autorizada do motor Mike, sem edição nesta casca.</p></div><span className="dz23-planning">Leitura controlada</span></div><CaseStageTabs stage={stage} onStageChange={onStageChange} /><div className="dz23-panel dz23-stage-grid">{loading && <p className="dz23-muted">Carregando memória…</p>}{error && <><p className="dz23-error" role="alert">{error}</p><button type="button" className="dz23-secondary" onClick={onRetry}>Tentar carregar memória novamente</button></>}{!loading && !error && !memory && <p className="dz23-muted">Nenhuma memória foi retornada para este caso.</p>}{!loading && !error && memory && <><div className="dz23-stage-block"><strong>Estado</strong><span>{memory.enabled ? "Ativa" : "Desativada"} · {memory.status}</span></div><div className="dz23-stage-block"><strong>Conteúdo autorizado</strong><span>{memory.content || "Nenhum conteúdo registrado."}</span></div><div className="dz23-stage-block"><strong>Rastreabilidade</strong><span>Revisão {memory.revision} · origem {memory.source || "não informada"}{memory.updated_at ? ` · atualizada em ${new Date(memory.updated_at).toLocaleDateString("pt-BR")}` : ""}</span></div></>}<p className="dz23-notice">Esta tela apenas lê a memória vinculada ao caso. Alteração, retenção e exclusão continuam sob controles do motor e da identidade autenticada.</p></div></div>;
}

function CaseDebateSurface({ stage, onStageChange, caseId }: { stage: CaseStage; onStageChange: (stage: CaseStage) => void; caseId: string }) {
    const [chatState, setChatState] = useState<{ caseId: string; chats: Array<{ id: string; title?: string | null; updated_at?: string | null }>; error: string | null }>({ caseId: "", chats: [], error: null });
    const [chatRetry, setChatRetry] = useState(0);
    useEffect(() => {
        let active = true;
        listProjectChats(caseId)
            .then((result) => { if (active) setChatState({ caseId, chats: result.map((chat) => ({ id: chat.id, title: chat.title, updated_at: chat.updated_at })), error: null }); })
            .catch(() => { if (active) setChatState({ caseId, chats: [], error: "Não foi possível carregar as conversas autorizadas deste caso." }); });
        return () => { active = false; };
    }, [caseId, chatRetry]);
    const loading = chatState.caseId !== caseId;
    const chats = chatState.caseId === caseId ? chatState.chats : [];
    const error = chatState.caseId === caseId ? chatState.error : null;
    return <div className="dz23-stack"><div className="dz23-page-heading"><div><p className="dz23-kicker">CASO · DEBATE</p><h2>Debate multi-IA</h2><p>Conversas persistidas deste caso, retornadas pelo motor Mike. Papéis, argumentos e referências só aparecem quando o contrato os fornecer.</p></div><span className="dz23-planning">Conversas do motor</span></div><CaseStageTabs stage={stage} onStageChange={onStageChange} /><div className="dz23-panel dz23-stage-grid">{loading && <p className="dz23-muted">Carregando conversas…</p>}{error && <><p className="dz23-error" role="alert">{error}</p><button type="button" className="dz23-secondary" onClick={() => setChatRetry((current) => current + 1)}>Tentar carregar conversas novamente</button></>}{!loading && !error && chats.length === 0 && <p className="dz23-muted">Nenhuma conversa persistida foi encontrada neste caso.</p>}{chats.map((chat) => <div className="dz23-stage-block" key={chat.id}><strong>{chat.title || "Conversa sem título"}</strong><span>{chat.updated_at ? `Atualizada em ${new Date(chat.updated_at).toLocaleDateString("pt-BR")}` : "Data não informada"}</span><a className="dz23-link-button" href={`/assistant/chat/${encodeURIComponent(chat.id)}`}>Abrir conversa</a></div>)}<p className="dz23-notice">Esta etapa não inventa uma sala de debate, argumentos ou citações. A aprovação e a decisão permanecem humanas.</p></div></div>;
}

function CaseAnglesSurface({ stage, onStageChange, caseId, reviews, reviewsLoading, reviewsError }: { stage: CaseStage; onStageChange: (stage: CaseStage) => void; caseId: string; reviews: Array<{ id: string; title: string | null; is_running?: boolean; is_complete?: boolean; updated_at: string }>; reviewsLoading: boolean; reviewsError: string | null }) {
    const [chatState, setChatState] = useState<{ caseId: string; chats: Array<{ id: string; title?: string | null; updated_at?: string | null }>; error: string | null }>({ caseId: "", chats: [], error: null });
    const [chatRetry, setChatRetry] = useState(0);
    useEffect(() => {
        let active = true;
        listProjectChats(caseId)
            .then((result) => { if (active) setChatState({ caseId, chats: result.map((chat) => ({ id: chat.id, title: chat.title, updated_at: chat.updated_at })), error: null }); })
            .catch(() => { if (active) setChatState({ caseId, chats: [], error: "Não foi possível carregar os materiais autorizados deste caso." }); });
        return () => { active = false; };
    }, [caseId, chatRetry]);
    const loading = chatState.caseId !== caseId;
    const chats = chatState.caseId === caseId ? chatState.chats : [];
    const error = chatState.caseId === caseId ? chatState.error : null;
    return <div className="dz23-stack"><div className="dz23-page-heading"><div><p className="dz23-kicker">CASO · ÂNGULOS</p><h2>Materiais para análise</h2><p>Reúna conversas e revisões já existentes para comparar perspectivas. O programa não escolhe tese nem apresenta conclusão automática.</p></div><span className="dz23-planning">Leitura controlada</span></div><CaseStageTabs stage={stage} onStageChange={onStageChange} /><div className="dz23-panel dz23-stage-grid">{loading && <p className="dz23-muted">Carregando conversas…</p>}{reviewsLoading && <p className="dz23-muted">Carregando revisões…</p>}{error && <><p className="dz23-error" role="alert">{error}</p><button type="button" className="dz23-secondary" onClick={() => setChatRetry((current) => current + 1)}>Tentar carregar conversas novamente</button></>}{reviewsError && <p className="dz23-error" role="alert">{reviewsError}</p>}{!loading && !reviewsLoading && !error && !reviewsError && chats.length === 0 && reviews.length === 0 && <p className="dz23-muted">Nenhum material persistido foi encontrado neste caso.</p>}{chats.map((chat) => <div className="dz23-stage-block" key={`chat-${chat.id}`}><strong>{chat.title || "Conversa sem título"}</strong><span>Conversa persistida{chat.updated_at ? ` · atualizada em ${new Date(chat.updated_at).toLocaleDateString("pt-BR")}` : ""}</span><a className="dz23-link-button" href={`/assistant/chat/${encodeURIComponent(chat.id)}`}>Abrir material</a></div>)}{reviews.map((review) => <div className="dz23-stage-block" key={`review-${review.id}`}><strong>{review.title || "Revisão tabular sem título"}</strong><span>Revisão {review.is_running ? "em execução" : review.is_complete ? "concluída" : "aguardando dados"}</span><a className="dz23-link-button" href={`/tabular-reviews/${encodeURIComponent(review.id)}`}>Abrir revisão</a></div>)}<p className="dz23-notice">Conversas e revisões são materiais de trabalho, não prova confirmada nem orientação jurídica. A comparação e a decisão continuam sob responsabilidade humana.</p></div></div>;
}

function CaseEvidenceSurface({ stage, onStageChange, caseId }: { stage: CaseStage; onStageChange: (stage: CaseStage) => void; caseId: string }) {
    const [evidenceState, setEvidenceState] = useState<{ caseId: string; citations: Array<ShellCitation & { chatId: string }>; error: string | null }>({ caseId: "", citations: [], error: null });
    const [evidenceRetry, setEvidenceRetry] = useState(0);
    useEffect(() => {
        let active = true;
        listProjectChats(caseId)
            .then(async (chats) => {
                const details = await Promise.all(chats.map(async (chat) => ({ chatId: chat.id, detail: await getChat(chat.id) })));
                const citations = details.flatMap(({ chatId, detail }) => citationsFromChat(detail).map((citation) => ({ ...citation, chatId })));
                if (active) setEvidenceState({ caseId, citations, error: null });
            })
            .catch(() => { if (active) setEvidenceState({ caseId, citations: [], error: "Não foi possível carregar as fontes citadas nas conversas deste caso." }); });
        return () => { active = false; };
    }, [caseId, evidenceRetry]);
    const loading = evidenceState.caseId !== caseId;
    const citations = evidenceState.caseId === caseId ? evidenceState.citations : [];
    const error = evidenceState.caseId === caseId ? evidenceState.error : null;
    return <div className="dz23-stack"><div className="dz23-page-heading"><div><p className="dz23-kicker">CASO · PROVAS</p><h2>Fontes para conferir</h2><p>Citações retornadas pelas conversas persistidas deste caso. Elas precisam ser conferidas nos autos antes de qualquer uso.</p></div><span className="dz23-planning">Sem conclusão automática</span></div><CaseStageTabs stage={stage} onStageChange={onStageChange} /><div className="dz23-panel dz23-stage-grid">{loading && <p className="dz23-muted">Carregando fontes citadas…</p>}{error && <><p className="dz23-error" role="alert">{error}</p><button type="button" className="dz23-secondary" onClick={() => setEvidenceRetry((current) => current + 1)}>Tentar carregar fontes novamente</button></>}{!loading && !error && citations.length === 0 && <p className="dz23-muted">Nenhuma citação foi retornada pelas conversas deste caso.</p>}{citations.map((citation, index) => <div className="dz23-stage-block" key={`${citation.chatId}-${index}`}><strong>{citation.filename || "Fonte sem nome"}{citation.page != null ? ` · fls. ${citation.page}` : ""}</strong><span>{citation.quote || "A conversa não retornou trecho textual."}</span><a className="dz23-link-button" href={`/assistant/chat/${encodeURIComponent(citation.chatId)}`}>Conferir conversa</a></div>)}<p className="dz23-notice">Uma citação retornada pela IA não é prova confirmada. A conferência humana, a origem e a página do documento continuam obrigatórias.</p></div></div>;
}

function CaseStageTabs({ stage, onStageChange }: { stage: CaseStage; onStageChange: (stage: CaseStage) => void }) {
    return <div className="dz23-case-tabs" role="tablist" aria-label="Etapas do caso">{caseStages.map(({ id, label, icon: Icon }) => <button key={id} type="button" role="tab" aria-selected={stage === id} className={stage === id ? "active" : ""} onClick={() => onStageChange(id)}><Icon size={16} aria-hidden="true" />{label}</button>)}</div>;
}

function InventorySummary({ stage, onStageChange, documents, loading, error, onRefresh }: { stage: CaseStage; onStageChange: (stage: CaseStage) => void; documents: Array<{ id: string; filename: string; status: string; fileType: string | null; pageCount: number | null; textlessPages: number | null }>; loading: boolean; error: string | null; onRefresh: () => void }) {
    return <div className="dz23-stack"><div className="dz23-page-heading"><div><p className="dz23-kicker">CASO · AUTOS</p><h2>Inventário</h2><p>Resumo dos documentos retornados pelo diretório autorizado do caso.</p></div><button type="button" className="dz23-secondary" onClick={onRefresh} disabled={loading}>{loading ? "Atualizando…" : "Atualizar"}</button></div><CaseStageTabs stage={stage} onStageChange={onStageChange} /><div className="dz23-panel"><div className="dz23-inventory-summary"><div><strong>{documents.length}</strong><span>arquivo(s) localizado(s)</span></div><div><strong>{documents.reduce((total, document) => total + (document.pageCount ?? 0), 0)}</strong><span>página(s) calculada(s)</span></div><div><strong>{documents.reduce((total, document) => total + (document.textlessPages ?? 0), 0)}</strong><span>página(s) sem texto</span></div></div>{error && <p className="dz23-error" role="alert">{error}</p>}{loading && <p className="dz23-muted">Carregando inventário…</p>}{!loading && !error && documents.length === 0 && <p className="dz23-muted">Nenhum documento foi localizado neste caso.</p>}{documents.length > 0 && <div className="dz23-inventory-table" role="table" aria-label="Inventário documental"><div className="dz23-inventory-row dz23-inventory-header" role="row"><strong role="columnheader">Arquivo</strong><strong role="columnheader">Situação</strong><strong role="columnheader">Origem</strong></div>{documents.map((document) => <div className="dz23-inventory-row" role="row" key={document.id}><span role="cell">{document.filename}</span><span role="cell">{document.status === "ready" ? "Enumerado" : document.status === "error" ? "Falhou" : "Pendente"}</span><span role="cell">Diretório autorizado do caso</span></div>)}</div>}<p className="dz23-notice">As páginas, a classificação de peças e os links para folhas dependem da ligação homologada ao motor jurídico. Este resumo não afirma inventário completo.</p></div></div>;
}

function CaseStageSurface({ stage, onStageChange, title, description, status = "Aguardando motor jurídico", blocks }: { stage: CaseStage; onStageChange: (stage: CaseStage) => void; title: string; description: string; status?: string; blocks: string[] }) {
    return <div className="dz23-stack"><div className="dz23-page-heading"><div><p className="dz23-kicker">CASO · ANÁLISE</p><h2>{title}</h2><p>{description}</p></div><span className="dz23-planning">{status}</span></div><CaseStageTabs stage={stage} onStageChange={onStageChange} /><div className="dz23-panel dz23-stage-grid">{blocks.map((block) => <div className="dz23-stage-block" key={block}><strong>{block}</strong><span>Será exibido após a validação dos autos e das fontes.</span></div>)}<p className="dz23-notice">Nenhuma informação jurídica foi inventada nesta tela. A intervenção e a decisão continuam humanas.</p></div></div>;
}

function CaseSofiaSurface({ stage, onStageChange, caseId }: { stage: CaseStage; onStageChange: (stage: CaseStage) => void; caseId: string }) {
    const [message, setMessage] = useState("");
    const [responseText, setResponseText] = useState("");
    const [citations, setCitations] = useState<ShellCitation[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);
    const [chatId, setChatId] = useState<string | null>(null);
    const abortRef = useRef<AbortController | null>(null);
    useEffect(() => () => abortRef.current?.abort(), []);
    useEffect(() => {
        let active = true;
        listProjectChats(caseId)
            .then(async (chats) => {
                const latest = chats[0];
                if (!latest || !active) return;
                setChatId(latest.id);
                const detail = await getChat(latest.id);
                if (!active) return;
                const lastAssistantMessage = [...detail.messages].reverse().find((item) => item.role === "assistant" && item.content);
                if (lastAssistantMessage) setResponseText(lastAssistantMessage.content);
                setCitations(citationsFromChat(detail));
            })
            .catch(() => {
                if (active) setError("Não foi possível restaurar a conversa deste caso.");
            });
        return () => { active = false; };
    }, [caseId]);

    async function send() {
        const trimmed = message.trim();
        if (!trimmed || busy) {
            if (!trimmed) setError("Escreva uma pergunta para a Sofia do caso.");
            return;
        }
        abortRef.current?.abort();
        const controller = new AbortController();
        abortRef.current = controller;
        setBusy(true);
        setError(null);
        setResponseText("");
        setCitations([]);
        let streamedChatId = chatId;
        try {
            const response = await streamChat({ project_id: caseId, chat_id: chatId ?? undefined, messages: [{ role: "user", content: trimmed }], signal: controller.signal });
            if (!response.ok) throw new Error("Não foi possível iniciar a conversa deste caso.");
            for await (const frame of readSseFrames(response, { signal: controller.signal })) {
                const data = frame as { type?: string; chatId?: string; text?: string; message?: string; safe_to_display?: boolean };
                if (data.type === "chat_id" && typeof data.chatId === "string") { streamedChatId = data.chatId; setChatId(data.chatId); }
                else if (data.type === "content_delta" && typeof data.text === "string") setResponseText((current) => current + data.text);
                else if (data.type === "error") setError(data.safe_to_display && data.message ? data.message : "A Sofia não conseguiu concluir esta resposta.");
            }
            if (streamedChatId) setCitations(citationsFromChat(await getChat(streamedChatId)));
        } catch (caught) {
            if (!controller.signal.aborted) setError(caught instanceof Error ? caught.message : "A Sofia não conseguiu responder.");
        } finally {
            if (abortRef.current === controller) abortRef.current = null;
            setBusy(false);
        }
    }

    return <div className="dz23-stack"><div className="dz23-page-heading"><div><p className="dz23-kicker">CASO · SOFIA IA</p><h2>Sofia do caso</h2><p>A conversa usa o contexto autorizado deste caso. A Sofia organiza; o advogado confere e decide.</p></div><span className="dz23-planning">Revisão humana</span></div><CaseStageTabs stage={stage} onStageChange={onStageChange} /><div className="dz23-panel dz23-conversation-panel"><label className="dz23-field"><span>Pergunta para a Sofia do caso</span><textarea value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Pergunte sobre os autos deste caso" rows={5} /></label><div className="dz23-actions"><button type="button" className="dz23-primary" onClick={() => void send()} disabled={busy} aria-busy={busy}>{busy ? "Consultando…" : "Enviar para a Sofia"}</button></div>{error && <p className="dz23-error" role="alert">{error}</p>}{responseText ? <div className="dz23-sofia-response" aria-live="polite"><strong>Sofia IA · Caso</strong><p>{responseText}</p><CitationNote citations={citations} /></div> : <p className="dz23-muted">A resposta ficará vinculada a este caso depois que o motor responder.</p>}</div></div>;
}

function ConnectAiScreen() { return <div className="dz23-stack"><div className="dz23-page-heading"><div><p className="dz23-kicker">CONEXÕES</p><h2>Conectar minha IA</h2><p>O motor Mike já possui o gerenciamento seguro de provedores. OAuth direto para contas de modelos só será mostrado depois de existir contrato e homologação correspondentes.</p></div><a className="dz23-primary" href="/settings/byok">Abrir conexões do motor</a></div><div className="dz23-ai-grid">{[{ name: "ChatGPT / OpenAI", provider: "OpenAI" }, { name: "Claude", provider: "Anthropic" }, { name: "OpenRouter", provider: "OpenRouter" }].map(({ name, provider }) => <div className="dz23-panel" key={name}><div className="dz23-card-heading"><div className="dz23-icon-tile"><Bot size={19} /></div><h3>{name}</h3></div><p>{provider}: configuração da conexão é feita na área segura do motor Mike, sem expor a chave nesta casca.</p><span className="dz23-planning">Gerenciar no motor</span><a className="dz23-secondary" href="/settings/byok">Gerenciar conexão</a></div>)}</div><div className="dz23-notice"><ShieldCheck size={18} aria-hidden="true" /><span>O programa nunca pede sua senha da conta da IA nem exibe uma chave guardada. Nenhum OAuth indisponível é anunciado como operacional.</span></div></div>; }

const configSections = [
    ["ia", "Inteligência artificial", "Conexões oficiais e permissões mínimas."],
    ["modelos", "Modelos", "Modelos disponíveis e escolha automática."],
    ["integracoes", "Integrações", "Serviços externos autorizados por este computador."],
    ["pessoas", "Pessoas", "Usuários e papéis do espaço de trabalho."],
    ["conectados", "Dispositivos conectados", "Sessões e dispositivos autorizados."],
    ["perfil", "Perfil", "Dados básicos da conta e preferências."],
    ["copia", "Cópia de segurança", "Proteção dos dados locais e restauração."],
    ["auditoria", "Auditoria", "Eventos relevantes e decisões rastreáveis."],
    ["atualizacao", "Atualização", "Versão do programa e notas de atualização."],
    ["dados", "Dados e privacidade", "Retenção, exportação e exclusão autorizada."],
    ["sobre", "Sobre o DZ23", "Identidade do programa, licença e suporte."],
] as const;

function ConfigScreen({ onNavigate }: { onNavigate: (screen: Screen) => void }) {
    const [section, setSection] = useState<(typeof configSections)[number][0]>("ia");
    const current = configSections.find(([id]) => id === section) ?? configSections[0];
    return <div className="dz23-stack"><div className="dz23-page-heading"><div><p className="dz23-kicker">PROGRAMA</p><h2>Configurações</h2><p>Preferências, segurança e conexões do seu espaço de trabalho.</p></div></div><div className="dz23-config-layout"><nav className="dz23-settings-list" aria-label="Seções de configurações">{configSections.map(([id, label, description]) => <button key={id} type="button" className={section === id ? "active" : ""} onClick={() => setSection(id)}><Settings2 size={19} /><span><strong>{label}</strong><small>{description}</small></span><ChevronRight size={17} /></button>)}</nav><div className="dz23-panel dz23-config-detail"><p className="dz23-kicker">CONFIGURAÇÕES · {current[0].toUpperCase()}</p><h3>{current[1]}</h3><p>{current[2]}</p>{section === "ia" && <button type="button" className="dz23-primary" onClick={() => onNavigate("ia")}>Abrir conexões de IA</button>}{section !== "ia" && <span className="dz23-planning">Em planejamento</span>}<p className="dz23-notice">Nenhuma alteração sensível é aplicada nesta casca. A disponibilidade depende do contrato, da autenticação e da homologação correspondente.</p></div></div></div>;
}

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) { return <div className="dz23-modal-backdrop" role="presentation" onMouseDown={onClose}><div className="dz23-modal" role="dialog" aria-modal="true" aria-labelledby="dz23-modal-title" onMouseDown={(event) => event.stopPropagation()}><div className="dz23-modal-heading"><h2 id="dz23-modal-title">{title}</h2><button type="button" className="dz23-icon-button" onClick={onClose} aria-label="Fechar"><X size={18} /></button></div>{children}</div></div>; }
