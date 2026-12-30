"use client";

import { useState } from "react";
import {
    BriefcaseBusiness,
    CheckCircle2,
    CircleAlert,
    FileText,
    Gavel,
    HeartHandshake,
    Landmark,
    LockKeyhole,
    Scale,
    ShieldCheck,
    UsersRound,
} from "lucide-react";

type LegalArea = {
    id: string;
    name: string;
    shortName: string;
    description: string;
    status: "Piloto" | "Planejada";
    accent: string;
    icon: typeof Scale;
    focus: string[];
    deliverables: string[];
    safeguards: string[];
};

const legalAreas: LegalArea[] = [
    {
        id: "consumidor",
        name: "Consumidor e juizado",
        shortName: "Consumidor",
        description: "Organize fatos, documentos e pedidos de relações de consumo em um fluxo simples de conferência.",
        status: "Piloto",
        accent: "#4b28f0",
        icon: HeartHandshake,
        focus: ["Linha do tempo da contratação", "Falha do serviço e danos", "Pedidos e documentos faltantes"],
        deliverables: ["Resumo do caso", "Matriz de fatos e provas", "Minuta para revisão"],
        safeguards: ["Cada fato traz sua origem", "A peça permanece em revisão humana"],
    },
    {
        id: "trabalhista",
        name: "Trabalhista",
        shortName: "Trabalhista",
        description: "Demonstração de vínculos, jornada, verbas e perícias para preparar a conferência do advogado.",
        status: "Planejada",
        accent: "#0f766e",
        icon: UsersRound,
        focus: ["Vínculo e período trabalhado", "Jornada e intervalos", "Verbas e perícia"],
        deliverables: ["Quadro de verbas", "Cronologia contratual", "Pontos para perícia"],
        safeguards: ["Cálculos não são decisão", "Fontes e premissas ficam visíveis"],
    },
    {
        id: "criminalista",
        name: "Criminalista",
        shortName: "Criminal",
        description: "Visão demonstrativa para inquérito e processo criminal, com atenção reforçada ao sigilo e às provas.",
        status: "Planejada",
        accent: "#b42318",
        icon: Gavel,
        focus: ["Atos e fases processuais", "Provas e cadeia de custódia", "Contradições e nulidades"],
        deliverables: ["Mapa do inquérito", "Matriz de provas", "Pontos para revisão da defesa"],
        safeguards: ["Sigilo reforçado e acesso por perfil", "Nenhuma conclusão automática sobre culpa"],
    },
    {
        id: "familia",
        name: "Família e sucessões",
        shortName: "Família",
        description: "Separe vínculos, patrimônio e documentos sensíveis para uma leitura cuidadosa do caso.",
        status: "Planejada",
        accent: "#9a3412",
        icon: UsersRound,
        focus: ["Partes e vínculos familiares", "Patrimônio e obrigações", "Documentos sensíveis"],
        deliverables: ["Mapa de vínculos", "Inventário documental", "Questões para entrevista"],
        safeguards: ["Minimização de dados pessoais", "Itens sensíveis exigem conferência"],
    },
    {
        id: "tributario",
        name: "Tributário",
        shortName: "Tributário",
        description: "Organize autos fiscais, obrigações e teses com as premissas separadas dos fatos documentados.",
        status: "Planejada",
        accent: "#1d4ed8",
        icon: Landmark,
        focus: ["Auto e período de apuração", "Obrigações e documentos", "Teses e pontos controvertidos"],
        deliverables: ["Linha do tempo fiscal", "Quadro de obrigações", "Roteiro de conferência"],
        safeguards: ["Legislação precisa de fonte validada", "A análise não substitui parecer"],
    },
    {
        id: "empresarial",
        name: "Empresarial e contratos",
        shortName: "Empresarial",
        description: "Compare documentos societários e contratuais, destacando obrigações, riscos e alçadas.",
        status: "Planejada",
        accent: "#6b21a8",
        icon: BriefcaseBusiness,
        focus: ["Contratos e versões", "Governança e alçadas", "Riscos e obrigações"],
        deliverables: ["Comparação de versões", "Mapa de obrigações", "Lista de pontos para negociação"],
        safeguards: ["Alterações são sugestões", "A versão final depende de aprovação"],
    },
];

function AreaStatus({ status }: { status: LegalArea["status"] }) {
    return <span className={status === "Piloto" ? "dz23-planning" : "dz23-planning"}>{status}</span>;
}

export function LegalAreasDemoScreens() {
    const [selectedId, setSelectedId] = useState(legalAreas[0].id);
    const selected = legalAreas.find((area) => area.id === selectedId) ?? legalAreas[0];
    const AreaIcon = selected.icon;

    return (
        <section className="dz23-stack" aria-labelledby="legal-areas-demo-title">
            <div className="dz23-page-heading">
                <div>
                    <p className="dz23-kicker">DEMONSTRAÇÃO · DADOS INVENTADOS</p>
                    <h2 id="legal-areas-demo-title">Áreas do Direito</h2>
                    <p>Veja como cada área organiza fatos, provas e entregas sem transformar uma previsão em função liberada.</p>
                </div>
                <span className="dz23-planning">Tela de demonstração</span>
            </div>

            <div className="dz23-governance" role="note">
                <ShieldCheck aria-hidden="true" size={20} />
                <div>
                    <strong>A decisão continua com o advogado.</strong>
                    <p>Esta prévia usa conteúdo fictício. Fontes, permissões e homologação serão conferidas antes de qualquer uso real.</p>
                </div>
            </div>

            <div className="dz23-config-layout">
                <nav className="dz23-panel dz23-settings-list" aria-label="Áreas jurídicas da demonstração" role="tablist">
                    {legalAreas.map((area) => {
                        const Icon = area.icon;
                        const isSelected = area.id === selected.id;
                        return (
                            <button
                                key={area.id}
                                type="button"
                                className={isSelected ? "active" : ""}
                                role="tab"
                                aria-selected={isSelected}
                                aria-controls={`legal-area-panel-${area.id}`}
                                onClick={() => setSelectedId(area.id)}
                            >
                                <Icon aria-hidden="true" size={19} style={{ color: area.accent }} />
                                <span>
                                    <strong>{area.shortName}</strong>
                                    <small>{area.status}</small>
                                </span>
                            </button>
                        );
                    })}
                </nav>

                <article className="dz23-panel dz23-config-detail" role="tabpanel" id={`legal-area-panel-${selected.id}`} aria-label={`Detalhes de ${selected.name}`}>
                    <div className="dz23-card-heading">
                        <span className="dz23-icon-tile" style={{ background: selected.accent }}><AreaIcon aria-hidden="true" size={21} /></span>
                        <div>
                            <p className="dz23-kicker">ÁREA SELECIONADA</p>
                            <h3>{selected.name}</h3>
                        </div>
                        <AreaStatus status={selected.status} />
                    </div>
                    <p>{selected.description}</p>

                    <div className="dz23-stage-grid" aria-label="Focos da área">
                        {selected.focus.map((item) => <div className="dz23-stage-block" key={item}><CheckCircle2 aria-hidden="true" size={17} /><strong>{item}</strong><span>Organização para revisão</span></div>)}
                    </div>

                    <div className="dz23-inventory-summary" aria-label="Entregas da demonstração">
                        {selected.deliverables.map((item, index) => <div key={item}><strong>{index + 1}</strong><span>{item}</span></div>)}
                    </div>

                    <div className="dz23-notice">
                        {selected.id === "criminalista" ? <LockKeyhole aria-hidden="true" size={19} /> : <FileText aria-hidden="true" size={19} />}
                        <div><strong>Cuidados desta área</strong>{selected.safeguards.map((item) => <p key={item}>{item}</p>)}</div>
                    </div>

                    <p className="dz23-muted"><CircleAlert aria-hidden="true" size={14} /> Esta tela não consulta autos, jurisprudência ou APIs.</p>
                </article>
            </div>
        </section>
    );
}
