"use client";

import { Building2, CheckCircle2, Clock3, PlugZap, ShieldCheck, UsersRound } from "lucide-react";
import { useState } from "react";

type SettingsSection = "empresa" | "permissoes" | "integracoes" | "auditoria";

type Section = {
    id: SettingsSection;
    label: string;
    description: string;
    icon: typeof Building2;
};

const sections: Section[] = [
    { id: "empresa", label: "Empresa", description: "Identidade e preferências do escritório", icon: Building2 },
    { id: "permissoes", label: "Permissões", description: "Papéis e limites de acesso", icon: UsersRound },
    { id: "integracoes", label: "Integrações", description: "Conexões autorizadas", icon: PlugZap },
    { id: "auditoria", label: "Auditoria", description: "Registro de atividades", icon: Clock3 },
];

const roleRows = [
    { name: "Administradora do escritório", scope: "Configurações e pessoas", status: "Ativo" },
    { name: "Advogado responsável", scope: "Casos atribuídos e revisão", status: "Ativo" },
    { name: "Colaborador", scope: "Somente leitura autorizada", status: "Ativo" },
];

const integrationRows = [
    { name: "Pasta local de documentos", detail: "Arquivos permanecem neste computador", status: "Autorizada" },
    { name: "Modelo de IA pessoal", detail: "Nenhuma chave é exibida nesta demonstração", status: "Não conectado" },
    { name: "Google Workspace", detail: "Integração oficial ainda não homologada", status: "Em planejamento" },
];

const auditRows = [
    { action: "Acesso à área de configurações", actor: "Pessoa autenticada", date: "Hoje, 09:42", result: "Registrado" },
    { action: "Consulta de permissões", actor: "Pessoa autenticada", date: "Hoje, 09:40", result: "Registrado" },
    { action: "Integração não conectada", actor: "Sistema local", date: "Ontem, 16:18", result: "Sem alteração" },
];

function StatusPill({ children, tone = "neutral" }: { children: string; tone?: "neutral" | "success" | "warning" }) {
    const className = tone === "success" ? "dz23-demo-status dz23-demo-status-success" : tone === "warning" ? "dz23-demo-status dz23-demo-status-warning" : "dz23-demo-status";
    return <span className={className}>{children}</span>;
}

function EmpresaScreen() {
    return (
        <div className="dz23-demo-detail" data-testid="settings-demo-empresa">
            <div className="dz23-demo-summary">
                <div className="dz23-demo-avatar" aria-hidden="true"><Building2 size={22} /></div>
                <div><strong>Escritório demonstrativo</strong><p>Ambiente local para conferência da casca.</p></div>
                <StatusPill tone="success">Ambiente local</StatusPill>
            </div>
            <dl className="dz23-demo-definition-list">
                <div><dt>Nome exibido</dt><dd>Escritório demonstrativo</dd></div>
                <div><dt>Identidade</dt><dd>Vem da sessão autenticada</dd></div>
                <div><dt>Dados</dt><dd>Exemplo inventado, sem autos reais</dd></div>
            </dl>
            <p className="dz23-notice"><ShieldCheck size={18} aria-hidden="true" /><span>Esta prévia não salva alterações. O escritório real deve ser confirmado pela identidade autenticada, nunca pelo conteúdo de um documento.</span></p>
        </div>
    );
}

function PermissoesScreen() {
    return (
        <div className="dz23-demo-detail" data-testid="settings-demo-permissoes">
            <div className="dz23-demo-section-heading"><div><h4>Papéis do escritório</h4><p>Resumo visual dos limites que serão conferidos pelo servidor.</p></div><StatusPill tone="success">Deny by default</StatusPill></div>
            <div className="dz23-demo-table" role="table" aria-label="Papéis demonstrativos">
                <div className="dz23-demo-table-row dz23-demo-table-head" role="row"><span role="columnheader">Papel</span><span role="columnheader">Escopo</span><span role="columnheader">Estado</span></div>
                {roleRows.map((row) => <div className="dz23-demo-table-row" role="row" key={row.name}><strong role="cell">{row.name}</strong><span role="cell">{row.scope}</span><span role="cell"><StatusPill tone="success">{row.status}</StatusPill></span></div>)}
            </div>
            <p className="dz23-notice"><ShieldCheck size={18} aria-hidden="true" /><span>Nenhuma permissão é concedida nesta tela. A identidade, o escritório e o caso precisam ser verificados antes de qualquer ação sensível.</span></p>
        </div>
    );
}

function IntegracoesScreen() {
    return (
        <div className="dz23-demo-detail" data-testid="settings-demo-integracoes">
            <div className="dz23-demo-section-heading"><div><h4>Conexões autorizadas</h4><p>Somente integrações com contrato e autorização aparecem como disponíveis.</p></div><StatusPill>3 itens</StatusPill></div>
            <div className="dz23-demo-list">
                {integrationRows.map((row) => <div className="dz23-demo-list-row" key={row.name}><div className="dz23-demo-list-icon" aria-hidden="true"><PlugZap size={17} /></div><div><strong>{row.name}</strong><p>{row.detail}</p></div><StatusPill tone={row.status === "Autorizada" ? "success" : row.status === "Em planejamento" ? "warning" : "neutral"}>{row.status}</StatusPill></div>)}
            </div>
            <p className="dz23-notice"><ShieldCheck size={18} aria-hidden="true" /><span>Não há segredo, chave ou conexão real nesta demonstração. Integrações externas só serão ligadas por fluxo autorizado e auditado.</span></p>
        </div>
    );
}

function AuditoriaScreen() {
    return (
        <div className="dz23-demo-detail" data-testid="settings-demo-auditoria">
            <div className="dz23-demo-section-heading"><div><h4>Trilha de auditoria</h4><p>Eventos demonstrativos para orientar a futura consulta do registro local.</p></div><StatusPill tone="success">Somente leitura</StatusPill></div>
            <div className="dz23-demo-table" role="table" aria-label="Eventos de auditoria demonstrativos">
                <div className="dz23-demo-table-row dz23-demo-table-head" role="row"><span role="columnheader">Evento</span><span role="columnheader">Origem</span><span role="columnheader">Quando</span><span role="columnheader">Resultado</span></div>
                {auditRows.map((row) => <div className="dz23-demo-table-row" role="row" key={row.action}><strong role="cell">{row.action}</strong><span role="cell">{row.actor}</span><span role="cell">{row.date}</span><span role="cell"><StatusPill tone="success">{row.result}</StatusPill></span></div>)}
            </div>
            <p className="dz23-notice"><ShieldCheck size={18} aria-hidden="true" /><span>O registro real deve ser imutável, vinculado à identidade autenticada e sem exposição de segredo ou dado pessoal desnecessário.</span></p>
        </div>
    );
}

export function SettingsDemoScreens() {
    const [activeSection, setActiveSection] = useState<SettingsSection>("empresa");
    const active = sections.find((section) => section.id === activeSection) ?? sections[0];
    const ActiveIcon = active.icon;

    return (
        <section className="dz23-stack dz23-demo-settings" aria-labelledby="settings-demo-title">
            <div className="dz23-page-heading"><div><p className="dz23-kicker">DEMONSTRAÇÃO · GOVERNANÇA</p><h2 id="settings-demo-title">Configurações e governança</h2><p>Uma visão de empresa, permissões, integrações e auditoria para o escritório.</p></div><span className="dz23-planning">Dados inventados</span></div>
            <div className="dz23-config-layout">
                <nav className="dz23-settings-list" aria-label="Seções demonstrativas de configurações">
                    {sections.map((section) => { const Icon = section.icon; return <button key={section.id} type="button" className={activeSection === section.id ? "active" : ""} aria-current={activeSection === section.id ? "page" : undefined} onClick={() => setActiveSection(section.id)}><Icon size={19} aria-hidden="true" /><span><strong>{section.label}</strong><small>{section.description}</small></span></button>; })}
                </nav>
                <div className="dz23-panel dz23-config-detail"><div className="dz23-card-heading"><div className="dz23-icon-tile"><ActiveIcon size={19} aria-hidden="true" /></div><div><p className="dz23-kicker">GOVERNANÇA · {active.label.toUpperCase()}</p><h3>{active.label}</h3><p>{active.description}</p></div></div>{activeSection === "empresa" && <EmpresaScreen />}{activeSection === "permissoes" && <PermissoesScreen />}{activeSection === "integracoes" && <IntegracoesScreen />}{activeSection === "auditoria" && <AuditoriaScreen />}</div>
            </div>
            <p className="dz23-demo-footnote"><CheckCircle2 size={16} aria-hidden="true" /> Prévia estática: nenhuma ação externa, persistência ou alteração de permissão é executada.</p>
        </section>
    );
}
