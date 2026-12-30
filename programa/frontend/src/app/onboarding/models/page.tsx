"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { OnboardingShell } from "@/app/components/auth/OnboardingShell";
import { WarningPopup } from "@/app/components/popups/WarningPopup";
import { MODEL_API_KEY_FIELDS } from "@/app/components/settings/modelProviders";
import { PersonalProviderKeys } from "@/app/components/settings/PersonalProviderKeys";
import { FullScreenLoader } from "@/app/components/shared/FullScreenLoader";
import { useAuth } from "@/app/contexts/AuthContext";
import { useUserProfile } from "@/app/contexts/UserProfileContext";
import {
    PERSONAL_WORKSPACE,
    readStoredWorkspace,
} from "@/app/contexts/WorkspaceContext";
import { apiKeyStateFromStatus } from "@/app/lib/apiKeyState";
import { getOrgApiKeys, listOrgs, type ApiKeyState } from "@/app/lib/mikeApi";
import { PillButtonUI } from "@mike/ui";
import { onboardingStepLabel, useInvitationsStep } from "@/app/onboarding/invitationsStep";

export default function OnboardingModelsPage() {
    const router = useRouter();
    const { user, authLoading } = useAuth();
    const { profile, loading } = useUserProfile();

    useEffect(() => {
        if (!authLoading && !user) router.replace("/login");
    }, [authLoading, router, user]);

    if (authLoading || loading || !user || !profile) {
        return <FullScreenLoader />;
    }

    return <ModelStep key={user.id} userId={user.id} />;
}

type KeySource = "user" | "org" | "env" | null;

/** Whether any model provider can run on the given keys, from the named source. */
function hasUsableProvider(
    keys: ApiKeyState | undefined,
    source?: Exclude<KeySource, null>,
): boolean {
    if (!keys) return false;
    return MODEL_API_KEY_FIELDS.some((field) => {
        const state = keys[field.provider];
        return (
            !!state?.configured &&
            state.enabled !== false &&
            (source === undefined || state.source === source)
        );
    });
}

/**
 * The organization the person accepted an invitation to in the previous
 * step, and whether it already has models to run on. Onboarding runs
 * outside the app's WorkspaceProvider, so the stored workspace is read and
 * resolved here. Null until known, or when there is nothing to say.
 */
function useJoinedOrganization(userId: string) {
    const [joined, setJoined] = useState<{
        name: string;
        hasModels: boolean;
    } | null>(null);

    useEffect(() => {
        const orgId = readStoredWorkspace(userId);
        if (orgId === PERSONAL_WORKSPACE) return;
        let cancelled = false;
        void Promise.all([listOrgs(), getOrgApiKeys(orgId)]).then(
            ([orgs, keys]) => {
                if (cancelled) return;
                const org = orgs.find((candidate) => candidate.id === orgId);
                if (!org) return;
                setJoined({
                    name: org.name,
                    hasModels: hasUsableProvider(
                        apiKeyStateFromStatus(keys.effective),
                    ),
                });
            },
            () => {
                // Unknown is not "no models": the step keeps its general
                // wording and the server still decides what may run.
            },
        );
        return () => {
            cancelled = true;
        };
    }, [userId]);

    return joined;
}

function stepDescription(
    keys: ApiKeyState | undefined,
    joined: { name: string; hasModels: boolean } | null,
): string {
    if (joined?.hasModels) {
        return `Você entrou em ${joined.name}, e os modelos estão disponíveis nesse espaço de trabalho. Você já pode concluir. As chaves adicionadas aqui são usadas somente no seu espaço de trabalho pessoal.`;
    }
    if (hasUsableProvider(keys, "user")) {
        return "Sua chave foi salva. Adicione mais provedores agora ou altere-os depois em Configurações.";
    }
    if (hasUsableProvider(keys, "env")) {
        return "Esta implantação já fornece modelos, então você pode concluir agora. Uma chave adicionada aqui substitui a chave da implantação no seu espaço de trabalho pessoal.";
    }
    return "Adicione uma chave de API de pelo menos um provedor para começar a usar o DZ23 Jurídico.IA no seu espaço de trabalho pessoal. Você poderá adicionar ou alterar chaves depois em Configurações.";
}

function ModelStep({ userId }: { userId: string }) {
    const router = useRouter();
    const { profile, completeOnboarding } = useUserProfile();
    const joined = useJoinedOrganization(userId);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(false);
    // Back skips the invitations step when there were none to answer.
    const { stepCount, invitationsStepOr } = useInvitationsStep(userId);
    // The latest press says where the person wants to go. A Back still
    // waiting to learn whether there is an invitations step is dropped once
    // Finish starts (or Back is pressed again), so its late answer cannot
    // take them off the step while setup is finishing.
    const latestPress = useRef(0);

    async function back() {
        const press = ++latestPress.current;
        const path = await invitationsStepOr("/onboarding/practice");
        if (path && press === latestPress.current) router.push(path);
    }

    async function finish() {
        if (submitting) return;
        latestPress.current += 1;
        setSubmitting(true);
        setError(false);
        const saved = await completeOnboarding();
        if (saved) {
            router.replace("/assistant");
        } else {
            setError(true);
            setSubmitting(false);
        }
    }

    return (
        <OnboardingShell
            step={onboardingStepLabel(stepCount ?? 4, stepCount)}
            title="Conecte um modelo"
            description={stepDescription(profile?.apiKeys, joined)}
        >
            <PersonalProviderKeys variant="step" />
            <WarningPopup
                open={error}
                onClose={() => setError(false)}
                title="Não foi possível concluir a configuração"
                message="Tente novamente."
            />
            <div className="flex items-center justify-between gap-3 pt-6">
                <PillButtonUI
                    type="button"
                    tone="white"
                    size="normal"
                    disabled={submitting}
                    onClick={() => void back()}
                >
                    Voltar
                </PillButtonUI>
                <PillButtonUI
                    type="button"
                    tone="black"
                    size="normal"
                    disabled={submitting}
                    onClick={() => void finish()}
                >
                    {submitting ? "Concluindo..." : "Concluir"}
                </PillButtonUI>
            </div>
        </OnboardingShell>
    );
}
