"use client";

import React, { useState } from "react";
import { CheckCircle2, MapPin, Plus, Users } from "lucide-react";
import { useNexo } from "@/context/NexoContext";
import { CATEGORIES } from "@/data/demoData";
import type { Project, ProjectStatus } from "@/lib/supabase/types";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { Dialog } from "@/components/ui/Dialog";
import { Input, Textarea } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Tabs } from "@/components/ui/Tabs";

const STATUSES: ("Todos" | ProjectStatus)[] = [
  "Todos",
  "Buscando equipo",
  "En construcción",
  "En validación",
  "Lanzado",
];

export function ProjectsView() {
  const { state, getProfileById, setSelectedProfile, applyToProject, createProject } = useNexo();

  const [statusFilter, setStatusFilter] = useState<"Todos" | ProjectStatus>("Todos");
  const [applyProject, setApplyProject] = useState<Project | null>(null);
  const [applyRole, setApplyRole] = useState("");
  const [applyMessage, setApplyMessage] = useState("");

  const [createOpen, setCreateOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newTagline, setNewTagline] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newCategory, setNewCategory] = useState(CATEGORIES[0]);
  const [newCity, setNewCity] = useState(state.currentUser.city);
  const [newStatus, setNewStatus] = useState<ProjectStatus>("Buscando equipo");
  const [newSkillsText, setNewSkillsText] = useState("Diseño gráfico, Desarrollo web, Ventas B2B");

  const filtered = state.projects.filter(
    (p) => statusFilter === "Todos" || p.status === statusFilter
  );

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyProject || !applyRole.trim()) return;
    applyToProject(applyProject.id, applyRole.trim(), applyMessage.trim());
    setApplyProject(null);
    setApplyRole("");
    setApplyMessage("");
  };

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newDesc.trim()) return;
    createProject({
      name: newName.trim(),
      tagline: newTagline.trim() || "Proyecto colaborativo en NEXO",
      description: newDesc.trim(),
      neededSkills: newSkillsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      status: newStatus,
      category: newCategory,
      city: newCity.trim() || "Remoto",
    });
    setCreateOpen(false);
    setNewName("");
    setNewTagline("");
    setNewDesc("");
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-nexo-text">Proyectos</h1>
          <p className="text-sm text-nexo-muted mt-0.5">
            Iniciativas reales buscando talento complementario para construir juntos.
          </p>
        </div>
        <Button variant="primary" onClick={() => setCreateOpen(true)}>
          <Plus className="h-4 w-4" />
          Nuevo proyecto
        </Button>
      </div>

      <Tabs
        value={statusFilter}
        onChange={setStatusFilter}
        options={STATUSES.map((s) => ({
          value: s,
          label: s,
          count:
            s === "Todos"
              ? state.projects.length
              : state.projects.filter((p) => p.status === s).length,
        }))}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map((project) => {
          const founder = getProfileById(project.founderId);
          const participants = project.participantIds
            .map((id) => getProfileById(id))
            .filter((p): p is NonNullable<typeof p> => Boolean(p));
          const applied = state.projectApplications.find((a) => a.projectId === project.id);
          const isMine = project.founderId === state.currentUser.id;

          return (
            <Card key={project.id} interactive className="p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-base font-semibold text-nexo-text">{project.name}</h2>
                    <p className="text-xs text-nexo-muted mt-0.5">{project.tagline}</p>
                  </div>
                  <Badge variant={project.status === "Buscando equipo" ? "accent" : "subtle"}>
                    {project.status}
                  </Badge>
                </div>

                <p className="text-xs sm:text-sm text-nexo-text/85 leading-relaxed">
                  {project.description}
                </p>

                <div className="space-y-1.5">
                  <p className="text-[11px] uppercase tracking-wider text-nexo-muted">
                    Habilidades necesarias
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.neededSkills.map((skill) => (
                      <Badge key={skill} variant="outline">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/[0.06] text-xs text-nexo-muted">
                  {founder && (
                    <button
                      type="button"
                      onClick={() => setSelectedProfile(founder)}
                      className="flex items-center gap-2 hover:text-nexo-text transition-colors"
                    >
                      <Avatar src={founder.avatar} alt={founder.name} size="xs" />
                      <span>
                        Fundador: <strong className="text-nexo-text font-medium">{founder.name}</strong>
                      </span>
                    </button>
                  )}

                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {project.city}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/[0.06]">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {participants.slice(0, 4).map((p) => (
                      <Avatar key={p.id} src={p.avatar} alt={p.name} size="xs" />
                    ))}
                  </div>
                  <span className="text-xs text-nexo-muted flex items-center gap-1">
                    <Users className="h-3.5 w-3.5" />
                    {participants.length} participantes
                  </span>
                </div>

                {isMine ? (
                  <Badge variant="subtle">Tu proyecto</Badge>
                ) : applied ? (
                  <Button variant="secondary" size="sm" disabled>
                    <CheckCircle2 className="h-3.5 w-3.5 text-nexo-accent" />
                    Solicitud enviada
                  </Button>
                ) : (
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      setApplyProject(project);
                      setApplyRole(state.currentUser.profession);
                    }}
                  >
                    Solicitar participación
                  </Button>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Dialog: Solicitar participación */}
      <Dialog
        open={Boolean(applyProject)}
        onClose={() => setApplyProject(null)}
        title={applyProject ? `Participar en ${applyProject.name}` : ""}
        subtitle="Indica cómo puedes aportar al equipo"
      >
        <form onSubmit={handleApply} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="apply-role" className="text-xs font-medium text-nexo-muted">
              Rol o aporte principal
            </label>
            <Input
              id="apply-role"
              value={applyRole}
              onChange={(e) => setApplyRole(e.target.value)}
              placeholder="Ej. Desarrollo web, Estrategia comercial, Diseño UI"
              required
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="apply-msg" className="text-xs font-medium text-nexo-muted">
              Mensaje breve para el fundador
            </label>
            <Textarea
              id="apply-msg"
              rows={3}
              value={applyMessage}
              onChange={(e) => setApplyMessage(e.target.value)}
              placeholder="Cuéntale tu experiencia y disponibilidad para sumarte..."
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={() => setApplyProject(null)}>
              Cancelar
            </Button>
            <Button type="submit" variant="primary">
              Enviar solicitud
            </Button>
          </div>
        </form>
      </Dialog>

      {/* Dialog: Nuevo proyecto */}
      <Dialog
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Crear proyecto colaborativo"
        subtitle="Convoca personas con habilidades complementarias"
      >
        <form onSubmit={handleCreateProject} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="proj-name" className="text-xs font-medium text-nexo-muted">
              Nombre del proyecto
            </label>
            <Input id="proj-name" value={newName} onChange={(e) => setNewName(e.target.value)} required />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="proj-tag" className="text-xs font-medium text-nexo-muted">
              Frase corta (tagline)
            </label>
            <Input
              id="proj-tag"
              value={newTagline}
              onChange={(e) => setNewTagline(e.target.value)}
              placeholder="Ej. Marketplace B2B para proveedores locales"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="proj-desc" className="text-xs font-medium text-nexo-muted">
              Descripción
            </label>
            <Textarea id="proj-desc" rows={3} value={newDesc} onChange={(e) => setNewDesc(e.target.value)} required />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="proj-cat" className="text-xs font-medium text-nexo-muted">
                Categoría
              </label>
              <Select id="proj-cat" value={newCategory} onChange={(e) => setNewCategory(e.target.value)}>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </Select>
            </div>
            <div className="space-y-1.5">
              <label htmlFor="proj-status" className="text-xs font-medium text-nexo-muted">
                Estado actual
              </label>
              <Select
                id="proj-status"
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value as ProjectStatus)}
              >
                <option value="Buscando equipo">Buscando equipo</option>
                <option value="En construcción">En construcción</option>
                <option value="En validación">En validación</option>
                <option value="Lanzado">Lanzado</option>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="proj-city" className="text-xs font-medium text-nexo-muted">
                Ciudad / Modalidad
              </label>
              <Input id="proj-city" value={newCity} onChange={(e) => setNewCity(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="proj-skills" className="text-xs font-medium text-nexo-muted">
                Habilidades necesarias (por coma)
              </label>
              <Input
                id="proj-skills"
                value={newSkillsText}
                onChange={(e) => setNewSkillsText(e.target.value)}
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={() => setCreateOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit" variant="primary">
              Publicar proyecto
            </Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
