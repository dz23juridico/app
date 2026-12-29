import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { DZ23ProgramShell } from "./DZ23ProgramShell";

const { createProject, downloadDocumentFile, getChat, getDocumentStatuses, getProjectDirectoryLevel, getProjectMemory, getProjectPeople, listChats, listDocumentVersions, listProjectChats, listProjects, listTabularReviews, searchProjectDirectory, streamChat, readSseFrames } = vi.hoisted(() => ({ createProject: vi.fn(), downloadDocumentFile: vi.fn(), getChat: vi.fn(), getDocumentStatuses: vi.fn(), getProjectDirectoryLevel: vi.fn(), getProjectMemory: vi.fn(), getProjectPeople: vi.fn(), listChats: vi.fn(), listDocumentVersions: vi.fn(), listProjectChats: vi.fn(), listProjects: vi.fn(), listTabularReviews: vi.fn(), searchProjectDirectory: vi.fn(), streamChat: vi.fn(), readSseFrames: vi.fn() }));
vi.mock("@/app/lib/mikeApi", () => ({
    createProject,
    getChat,
    getProjectDirectoryLevel,
    getDocumentStatuses,
    getProjectMemory,
    getProjectPeople,
    listDocumentVersions,
    listChats,
    listProjectChats,
    listProjects,
    listTabularReviews,
    searchProjectDirectory,
    streamChat,
    uploadProjectDocuments: vi.fn(),
}));
vi.mock("@/app/lib/sse", () => ({ readSseFrames }));
vi.mock("@/app/lib/downloadDocument", () => ({ downloadDocumentFile }));

describe("DZ23ProgramShell", () => {
    beforeEach(() => {
        createProject.mockReset();
        listProjects.mockReset();
        listProjects.mockResolvedValue([]);
        searchProjectDirectory.mockReset();
        searchProjectDirectory.mockResolvedValue([]);
        listChats.mockReset();
        listChats.mockResolvedValue([]);
        listProjectChats.mockReset();
        listProjectChats.mockResolvedValue([]);
        getChat.mockReset();
        getChat.mockResolvedValue({ chat: { id: "chat-default" }, messages: [] });
        getProjectDirectoryLevel.mockReset();
        getProjectDirectoryLevel.mockResolvedValue({ documents: [], folders: [], documentsHasMore: false });
        getDocumentStatuses.mockReset();
        getDocumentStatuses.mockResolvedValue([]);
        getProjectMemory.mockReset();
        getProjectMemory.mockResolvedValue({ enabled: false, content: "", revision: 0, hash: null, updated_at: null, updated_by: null, source: null, status: "idle" });
        getProjectPeople.mockReset();
        getProjectPeople.mockResolvedValue({ owner: { display_name: "Advogada responsável", role: "owner" }, members: [] });
        listDocumentVersions.mockReset();
        listDocumentVersions.mockResolvedValue({ current_version_id: null, versions: [] });
        listTabularReviews.mockReset();
        listTabularReviews.mockResolvedValue([]);
        downloadDocumentFile.mockReset();
        downloadDocumentFile.mockResolvedValue(undefined);
        createProject.mockResolvedValue({ id: "case-local-1", name: "Cliente de teste contra Parte de teste" });
        streamChat.mockReset();
        readSseFrames.mockReset();
    });
    it("navega do primeiro uso até o fluxo do caso e mantém travas humanas", async () => {
        const user = userEvent.setup();
        render(<DZ23ProgramShell />);

        expect(screen.getByRole("heading", { name: "Olá. Vamos começar." })).toBeInTheDocument();
        await user.click(screen.getByRole("button", { name: "Abrir caso novo" }));
        expect(screen.getByRole("heading", { name: "Novo caso", level: 2 })).toBeInTheDocument();
        await user.type(screen.getByPlaceholderText("Nome da cliente ou do cliente"), "Cliente de teste");
        await user.type(screen.getByPlaceholderText("Nome da parte contrária"), "Parte de teste");
        await user.selectOptions(screen.getByRole("combobox", { name: "Área do Direito" }), "Consumidor");
        await user.click(screen.getByRole("button", { name: "Criar caso" }));

        expect(screen.getByRole("heading", { name: "Caso criado por você" })).toBeInTheDocument();
        await user.click(screen.getByRole("tab", { name: "Aprovações" }));
        expect(screen.getByText("Aprovação indisponível")).toBeInTheDocument();
        expect(screen.getByText(/aprovação é sempre humana/i)).toBeInTheDocument();

        await user.click(screen.getByRole("tab", { name: "Peça pronta" }));
        expect(screen.getByText(/Nenhuma peça pronta existe neste caso/)).toBeInTheDocument();
    });

    it("envia a conversa da Sofia com o escopo do caso no motor Mike", async () => {
        const user = userEvent.setup();
        streamChat.mockResolvedValue(new Response(null, { status: 200 }));
        readSseFrames.mockImplementation(async function* () {
            yield { type: "chat_id", chatId: "case-chat-1" };
            yield { type: "content_delta", text: "Resposta vinculada ao caso." };
        });
        render(<DZ23ProgramShell />);

        await user.click(screen.getByRole("button", { name: "Abrir caso novo" }));
        await user.type(screen.getByPlaceholderText("Nome da cliente ou do cliente"), "Cliente");
        await user.type(screen.getByPlaceholderText("Nome da parte contrária"), "Parte");
        await user.selectOptions(screen.getByRole("combobox", { name: "Área do Direito" }), "Cível");
        await user.click(screen.getByRole("button", { name: "Criar caso" }));
        await user.click(screen.getByRole("tab", { name: "Sofia do caso" }));
        await user.type(screen.getByPlaceholderText("Pergunte sobre os autos deste caso"), "Quais documentos devo conferir?");
        await user.click(screen.getByRole("button", { name: "Enviar para a Sofia" }));

        expect(streamChat).toHaveBeenCalledWith(expect.objectContaining({
            project_id: "case-local-1",
            messages: [{ role: "user", content: "Quais documentos devo conferir?" }],
        }));
        expect(await screen.findByText("Resposta vinculada ao caso.")).toBeInTheDocument();
    });

    it("restaura a conversa da Sofia do caso pelo chat persistido do projeto", async () => {
        const user = userEvent.setup();
        listProjectChats.mockResolvedValue([{ id: "case-chat-restored" }]);
        getChat.mockResolvedValue({
            chat: { id: "case-chat-restored" },
            messages: [
                { role: "user", content: "Pergunta do caso" },
                { role: "assistant", content: "Resposta restaurada do caso." },
            ],
        });
        render(<DZ23ProgramShell />);

        await user.click(screen.getByRole("button", { name: "Abrir caso novo" }));
        await user.type(screen.getByPlaceholderText("Nome da cliente ou do cliente"), "Cliente");
        await user.type(screen.getByPlaceholderText("Nome da parte contrária"), "Parte");
        await user.selectOptions(screen.getByRole("combobox", { name: "Área do Direito" }), "Cível");
        await user.click(screen.getByRole("button", { name: "Criar caso" }));
        await user.click(screen.getByRole("tab", { name: "Sofia do caso" }));

        expect(await screen.findByText("Resposta restaurada do caso.")).toBeInTheDocument();
        expect(listProjectChats).toHaveBeenCalledWith("case-local-1");
        expect(getChat).toHaveBeenCalledWith("case-chat-restored");
    });

    it("oferece busca, ajuda e tema sem inserir segredo ou chamar rede", async () => {
        const user = userEvent.setup();
        render(<DZ23ProgramShell />);

        await user.click(screen.getByRole("button", { name: "Buscar" }));
        expect(screen.getByRole("dialog", { name: "Buscar" })).toBeInTheDocument();
        await user.type(screen.getByPlaceholderText("Digite uma tela, ação ou caso"), "IA");
        expect(screen.getAllByRole("button", { name: "Conectar minha IA" })).toHaveLength(1);
        await user.click(screen.getByRole("button", { name: "Fechar" }));

        await user.click(screen.getByRole("button", { name: "Como usar esta tela" }));
        expect(screen.getByRole("dialog", { name: "Sofia" })).toBeInTheDocument();
    });

    it("busca casos autorizados pelo contrato real do Mike e abre o resultado", async () => {
        const user = userEvent.setup();
        searchProjectDirectory.mockResolvedValue([{ id: "case-search-1", name: "Cliente encontrado" }]);
        render(<DZ23ProgramShell />);

        await user.click(screen.getByRole("button", { name: "Buscar" }));
        await user.type(screen.getByPlaceholderText("Digite uma tela, ação ou caso"), "Cliente encontrado");
        await user.click(screen.getByRole("button", { name: "Buscar nos casos autorizados" }));

        expect(searchProjectDirectory).toHaveBeenCalledWith({ search: "Cliente encontrado", limit: 20 });
        await user.click(await screen.findByRole("button", { name: "Cliente encontrado" }));
        expect(screen.getByRole("heading", { name: "Caso criado por você" })).toBeInTheDocument();
    });

    it("mostra falha explícita quando a busca de casos não responde", async () => {
        const user = userEvent.setup();
        searchProjectDirectory.mockRejectedValue(new Error("offline"));
        render(<DZ23ProgramShell />);

        await user.click(screen.getByRole("button", { name: "Buscar" }));
        await user.type(screen.getByPlaceholderText("Digite uma tela, ação ou caso"), "Caso");
        await user.click(screen.getByRole("button", { name: "Buscar nos casos autorizados" }));

        expect(await screen.findByRole("alert")).toHaveTextContent("Não foi possível buscar nos casos autorizados.");
    });

    it("envia a mensagem da Sofia pelo contrato real de streaming do Mike", async () => {
        const user = userEvent.setup();
        streamChat.mockResolvedValue(new Response(null, { status: 200 }));
        getChat.mockResolvedValue({
            chat: { id: "chat-sofia-1" },
            messages: [{ role: "assistant", content: "Resposta do motor Mike.", citations: [{ filename: "autos-sinteticos.pdf", page: 7 }] }],
        });
        readSseFrames.mockImplementation(async function* () {
            yield { type: "chat_id", chatId: "chat-sofia-1" };
            yield { type: "content_delta", text: "Resposta do motor Mike." };
        });
        render(<DZ23ProgramShell />);

        await user.type(screen.getByPlaceholderText("Pergunte sobre um caso, peça uma minuta ou anexe documentos"), "Analise este caso");
        await user.click(screen.getByRole("button", { name: "Enviar mensagem para a Sofia" }));

        expect(streamChat).toHaveBeenCalledWith(expect.objectContaining({
            messages: [{ role: "user", content: "Analise este caso" }],
            signal: expect.any(AbortSignal),
        }));
        expect(await screen.findByText("Resposta do motor Mike.")).toBeInTheDocument();
        expect(screen.getByText("autos-sinteticos.pdf · fls. 7")).toBeInTheDocument();

        await user.clear(screen.getByPlaceholderText("Pergunte sobre um caso, peça uma minuta ou anexe documentos"));
        await user.type(screen.getByPlaceholderText("Pergunte sobre um caso, peça uma minuta ou anexe documentos"), "Continue a análise");
        await user.click(screen.getByRole("button", { name: "Enviar mensagem para a Sofia" }));
        expect(streamChat).toHaveBeenLastCalledWith(expect.objectContaining({ chat_id: "chat-sofia-1" }));
    });

    it("restaura a última resposta da Sofia pelo chat persistido do Mike", async () => {
        listChats.mockResolvedValue([{ id: "chat-restored-1" }]);
        getChat.mockResolvedValue({
            chat: { id: "chat-restored-1" },
            messages: [
                { role: "user", content: "Pergunta anterior" },
                { role: "assistant", content: "Resposta restaurada do motor Mike." },
            ],
        });
        render(<DZ23ProgramShell />);

        expect(await screen.findByText("Resposta restaurada do motor Mike.")).toBeInTheDocument();
        expect(listChats).toHaveBeenCalledWith({ limit: 1 });
        expect(getChat).toHaveBeenCalledWith("chat-restored-1");
    });

    it("mantém a navegação da prévia DZ23 e permite mostrar só o essencial", async () => {
        const user = userEvent.setup();
        render(<DZ23ProgramShell />);

        expect(screen.getByRole("button", { name: "Sofia" })).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Buscar em tudo" })).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Tribunal Virtual" })).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Contratos e pareceres" })).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Configurações" })).toBeInTheDocument();

        await user.click(screen.getByRole("button", { name: "Mostrar só o essencial" }));
        expect(screen.queryByRole("button", { name: "Tribunal Virtual" })).not.toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Mostrar tudo" })).toBeInTheDocument();

        await user.click(screen.getByRole("button", { name: "Mostrar tudo" }));
        await user.click(screen.getByRole("button", { name: "Tribunal Virtual" }));
        expect(screen.getByRole("heading", { name: "Tribunal Virtual", level: 2 })).toBeInTheDocument();
        expect(screen.getByText("Em planejamento")).toBeInTheDocument();
    });

    it("mantém a navegação principal operável por teclado e anuncia o modo essencial", async () => {
        const user = userEvent.setup();
        render(<DZ23ProgramShell />);

        await user.tab();
        expect(document.activeElement).toHaveAccessibleName("Sofia");
        await user.tab();
        expect(document.activeElement).toHaveAccessibleName("Casos");
        await user.tab();
        expect(document.activeElement).toHaveAccessibleName("Buscar em tudo");
        await user.keyboard("{Enter}");
        expect(screen.getByRole("dialog", { name: "Buscar" })).toBeInTheDocument();
        await user.click(screen.getByRole("button", { name: "Fechar" }));

        const essentialToggle = screen.getByRole("button", { name: "Mostrar só o essencial" });
        expect(essentialToggle).toHaveAttribute("aria-pressed", "false");
        await user.click(essentialToggle);
        expect(screen.getByRole("button", { name: "Mostrar tudo" })).toHaveAttribute("aria-pressed", "true");
    });

    it("abre a conversa real da Sofia pela busca da casca", async () => {
        const user = userEvent.setup();
        render(<DZ23ProgramShell />);

        await user.click(screen.getByRole("button", { name: "Buscar em tudo" }));
        await user.type(screen.getByPlaceholderText("Digite uma tela, ação ou caso"), "Conversa");
        await user.click(screen.getByRole("button", { name: "Conversa" }));

        expect(screen.getByRole("heading", { name: "Conversa", level: 2 })).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Enviar para a Sofia" })).toBeInTheDocument();
        expect(screen.getByText(/motor Mike/)).toBeInTheDocument();
    });

    it("aponta conexões de IA para a configuração real do motor sem prometer OAuth inexistente", async () => {
        const user = userEvent.setup();
        render(<DZ23ProgramShell />);

        await user.click(screen.getByRole("button", { name: "Buscar em tudo" }));
        await user.type(screen.getByPlaceholderText("Digite uma tela, ação ou caso"), "Conectar minha IA");
        await user.click(screen.getByRole("button", { name: "Conectar minha IA" }));

        expect(screen.getByRole("heading", { name: "Conectar minha IA", level: 2 })).toBeInTheDocument();
        expect(screen.getAllByRole("link", { name: "Gerenciar conexão" })).toHaveLength(3);
        expect(screen.getAllByRole("link", { name: "Gerenciar conexão" })[0]).toHaveAttribute("href", "/settings/byok");
        expect(screen.queryByRole("button", { name: "Conectar" })).not.toBeInTheDocument();
    });

    it("expõe os grupos principais da casca oficial sem declarar módulos indisponíveis como ativos", async () => {
        const user = userEvent.setup();
        render(<DZ23ProgramShell />);

        await user.click(screen.getByRole("button", { name: "Biblioteca" }));
        expect(screen.getByRole("heading", { name: "Biblioteca", level: 2 })).toBeInTheDocument();
        expect(screen.getByText("Em planejamento")).toBeInTheDocument();

        await user.click(screen.getByRole("button", { name: "Escritório" }));
        expect(screen.getByRole("heading", { name: "Escritório", level: 1 })).toBeInTheDocument();
        expect(screen.getByRole("heading", { name: "Prazos", level: 2 })).toBeInTheDocument();
        await user.click(screen.getByRole("tab", { name: "Agenda" }));
        expect(screen.getByRole("heading", { name: "Agenda", level: 2 })).toBeInTheDocument();
        expect(screen.getByText("Audiências")).toBeInTheDocument();
    });

    it("navega pelas subáreas de configurações sem aplicar alterações sensíveis", async () => {
        const user = userEvent.setup();
        render(<DZ23ProgramShell />);

        await user.click(screen.getByRole("button", { name: "Configurações" }));
        expect(screen.getByRole("heading", { name: "Configurações", level: 2 })).toBeInTheDocument();
        await user.click(screen.getByRole("button", { name: /Auditoria/ }));
        expect(screen.getByRole("heading", { name: "Auditoria", level: 3 })).toBeInTheDocument();
        expect(screen.getByText(/Nenhuma alteração sensível/)).toBeInTheDocument();
    });

    it("reabre um caso persistido pelo contrato de listagem", async () => {
        const user = userEvent.setup();
        listProjects.mockResolvedValue([{ id: "case-persisted-1", name: "Cliente salvo contra Parte salva" }]);
        render(<DZ23ProgramShell />);

        await user.click(await screen.findByRole("button", { name: "Casos" }));
        expect(await screen.findByRole("heading", { name: "Cliente salvo contra Parte salva" })).toBeInTheDocument();
        await user.click(screen.getByRole("button", { name: "Abrir caso" }));
        expect(screen.getByRole("heading", { name: "Caso criado por você" })).toBeInTheDocument();
        expect(listProjects).toHaveBeenCalledTimes(1);
    });

    it("limpa os autos anteriores antes de abrir outro caso", async () => {
        const user = userEvent.setup();
        listProjects.mockResolvedValue([
            { id: "case-a", name: "Caso A" },
            { id: "case-b", name: "Caso B" },
        ]);
        getProjectDirectoryLevel.mockImplementation(async (projectId: string) => ({
            documents: [{ id: `${projectId}-doc`, filename: `${projectId}.pdf`, status: "ready", page_count: 1, textless_page_count: 0, file_type: "pdf" }],
            folders: [],
            documentsHasMore: false,
        }));
        render(<DZ23ProgramShell />);

        await user.click(await screen.findByRole("button", { name: "Casos" }));
        await user.click(screen.getAllByRole("button", { name: "Abrir caso" })[0]);
        expect(await screen.findByText("case-a.pdf")).toBeInTheDocument();
        await user.click(screen.getByRole("button", { name: "Casos" }));
        await user.click(screen.getAllByRole("button", { name: "Abrir caso" })[1]);

        expect(await screen.findByText("case-b.pdf")).toBeInTheDocument();
        expect(screen.queryByText("case-a.pdf")).not.toBeInTheDocument();
    });

    it("expõe o carregamento dos autos para tecnologia assistiva", async () => {
        const user = userEvent.setup();
        listProjects.mockResolvedValue([{ id: "case-loading-1", name: "Caso carregando" }]);
        getProjectDirectoryLevel.mockImplementation(() => new Promise(() => undefined));
        render(<DZ23ProgramShell />);

        await user.click(await screen.findByRole("button", { name: "Casos" }));
        await user.click(screen.getByRole("button", { name: "Abrir caso" }));

        expect(screen.getByText("Carregando documentos…")).toBeInTheDocument();
        expect(document.querySelector(".dz23-case-panel")).toHaveAttribute("aria-busy", "true");
    });

    it("exibe os documentos devolvidos pelo diretório autorizado do caso", async () => {
        const user = userEvent.setup();
        listProjects.mockResolvedValue([{ id: "case-doc-1", name: "Caso com documento" }]);
        getProjectDirectoryLevel.mockResolvedValue({
            documents: [{ id: "doc-1", filename: "autos-sinteticos.pdf", status: "ready", page_count: 12, textless_page_count: 2, file_type: "pdf" }],
            folders: [],
            documentsHasMore: false,
        });
        render(<DZ23ProgramShell />);

        await user.click(await screen.findByRole("button", { name: "Casos" }));
        await user.click(screen.getByRole("button", { name: "Abrir caso" }));
        expect(await screen.findByText("autos-sinteticos.pdf")).toBeInTheDocument();
        expect(screen.getByText("Pronto para leitura")).toBeInTheDocument();
        expect(screen.getByText("12 página(s) · 2 sem texto · PDF")).toBeInTheDocument();
        expect(getProjectDirectoryLevel).toHaveBeenCalledWith("case-doc-1", { limit: 100 });
        await user.click(screen.getByRole("tab", { name: "Inventário" }));
        expect(screen.getByRole("heading", { name: "Inventário" })).toBeInTheDocument();
        expect(screen.getByRole("cell", { name: "Diretório autorizado do caso" })).toBeInTheDocument();
        expect(screen.getByText(/inventário completo/i)).toBeInTheDocument();
        await user.click(screen.getByRole("tab", { name: "Provas" }));
        expect(screen.getByRole("heading", { name: "Fontes para conferir" })).toBeInTheDocument();
        expect(await screen.findByText("Nenhuma citação foi retornada pelas conversas deste caso.")).toBeInTheDocument();
        await user.click(screen.getByRole("tab", { name: "Debate" }));
        expect(screen.getByRole("heading", { name: "Debate multi-IA" })).toBeInTheDocument();
    });

    it("exibe as pessoas autorizadas retornadas pelo motor no quadro do caso", async () => {
        const user = userEvent.setup();
        listProjects.mockResolvedValue([{ id: "case-access-1", name: "Caso com acesso" }]);
        getProjectPeople.mockResolvedValue({
            owner: { display_name: "Responsável do caso", role: "owner" },
            members: [{ email: "membro@example.test", display_name: "Membro autorizado", role: "editor" }],
        });
        render(<DZ23ProgramShell />);

        await user.click(await screen.findByRole("button", { name: "Casos" }));
        await user.click(screen.getByRole("button", { name: "Abrir caso" }));
        await user.click(screen.getByRole("tab", { name: "Quadro" }));

        expect(await screen.findByText("Responsável do caso · owner")).toBeInTheDocument();
        expect(screen.getByText("Membro autorizado")).toBeInTheDocument();
        expect(screen.getByText("editor")).toBeInTheDocument();
        expect(getProjectPeople).toHaveBeenCalledWith("case-access-1");
    });

    it("permite tentar novamente o quadro após falha de permissões", async () => {
        const user = userEvent.setup();
        listProjects.mockResolvedValue([{ id: "case-access-retry-1", name: "Caso acesso retry" }]);
        getProjectPeople
            .mockRejectedValueOnce(new Error("falha transitória"))
            .mockResolvedValueOnce({ owner: { display_name: "Responsável recuperado", role: "owner" }, members: [] });
        render(<DZ23ProgramShell />);

        await user.click(await screen.findByRole("button", { name: "Casos" }));
        await user.click(screen.getByRole("button", { name: "Abrir caso" }));
        await user.click(screen.getByRole("tab", { name: "Quadro" }));
        await user.click(await screen.findByRole("button", { name: "Tentar verificar novamente" }));

        expect(await screen.findByText("Responsável recuperado · owner")).toBeInTheDocument();
        expect(getProjectPeople).toHaveBeenCalledTimes(2);
    });

    it("carrega a próxima página do diretório quando o Mike sinaliza mais documentos", async () => {
        const user = userEvent.setup();
        listProjects.mockResolvedValue([{ id: "case-pages-1", name: "Caso paginado" }]);
        getProjectDirectoryLevel
            .mockResolvedValueOnce({ documents: [{ id: "doc-1", filename: "pagina-1.pdf", status: "ready", page_count: 1, textless_page_count: 0, file_type: "pdf" }], folders: [], documentsHasMore: true })
            .mockResolvedValueOnce({ documents: [{ id: "doc-2", filename: "pagina-2.pdf", status: "ready", page_count: 2, textless_page_count: 0, file_type: "pdf" }], folders: [], documentsHasMore: false });
        render(<DZ23ProgramShell />);

        await user.click(await screen.findByRole("button", { name: "Casos" }));
        await user.click(screen.getByRole("button", { name: "Abrir caso" }));
        expect(await screen.findByText("pagina-1.pdf")).toBeInTheDocument();
        await user.click(screen.getByRole("button", { name: "Carregar mais documentos" }));

        expect(await screen.findByText("pagina-2.pdf")).toBeInTheDocument();
        expect(getProjectDirectoryLevel).toHaveBeenLastCalledWith("case-pages-1", { limit: 100, offset: 1 });
    });

    it("expande o histórico real de versões de um documento", async () => {
        const user = userEvent.setup();
        listProjects.mockResolvedValue([{ id: "case-versions-1", name: "Caso com versões" }]);
        getProjectDirectoryLevel.mockResolvedValue({ documents: [{ id: "doc-version-1", filename: "contrato.pdf", status: "ready", page_count: 3, textless_page_count: 0, file_type: "pdf" }], folders: [], documentsHasMore: false });
        listDocumentVersions.mockResolvedValue({ current_version_id: "version-2", versions: [{ id: "version-1", version_number: 1, source: "upload", created_at: "2026-12-01T00:00:00Z", filename: "contrato.pdf" }, { id: "version-2", version_number: 2, source: "upload", created_at: "2026-12-02T00:00:00Z", filename: "contrato.pdf" }] });
        render(<DZ23ProgramShell />);

        await user.click(await screen.findByRole("button", { name: "Casos" }));
        await user.click(screen.getByRole("button", { name: "Abrir caso" }));
        await user.click(await screen.findByRole("button", { name: "Ver versões" }));

        expect(await screen.findByText(/Versão 2 · upload/)).toBeInTheDocument();
        expect(listDocumentVersions).toHaveBeenCalledWith("doc-version-1");
    });

    it("permite tentar novamente o histórico de versões após falha", async () => {
        const user = userEvent.setup();
        listProjects.mockResolvedValue([{ id: "case-versions-retry-1", name: "Caso versões retry" }]);
        getProjectDirectoryLevel.mockResolvedValue({ documents: [{ id: "doc-version-retry-1", filename: "contrato-retry.pdf", status: "ready", page_count: 3, textless_page_count: 0, file_type: "pdf" }], folders: [], documentsHasMore: false });
        listDocumentVersions
            .mockRejectedValueOnce(new Error("falha transitória"))
            .mockResolvedValueOnce({ current_version_id: "version-retry-1", versions: [{ id: "version-retry-1", version_number: 1, source: "upload", created_at: "2026-12-07T00:00:00Z", filename: "contrato-retry.pdf" }] });
        render(<DZ23ProgramShell />);

        await user.click(await screen.findByRole("button", { name: "Casos" }));
        await user.click(screen.getByRole("button", { name: "Abrir caso" }));
        await user.click(await screen.findByRole("button", { name: "Ver versões" }));
        await user.click(await screen.findByRole("button", { name: "Tentar novamente" }));

        expect(await screen.findByText(/Versão 1 · upload/)).toBeInTheDocument();
        expect(listDocumentVersions).toHaveBeenCalledTimes(2);
    });

    it("baixa o arquivo autorizado pelo contrato do Mike", async () => {
        const user = userEvent.setup();
        listProjects.mockResolvedValue([{ id: "case-download-1", name: "Caso com arquivo" }]);
        getProjectDirectoryLevel.mockResolvedValue({ documents: [{ id: "doc-download-1", filename: "autos.pdf", status: "ready", page_count: 4, textless_page_count: 0, file_type: "pdf" }], folders: [], documentsHasMore: false });
        render(<DZ23ProgramShell />);

        await user.click(await screen.findByRole("button", { name: "Casos" }));
        await user.click(screen.getByRole("button", { name: "Abrir caso" }));
        await user.click(await screen.findByRole("button", { name: "Baixar arquivo" }));

        expect(downloadDocumentFile).toHaveBeenCalledWith("doc-download-1", undefined, "autos.pdf");
    });

    it("lê a memória autorizada vinculada ao caso", async () => {
        const user = userEvent.setup();
        listProjects.mockResolvedValue([{ id: "case-memory-1", name: "Caso com memória" }]);
        getProjectMemory.mockResolvedValue({ enabled: true, content: "Fato autorizado do caso.", revision: 3, hash: "hash", updated_at: "2026-12-04T00:00:00Z", updated_by: "actor", source: "manual", status: "idle" });
        render(<DZ23ProgramShell />);

        await user.click(await screen.findByRole("button", { name: "Casos" }));
        await user.click(screen.getByRole("button", { name: "Abrir caso" }));
        await user.click(await screen.findByRole("tab", { name: "Memória" }));

        expect(await screen.findByText("Fato autorizado do caso.")).toBeInTheDocument();
        expect(screen.getByText(/Revisão 3 · origem manual/)).toBeInTheDocument();
        expect(getProjectMemory).toHaveBeenCalledWith("case-memory-1");
    });

    it("permite tentar novamente a memória após falha transitória", async () => {
        const user = userEvent.setup();
        listProjects.mockResolvedValue([{ id: "case-memory-retry-1", name: "Caso memória retry" }]);
        getProjectMemory
            .mockRejectedValueOnce(new Error("falha transitória"))
            .mockResolvedValueOnce({ enabled: true, content: "Memória recuperada.", revision: 1, hash: "hash", updated_at: null, updated_by: null, source: "manual", status: "idle" });
        render(<DZ23ProgramShell />);

        await user.click(await screen.findByRole("button", { name: "Casos" }));
        await user.click(screen.getByRole("button", { name: "Abrir caso" }));
        await user.click(screen.getByRole("tab", { name: "Memória" }));
        await user.click(await screen.findByRole("button", { name: "Tentar carregar memória novamente" }));

        expect(await screen.findByText("Memória recuperada.")).toBeInTheDocument();
        expect(getProjectMemory).toHaveBeenCalledTimes(2);
    });

    it("lista conversas persistidas do caso no debate sem inventar argumentos", async () => {
        const user = userEvent.setup();
        listProjects.mockResolvedValue([{ id: "case-debate-1", name: "Caso com debate" }]);
        listProjectChats.mockResolvedValue([{ id: "chat-debate-1", title: "Análise inicial", updated_at: "2026-12-05T00:00:00Z" }]);
        render(<DZ23ProgramShell />);

        await user.click(await screen.findByRole("button", { name: "Casos" }));
        await user.click(screen.getByRole("button", { name: "Abrir caso" }));
        await user.click(await screen.findByRole("tab", { name: "Debate" }));

        expect(await screen.findByText("Análise inicial")).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Abrir conversa" })).toHaveAttribute("href", "/assistant/chat/chat-debate-1");
        expect(listProjectChats).toHaveBeenCalledWith("case-debate-1");
        expect(screen.getByText(/não inventa uma sala de debate/i)).toBeInTheDocument();
    });

    it("permite tentar novamente o debate após falha transitória", async () => {
        const user = userEvent.setup();
        listProjects.mockResolvedValue([{ id: "case-debate-retry-1", name: "Caso debate retry" }]);
        listProjectChats
            .mockRejectedValueOnce(new Error("falha transitória"))
            .mockResolvedValueOnce([{ id: "chat-debate-retry-1", title: "Debate recuperado" }]);
        render(<DZ23ProgramShell />);

        await user.click(await screen.findByRole("button", { name: "Casos" }));
        await user.click(screen.getByRole("button", { name: "Abrir caso" }));
        await user.click(await screen.findByRole("tab", { name: "Debate" }));
        await user.click(await screen.findByRole("button", { name: "Tentar carregar conversas novamente" }));

        expect(await screen.findByText("Debate recuperado")).toBeInTheDocument();
        expect(listProjectChats).toHaveBeenCalledTimes(2);
    });

    it("reúne materiais reais nos ângulos sem criar conclusão jurídica", async () => {
        const user = userEvent.setup();
        listProjects.mockResolvedValue([{ id: "case-angles-1", name: "Caso para comparar" }]);
        listProjectChats.mockResolvedValue([{ id: "chat-angle-1", title: "Conversas do caso", updated_at: "2026-12-06T00:00:00Z" }]);
        listTabularReviews.mockResolvedValue([{ id: "review-angle-1", title: "Quadro comparativo", is_complete: true, updated_at: "2026-12-06T00:00:00Z" }]);
        render(<DZ23ProgramShell />);

        await user.click(await screen.findByRole("button", { name: "Casos" }));
        await user.click(screen.getByRole("button", { name: "Abrir caso" }));
        await user.click(await screen.findByRole("tab", { name: "Ângulos" }));

        expect(await screen.findByRole("heading", { name: "Materiais para análise" })).toBeInTheDocument();
        expect(screen.getByText("Conversas do caso")).toBeInTheDocument();
        expect(screen.getByText("Quadro comparativo")).toBeInTheDocument();
        expect(screen.getByText(/não escolhe tese nem apresenta conclusão automática/i)).toBeInTheDocument();
    });

    it("informa falha ao carregar revisões nos ângulos sem apagar as conversas", async () => {
        const user = userEvent.setup();
        listProjects.mockResolvedValue([{ id: "case-angles-error-1", name: "Caso com falha" }]);
        listProjectChats.mockResolvedValue([{ id: "chat-angle-error-1", title: "Conversa disponível" }]);
        listTabularReviews.mockRejectedValue(new Error("indisponível"));
        render(<DZ23ProgramShell />);

        await user.click(await screen.findByRole("button", { name: "Casos" }));
        await user.click(screen.getByRole("button", { name: "Abrir caso" }));
        await user.click(await screen.findByRole("tab", { name: "Ângulos" }));

        expect(await screen.findByText("Conversa disponível")).toBeInTheDocument();
        expect(await screen.findByText(/não foi possível carregar as revisões deste caso/i)).toBeInTheDocument();
    });

    it("permite tentar novamente as conversas dos ângulos após uma falha", async () => {
        const user = userEvent.setup();
        listProjects.mockResolvedValue([{ id: "case-angles-retry-1", name: "Caso para tentar" }]);
        listProjectChats
            .mockRejectedValueOnce(new Error("falha transitória"))
            .mockResolvedValueOnce([{ id: "chat-angle-retry-1", title: "Conversa recuperada" }]);
        render(<DZ23ProgramShell />);

        await user.click(await screen.findByRole("button", { name: "Casos" }));
        await user.click(screen.getByRole("button", { name: "Abrir caso" }));
        await user.click(await screen.findByRole("tab", { name: "Ângulos" }));
        await user.click(await screen.findByRole("button", { name: "Tentar carregar conversas novamente" }));

        expect(await screen.findByText("Conversa recuperada")).toBeInTheDocument();
        expect(listProjectChats).toHaveBeenCalledTimes(2);
    });

    it("atualiza os estados dos autos pelo contrato de status do Mike", async () => {
        const user = userEvent.setup();
        listProjects.mockResolvedValue([{ id: "case-status-1", name: "Caso com status" }]);
        getProjectDirectoryLevel.mockResolvedValue({ documents: [{ id: "doc-status-1", filename: "peticao.pdf", status: "pending", page_count: null, textless_page_count: null, file_type: "pdf" }], folders: [], documentsHasMore: false });
        getDocumentStatuses.mockResolvedValue([{ id: "doc-status-1", filename: "peticao.pdf", status: "ready", page_count: 7, textless_page_count: 1, file_type: "pdf" }]);
        render(<DZ23ProgramShell />);

        await user.click(await screen.findByRole("button", { name: "Casos" }));
        await user.click(screen.getByRole("button", { name: "Abrir caso" }));
        expect(await screen.findByText("Na fila de leitura")).toBeInTheDocument();
        await user.click(screen.getByRole("button", { name: "Atualizar estados" }));

        expect(await screen.findByText("Pronto para leitura")).toBeInTheDocument();
        expect(screen.getByText(/7 página\(s\) · 1 sem texto/)).toBeInTheDocument();
        expect(getDocumentStatuses).toHaveBeenCalledWith(["doc-status-1"]);
    });

    it("lista citações persistidas para conferência sem tratá-las como prova", async () => {
        const user = userEvent.setup();
        listProjects.mockResolvedValue([{ id: "case-evidence-1", name: "Caso com fontes" }]);
        listProjectChats.mockResolvedValue([{ id: "chat-evidence-1", title: "Análise das fontes" }]);
        getChat.mockResolvedValue({ chat: { id: "chat-evidence-1" }, messages: [{ role: "assistant", content: "Resumo", citations: [{ filename: "autos.pdf", page: 4, quote: "Trecho retornado para conferência." }] }] });
        render(<DZ23ProgramShell />);

        await user.click(await screen.findByRole("button", { name: "Casos" }));
        await user.click(screen.getByRole("button", { name: "Abrir caso" }));
        await user.click(await screen.findByRole("tab", { name: "Provas" }));

        expect(await screen.findByText("autos.pdf · fls. 4")).toBeInTheDocument();
        expect(screen.getByText("Trecho retornado para conferência.")).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Conferir conversa" })).toHaveAttribute("href", "/assistant/chat/chat-evidence-1");
        expect(screen.getByText(/não é prova confirmada/i)).toBeInTheDocument();
        expect(getChat).toHaveBeenCalledWith("chat-evidence-1");
    });

    it("permite tentar novamente as fontes após falha transitória", async () => {
        const user = userEvent.setup();
        listProjects.mockResolvedValue([{ id: "case-evidence-retry-1", name: "Caso fontes retry" }]);
        listProjectChats
            .mockRejectedValueOnce(new Error("falha transitória"))
            .mockResolvedValueOnce([{ id: "chat-evidence-retry-1", title: "Fontes recuperadas" }]);
        getChat.mockResolvedValue({ chat: { id: "chat-evidence-retry-1" }, messages: [{ role: "assistant", content: "Resumo", citations: [{ filename: "fonte-retry.pdf", page: 2, quote: "Fonte carregada novamente." }] }] });
        render(<DZ23ProgramShell />);

        await user.click(await screen.findByRole("button", { name: "Casos" }));
        await user.click(screen.getByRole("button", { name: "Abrir caso" }));
        await user.click(await screen.findByRole("tab", { name: "Provas" }));
        await user.click(await screen.findByRole("button", { name: "Tentar carregar fontes novamente" }));

        expect(await screen.findByText("fonte-retry.pdf · fls. 2")).toBeInTheDocument();
        expect(listProjectChats).toHaveBeenCalledTimes(2);
    });

    it("lista as revisões tabulares reais vinculadas ao caso", async () => {
        const user = userEvent.setup();
        listProjects.mockResolvedValue([{ id: "case-table-1", name: "Caso com tabela" }]);
        listTabularReviews.mockResolvedValue([{ id: "review-1", title: "Comparação de contratos", is_complete: true, updated_at: "2026-12-03T00:00:00Z" }]);
        render(<DZ23ProgramShell />);

        await user.click(await screen.findByRole("button", { name: "Casos" }));
        await user.click(screen.getByRole("button", { name: "Abrir caso" }));
        await user.click(screen.getByRole("tab", { name: "Tabela" }));

        expect(await screen.findByText("Comparação de contratos")).toBeInTheDocument();
        expect(screen.getByText(/Concluída/)).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Abrir revisão" })).toHaveAttribute("href", "/tabular-reviews/review-1");
        expect(listTabularReviews).toHaveBeenCalledWith("case-table-1", { limit: 20, includeStatus: true });
    });

    it("permite tentar novamente o catálogo de revisões tabulares", async () => {
        const user = userEvent.setup();
        listProjects.mockResolvedValue([{ id: "case-table-retry-1", name: "Caso tabela retry" }]);
        listTabularReviews
            .mockRejectedValueOnce(new Error("falha transitória"))
            .mockResolvedValueOnce([{ id: "review-retry-1", title: "Revisão recuperada", is_complete: true, updated_at: "2026-12-07T00:00:00Z" }]);
        render(<DZ23ProgramShell />);

        await user.click(await screen.findByRole("button", { name: "Casos" }));
        await user.click(screen.getByRole("button", { name: "Abrir caso" }));
        await user.click(screen.getByRole("tab", { name: "Tabela" }));
        await user.click(await screen.findByRole("button", { name: "Tentar carregar revisões novamente" }));

        expect(await screen.findByText("Revisão recuperada")).toBeInTheDocument();
        expect(listTabularReviews).toHaveBeenCalledTimes(2);
    });
});
