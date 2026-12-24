"use client";

import React from "react";
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Clock,
  FolderKanban,
  MapPin,
  MessageSquare,
  Plus,
  Sparkles,
  UserPlus,
  Users,
} from "lucide-react";
import { useNexo } from "@/context/NexoContext";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { formatRelativeTime } from "@/lib/utils";

export function DashboardView() {
  const {
    state,
    matches,
    setActiveSection,
    setSelectedProfile,
    getConnectionStatus,
    sendConnectionRequest,
    acceptConnection,
    openChatWith,
    getProfileById,
  } = useNexo();

  const firstName = state.currentUser.name.split(" ")[0];
  const acceptedCount = state.connections.filter((c) => c.status === "accepted").length;
  const pendingCount = state.connections.filter((c) => c.status === "pending_received").length;
  const avgMatch = Math.round(
    matches.slice(0, 5).reduce((acc, m) => acc + m.score, 0) / Math.max(1, Math.min(5, matches.length))
  );

  const topMatches = matches.slice(0, 3);
  const recentOpportunities = state.opportunities.slice(0, 4);
  const featuredProjects = state.projects.slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-nexo-accent">
            Panel principal · {state.currentUser.city}
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-nexo-text mt-1">
            Hola, {firstName}
          </h1>
          <p className="text-sm text-nexo-muted mt-1">
            Las conexiones correctas pueden cambiarlo todo. Tienes {pendingCount} solicitudes pendientes y {state.opportunities.length} oportunidades activas.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button variant="secondary" onClick={() => setActiveSection("match")}>
            <Sparkles className="h-4 w-4 text-nexo-accent" />
            Ver NEXO MATCH
          </Button>
          <Button variant="primary" onClick={() => setActiveSection("publish")}>
            <Plus className="h-4 w-4" />
            Publicar oportunidad
          </Button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          {
            label: "Conexiones activas",
            value: String(acceptedCount),
            sub: pendingCount > 0 ? `+${pendingCount} por revisar` : "Al día",
            icon: Users,
            section: "connections" as const,
          },
          {
            label: "Oportunidades",
            value: String(state.opportunities.length),
            sub: "Activas en la red",
            icon: Briefcase,
            section: "discover" as const,
          },
          {
            label: "Proyectos",
            value: String(state.projects.length),
            sub: "Abiertos a colaborar",
            icon: FolderKanban,
            section: "projects" as const,
          },
          {
            label: "Afinidad Top 5",
            value: `${avgMatch}%`,
            sub: "Motor NEXO MATCH",
            icon: Sparkles,
            section: "match" as const,
          },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <button
              key={kpi.label}
              type="button"
              onClick={() => setActiveSection(kpi.section)}
              className="text-left group"
            >
              <Card interactive className="p-4 h-full">
                <div className="flex items-center justify-between text-nexo-muted">
                  <span className="text-xs">{kpi.label}</span>
                  <Icon className="h-4 w-4 text-nexo-muted group-hover:text-nexo-accent transition-colors" />
                </div>
                <p className="text-2xl font-mono font-semibold text-nexo-text mt-2">{kpi.value}</p>
                <p className="text-[11px] text-nexo-muted mt-0.5">{kpi.sub}</p>
              </Card>
            </button>
          );
        })}
      </div>

      {/* Top 3 NEXO MATCH */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-nexo-text flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-nexo-accent" />
              Recomendaciones de NEXO MATCH
            </h2>
            <p className="text-xs text-nexo-muted">
              Personas con habilidades complementarias y objetivos alineados a tu perfil
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setActiveSection("match")}>
            Ver todos
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {topMatches.map(({ profile, score, reasons }) => {
            const status = getConnectionStatus(profile.id);
            return (
              <Card key={profile.id} interactive className="p-4 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProfile(profile)}
                      className="flex items-center gap-3 text-left min-w-0"
                    >
                      <Avatar src={profile.avatar} alt={profile.name} size="md" online={profile.verified} />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-nexo-text truncate hover:text-nexo-accent transition-colors">
                          {profile.name}
                        </p>
                        <p className="text-xs text-nexo-muted truncate">{profile.profession}</p>
                      </div>
                    </button>
                    <Badge variant="accent">{score}%</Badge>
                  </div>

                  <p className="text-xs text-nexo-text/85 leading-relaxed bg-[#11141B] rounded-lg p-2.5 border border-white/[0.06]">
                    {reasons[0]}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {profile.skills.slice(0, 3).map((s) => (
                      <Badge key={s} variant="subtle">
                        {s}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-white/[0.06]">
                  {status === "accepted" ? (
                    <Button
                      variant="secondary"
                      size="sm"
                      className="flex-1"
                      onClick={() => openChatWith(profile.id)}
                    >
                      <MessageSquare className="h-3.5 w-3.5 text-nexo-accent" />
                      Mensaje
                    </Button>
                  ) : status === "pending_sent" ? (
                    <Button variant="secondary" size="sm" className="flex-1" disabled>
                      <Clock className="h-3.5 w-3.5" />
                      Enviada
                    </Button>
                  ) : status === "pending_received" ? (
                    <Button
                      variant="primary"
                      size="sm"
                      className="flex-1"
                      onClick={() => acceptConnection(profile.id)}
                    >
                      <Check className="h-3.5 w-3.5" />
                      Aceptar
                    </Button>
                  ) : (
                    <Button
                      variant="primary"
                      size="sm"
                      className="flex-1"
                      onClick={() => sendConnectionRequest(profile.id)}
                    >
                      <UserPlus className="h-3.5 w-3.5" />
                      Conectar
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedProfile(profile)}
                  >
                    Perfil
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Main 2-column grid: Opportunities + Activity & Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Nuevas oportunidades */}
        <section className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-nexo-text">Nuevas oportunidades</h2>
            <Button variant="ghost" size="sm" onClick={() => setActiveSection("discover")}>
              Explorar todas
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Button>
          </div>

          <div className="space-y-3">
            {recentOpportunities.map((opp) => {
              const author = getProfileById(opp.authorId);
              return (
                <Card key={opp.id} interactive className="p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="accent">{opp.type}</Badge>
                      <Badge variant="subtle">{opp.collaborationType}</Badge>
                    </div>
                    {opp.budget && (
                      <span className="text-xs font-mono text-nexo-text">{opp.budget}</span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-nexo-text leading-snug">{opp.title}</h3>
                    <p className="text-xs text-nexo-muted mt-1 line-clamp-2 leading-relaxed">
                      {opp.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/[0.06]">
                    {author && (
                      <button
                        type="button"
                        onClick={() => setSelectedProfile(author)}
                        className="flex items-center gap-2 text-left min-w-0"
                      >
                        <Avatar src={author.avatar} alt={author.name} size="xs" />
                        <span className="text-xs text-nexo-text truncate">{author.name}</span>
                        <span className="text-[11px] text-nexo-muted hidden sm:inline">
                          · {opp.location}
                        </span>
                      </button>
                    )}

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        openChatWith(
                          opp.authorId,
                          `Hola! Vi tu publicación «${opp.title}» en NEXO y me gustaría conversar sobre cómo colaborar.`
                        )
                      }
                    >
                      <MessageSquare className="h-3.5 w-3.5" />
                      Conversar
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Right Column: Featured Projects + Recent Activity */}
        <div className="lg:col-span-5 space-y-5">
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-nexo-text">Proyectos interesantes</h2>
              <Button variant="ghost" size="sm" onClick={() => setActiveSection("projects")}>
                Ver todos
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Button>
            </div>

            <div className="space-y-2.5">
              {featuredProjects.map((project) => (
                <Card key={project.id} interactive className="p-3.5 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-semibold text-nexo-text">{project.name}</h3>
                      <p className="text-xs text-nexo-muted">{project.tagline}</p>
                    </div>
                    <Badge variant={project.status === "Buscando equipo" ? "accent" : "subtle"}>
                      {project.status}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-nexo-muted pt-1">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {project.city}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveSection("projects")}
                      className="text-nexo-accent hover:underline font-medium"
                    >
                      Ver proyecto →
                    </button>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-nexo-text">Actividad reciente</h2>
            <Card className="divide-y divide-white/[0.06]">
              {state.activities.slice(0, 5).map((act) => (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => act.targetSection && setActiveSection(act.targetSection)}
                  className="w-full text-left p-3.5 hover:bg-white/[0.03] transition-colors flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-nexo-text">{act.title}</p>
                    <p className="text-xs text-nexo-muted mt-0.5 line-clamp-1">{act.detail}</p>
                  </div>
                  <span className="text-[10px] font-mono text-nexo-muted shrink-0">
                    {formatRelativeTime(act.createdAt)}
                  </span>
                </button>
              ))}
            </Card>
          </section>
        </div>
      </div>
    </div>
  );
}
