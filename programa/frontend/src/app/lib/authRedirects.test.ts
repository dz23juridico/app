import { afterEach, describe, expect, it, vi } from "vitest";
import {
    authErrorDescription,
    safeAuthNext,
} from "./authRedirects";

afterEach(() => {
    vi.unstubAllGlobals();
});

describe("safeAuthNext", () => {
    it("allows known internal destinations with query parameters", () => {
        expect(safeAuthNext("/settings?emailChange=processed")).toBe(
            "/settings?emailChange=processed",
        );
        expect(safeAuthNext("/reset-password")).toBe("/reset-password");
        expect(safeAuthNext("/onboarding/profile")).toBe("/onboarding/profile");
        expect(safeAuthNext("/onboarding/invitations")).toBe("/onboarding/invitations");
    });

    it.each([
        "assistant",
        "https://evil.example",
        "//evil.example/path",
        "/unknown",
        "/settings\\evil",
        "/settings\n/assistant",
    ])("rejects unsafe destination %s", (candidate) => {
        expect(safeAuthNext(candidate)).toBe("/assistant");
    });

    it("uses a caller-provided fallback when no destination is supplied", () => {
        expect(safeAuthNext(undefined, "/login")).toBe("/login");
    });
});

describe("authErrorDescription", () => {
    it("reads provider errors from query parameters or implicit-flow hashes", () => {
        expect(
            authErrorDescription("?error_description=Expired+link", ""),
        ).toBe("Este link de confirmação é inválido ou expirou.");
        expect(
            authErrorDescription("", "#error=access_denied"),
        ).toBe("A autenticação foi cancelada ou negada.");
        expect(authErrorDescription("?error=query_error", "")).toBe(
            "Não foi possível concluir a autenticação. Tente novamente.",
        );
        expect(
            authErrorDescription("", "#error_description=Invalid+request"),
        ).toBe("Este link de confirmação é inválido ou expirou.");
        expect(authErrorDescription("", "")).toBeNull();
    });
});
