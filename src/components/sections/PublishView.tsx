"use client";

import React, { useState } from "react";
import { CheckCircle2, Plus, Sparkles } from "lucide-react";
import { useNexo } from "@/context/NexoContext";
import {
  CATEGORIES,
  COLLABORATION_TYPES,
  OPPORTUNITY_TYPES,
  SUGGESTED_SKILLS,
} from "@/data/demoData";
import type { CollaborationType, OpportunityType } from "@/lib/supabase/types";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { cn } from "@/lib/utils";

export function PublishView() {
  const { state, publishOpportunity, setActiveSection } = useNexo();

  const [type, setType] = useState<OpportunityType>("Busco socio");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [location, setLocation] = useState(`${state.currentUser.city} / Remoto`);
  const [budget, setBudget] = useState("");
  const [collaborationType, setCollaborationType] = useState<CollaborationType>("Socio / Equity");
  const [skills, setSkills] = useState<string[]>(["Desarrollo web", "Branding"]);
  const [customSkill, setCustomSkill] = useState("");
  const [publishedTitle, setPublishedTitle] = useState<string | null>(null);

  const toggleSkill = (skill: string) => {
    setSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const addCustomSkill = () => {
    const clean = customSkill.trim();
    if (!clean) return;
    if (!skills.includes(clean)) setSkills((prev) => [...prev, clean]);
    setCustomSkill("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const created = publishOpportunity({
      type,
      title: title.trim(),
      description: description.trim(),
      category,
      location: location.trim() || "Remoto",
      budget: budget.trim() || undefined,
      requiredSkills: skills.length > 0 ? skills : ["Estrategia comercial"],
      collaborationType,
    });

    setPublishedTitle(created.title);
    setTitle("");
    setDescription("");
    setBudget("");
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-nexo-text">
          Publicar oportunidad
        </h1>
        <p className="text-sm text-nexo-muted mt-1">
          Comparte lo que necesitas o lo que ofreces para recibir propuestas de personas compatibles.
        </p>
      </div>

      {publishedTitle && (
        <Card className="p-4 border-nexo-accent/35 bg-nexo-accent/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="h-5 w-5 text-nexo-accent shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-nexo-text">Publicación activa en NEXO</p>
              <p className="text-xs text-nexo-muted mt-0.5">«{publishedTitle}» ya aparece en Descubrir.</p>
            </div>
          </div>
          <Button variant="primary" size="sm" onClick={() => setActiveSection("discover")}>
            Ver en Descubrir
          </Button>
        </Card>
      )}

      <Card className="p-5 sm:p-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Tipo de publicación */}
          <div className="space-y-2">
            <label className="text-xs font-medium text-nexo-muted block">Tipo de oportunidad</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {OPPORTUNITY_TYPES.map((t) => {
                const active = type === t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setType(t)}
                    className={cn(
                      "rounded-lg px-3 py-2.5 text-xs font-medium border text-left transition-all",
                      active
                        ? "bg-nexo-accent/15 text-nexo-accent border-nexo-accent/45"
                        : "bg-[#11141B] text-nexo-muted border-white/[0.08] hover:text-nexo-text hover:border-white/[0.15]"
                    )}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="pub-title" className="text-xs font-medium text-nexo-muted">
              Título claro y directo
            </label>
            <Input
              id="pub-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ej. Busco diseñador UI para lanzar app fintech en Chile"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="pub-desc" className="text-xs font-medium text-nexo-muted">
              Descripción de la oportunidad
            </label>
            <Textarea
              id="pub-desc"
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Explica el contexto, qué buscas lograr, en qué etapa estás y qué valor aporta colaborar contigo..."
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="pub-cat" className="text-xs font-medium text-nexo-muted">
                Categoría
              </label>
              <Select id="pub-cat" value={category} onChange={(e) => setCategory(e.target.value)}>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </Select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="pub-collab" className="text-xs font-medium text-nexo-muted">
                Tipo de colaboración
              </label>
              <Select
                id="pub-collab"
                value={collaborationType}
                onChange={(e) => setCollaborationType(e.target.value as CollaborationType)}
              >
                {COLLABORATION_TYPES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="pub-loc" className="text-xs font-medium text-nexo-muted">
                Ubicación
              </label>
              <Input
                id="pub-loc"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Ciudad o Remoto"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="pub-budget" className="text-xs font-medium text-nexo-muted">
                Presupuesto o acuerdo (opcional)
              </label>
              <Input
                id="pub-budget"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder="Ej. USD 1.500 o Equity 25%"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium text-nexo-muted block">
              Habilidades requeridas ({skills.length})
            </label>
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTED_SKILLS.slice(0, 12).map((skill) => {
                const active = skills.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleSkill(skill)}
                    className={cn(
                      "rounded-lg px-2.5 py-1 text-xs font-medium border transition-colors",
                      active
                        ? "bg-nexo-accent/15 text-nexo-accent border-nexo-accent/40"
                        : "bg-[#0F1218] text-nexo-muted border-white/[0.08] hover:text-nexo-text"
                    )}
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
            <div className="flex gap-2 pt-1">
              <Input
                value={customSkill}
                onChange={(e) => setCustomSkill(e.target.value)}
                placeholder="Agregar otra habilidad..."
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addCustomSkill();
                  }
                }}
              />
              <Button variant="secondary" onClick={addCustomSkill}>
                <Plus className="h-4 w-4" />
                Añadir
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/[0.08]">
            <p className="text-xs text-nexo-muted flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-nexo-accent" />
              Se guarda al instante en tu sesión local
            </p>
            <Button type="submit" variant="primary" size="lg">
              Publicar oportunidad
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
