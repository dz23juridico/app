"use client";

import { useState } from "react";

export type OfficeDemoScreen = "agenda" | "publicacoes" | "clientes" | "financeiro";

type OfficeDemoScreensProps = {
    initialScreen?: OfficeDemoScreen;
};

const screens: Array<{ id: OfficeDemoScreen; label: string }> = [
    { id: "agenda", label: "Agenda" },
    { id: "publicacoes", label: "Publicações" },
    { id: "clientes", label: "Clientes" },
    { id: "financeiro", label: "Financeiro" },
];

const agendaRows = [
    ["09/03", "9h", "Cliente nova"],
    ["17/03", "14h", "Reunião"],
    ["24/03", "10h", "Audiência de Lúcia Nunes"],
] as const;

const publicationRows = [
    ["10/03", "Rita Campos", "Intimação para manifestação", "Conferir prazo"],
    ["09/03", "Lúcia Nunes", "Audiência marcada", "Ver agenda"],
] as const;

const clientRows = [
    ["Helena Duarte", "1 em andamento", "Sem conflito"],
    ["Carlos Mota", "1 em andamento", "Sem conflito"],
    ["Loja Modelo Ltda.", "Consulta inicial", "Conferir"],
] as const;

const financialRows = [
    ["Rita Campos", "Honorários, 2 de 4", "15/03/2027", "R$ 900,00"],
    ["Carlos Mota", "Honorários, 1 de 6", "20/03/2027", "R$ 1.500,00"],
] as const;

function DataTable({
    caption,
    headers,
    rows,
}: {
    caption: string;
    headers: readonly string[];
    rows: readonly (readonly string[])[];
}) {
    return (
        <div className="overflow-x-auto rounded-lg border border-[#d3dae1] bg-white">
            <table className="min-w-full border-collapse text-left text-sm text-[#1b2b3a]">
                <caption className="sr-only">{caption}</caption>
                <thead className="bg-[#f4f6f8] text-xs font-semibold uppercase tracking-wide text-[#51606e]">
                    <tr>
                        {headers.map((header) => (
                            <th className="whitespace-nowrap border-b border-[#d3dae1] px-4 py-3" key={header} scope="col">
                                {header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row) => (
                        <tr className="border-b border-[#e5e9ed] last:border-b-0" key={row.join("-")}>
                            {row.map((cell, index) => (
                                <td className={`px-4 py-3 align-middle ${index === 0 ? "font-semibold text-[#10263a]" : ""}`} key={`${cell}-${index}`}>
                                    {cell}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function ScreenHeading({ title, description, action }: { title: string; description?: string; action?: string }) {
    return (
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div>
                <p className="mb-1 text-[11px] font-extrabold tracking-[0.16em] text-[#4b28f0]">ESCRITÓRIO · DEMONSTRAÇÃO</p>
                <h2 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-[#10263a]">{title}</h2>
                {description ? <p className="mt-2 max-w-2xl text-sm leading-6 text-[#51606e]">{description}</p> : null}
            </div>
            {action ? <span className="rounded border border-[#d3dae1] bg-white px-3 py-2 text-sm font-semibold text-[#51606e]">{action}</span> : null}
        </div>
    );
}

function AgendaScreen() {
    return (
        <section aria-label="Agenda">
            <ScreenHeading action="Março de 2027" title="Agenda" />
            <DataTable caption="Compromissos de março de 2027" headers={["Dia", "Hora", "Compromisso"]} rows={agendaRows} />
            <p className="mt-3 text-xs leading-5 text-[#647487]">Demonstração local. Datas e compromissos são dados inventados para a prévia.</p>
        </section>
    );
}

function PublicationsScreen() {
    return (
        <section aria-label="Publicações e andamentos">
            <ScreenHeading description="Diário de Justiça Eletrônico e DataJud. Confira sempre no diário oficial." title="Publicações e andamentos" />
            <DataTable caption="Publicações e próximos passos" headers={["Data", "Caso", "O que saiu", "Próximo passo"]} rows={publicationRows} />
            <p className="mt-3 text-xs leading-5 text-[#647487]">Nenhuma publicação é confirmada automaticamente nesta demonstração.</p>
        </section>
    );
}

function ClientsScreen() {
    return (
        <section aria-label="Clientes">
            <ScreenHeading title="Clientes" />
            <DataTable caption="Clientes do escritório" headers={["Cliente", "Casos", "Conflito de interesses"]} rows={clientRows} />
            <div className="mt-4 rounded-lg border-l-4 border-[#4b28f0] bg-[#eeecff] px-4 py-3 text-sm leading-6 text-[#10263a]">
                A consulta de conflito precisa ser conferida pelo escritório. Esta tela não substitui a análise humana.
            </div>
        </section>
    );
}

function FinanceScreen() {
    return (
        <section aria-label="Financeiro">
            <ScreenHeading description="Quem cuida do financeiro não vê os autos nem a estratégia." title="Financeiro" />
            <div className="mb-5 grid gap-3 sm:grid-cols-3">
                {[
                    ["R$ 2.400,00", "a receber em março"],
                    ["R$ 1.350,00", "recebidos em março"],
                    ["R$ 255,00", "custas a pagar"],
                ].map(([value, label]) => (
                    <div className="rounded-lg border border-[#d3dae1] bg-white p-4" key={label}>
                        <strong className="block text-2xl font-semibold tracking-tight text-[#10263a]">{value}</strong>
                        <span className="mt-1 block text-xs text-[#647487]">{label}</span>
                    </div>
                ))}
            </div>
            <DataTable caption="Honorários previstos" headers={["Cliente", "Combinado", "Vence", "Valor"]} rows={financialRows} />
        </section>
    );
}

export function OfficeDemoScreens({ initialScreen = "agenda" }: OfficeDemoScreensProps) {
    const [activeScreen, setActiveScreen] = useState<OfficeDemoScreen>(initialScreen);

    return (
        <div className="w-full bg-[#f4f6f8] p-4 text-[#10263a] sm:p-6" data-demo="office" data-testid="office-demo-screens">
            <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-xl border border-[#d3dae1] bg-[#f4f6f8] shadow-[0_8px_24px_rgb(16_38_58_/_5%)]">
                <header className="border-b border-[#d3dae1] bg-white px-5 py-4 sm:px-7">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <p className="text-[10px] font-extrabold tracking-[0.16em] text-[#4b28f0]">DZ23 JURÍDICO.IA</p>
                            <h1 className="mt-1 text-lg font-semibold tracking-tight text-[#10263a]">Demonstração do escritório</h1>
                        </div>
                        <span className="rounded-full bg-[#fff2c2] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#7a5a00]">dados inventados</span>
                    </div>
                    <nav aria-label="Telas de demonstração do escritório" className="mt-4 flex gap-1 overflow-x-auto" role="tablist">
                        {screens.map((screen) => (
                            <button
                                aria-controls={`office-panel-${screen.id}`}
                                aria-selected={activeScreen === screen.id}
                                className={`min-h-11 whitespace-nowrap rounded-md px-3 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-[#4b28f0] focus:ring-offset-2 ${activeScreen === screen.id ? "bg-[#edeafd] text-[#4b28f0]" : "text-[#647487] hover:bg-[#f4f6f8] hover:text-[#10263a]"}`}
                                key={screen.id}
                                onClick={() => setActiveScreen(screen.id)}
                                role="tab"
                                type="button"
                            >
                                {screen.label}
                            </button>
                        ))}
                    </nav>
                </header>

                <main className="min-h-[360px] bg-[#f4f6f8] px-5 py-6 sm:px-7" id={`office-panel-${activeScreen}`} role="tabpanel" tabIndex={0}>
                    {activeScreen === "agenda" ? <AgendaScreen /> : null}
                    {activeScreen === "publicacoes" ? <PublicationsScreen /> : null}
                    {activeScreen === "clientes" ? <ClientsScreen /> : null}
                    {activeScreen === "financeiro" ? <FinanceScreen /> : null}
                </main>

                <footer className="border-t border-[#d3dae1] bg-white px-5 py-3 text-xs text-[#647487] sm:px-7">
                    Prévia isolada · sem conexão com dados reais, APIs ou serviços externos.
                </footer>
            </div>
        </div>
    );
}

