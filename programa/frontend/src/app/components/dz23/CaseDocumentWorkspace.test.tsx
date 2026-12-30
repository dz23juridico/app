import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { CaseDocumentWorkspace } from "./CaseDocumentWorkspace";

const mocks = vi.hoisted(() => ({ getProjectDirectoryLevel: vi.fn(), downloadDocumentFile: vi.fn() }));
vi.mock("@/app/lib/mikeApi", () => ({ getProjectDirectoryLevel: mocks.getProjectDirectoryLevel }));
vi.mock("@/app/lib/downloadDocument", () => ({ downloadDocumentFile: mocks.downloadDocumentFile }));

describe("CaseDocumentWorkspace", () => {
    beforeEach(() => {
        mocks.getProjectDirectoryLevel.mockReset();
        mocks.downloadDocumentFile.mockReset();
    });

    it("carrega somente os documentos retornados para o caso", async () => {
        mocks.getProjectDirectoryLevel.mockResolvedValue({ documents: [{ id: "doc-1", project_id: "case-1", filename: "autos.pdf", file_type: "pdf", status: "ready", page_count: 12 }], folders: [], documentsHasMore: false });
        render(<CaseDocumentWorkspace caseId="case-1" />);
        expect(screen.getByRole("status")).toHaveTextContent("Carregando");
        expect(await screen.findByText("autos.pdf")).toBeInTheDocument();
        expect(mocks.getProjectDirectoryLevel).toHaveBeenCalledWith("case-1", expect.objectContaining({ limit: 100, signal: expect.any(AbortSignal) }));
        expect(screen.getByText("Caso case-1")).toBeInTheDocument();
    });

    it("mostra estado vazio e permite tentar novamente no erro", async () => {
        mocks.getProjectDirectoryLevel.mockRejectedValueOnce(new Error("offline"));
        render(<CaseDocumentWorkspace caseId="case-2" />);
        expect(await screen.findByRole("alert")).toHaveTextContent("Não foi possível carregar");
        mocks.getProjectDirectoryLevel.mockResolvedValueOnce({ documents: [], folders: [], documentsHasMore: false });
        await userEvent.click(screen.getByRole("button", { name: /Tentar novamente/ }));
        expect(await screen.findByText("Nenhum documento encontrado")).toBeInTheDocument();
    });

    it("usa o download autorizado do documento", async () => {
        mocks.getProjectDirectoryLevel.mockResolvedValue({ documents: [{ id: "doc-3", project_id: "case-3", filename: "prova.pdf", file_type: "pdf", status: "ready", page_count: 2 }], folders: [], documentsHasMore: false });
        render(<CaseDocumentWorkspace caseId="case-3" />);
        await screen.findByText("prova.pdf");
        await userEvent.click(screen.getByRole("button", { name: "Abrir prova.pdf" }));
        await waitFor(() => expect(mocks.downloadDocumentFile).toHaveBeenCalledWith("doc-3", undefined, "prova.pdf"));
    });
});
