"use client";

import React, { useState } from "react";
import { Edit3, MapPin, RotateCcw, Save, Sparkles, X } from "lucide-react";
import { useNexo } from "@/context/NexoContext";
import { CATEGORIES, USER_GOALS } from "@/data/demoData";
import type { UserGoal } from "@/lib/supabase/types";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { Input, Textarea } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { getDataModeLabel } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

export function ProfileView() {
  const { state, updateProfile, resetDemoData, reopenOnboarding, setActiveSection } = useNexo();
  const user = state.currentUser;

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [profession, setProfession] = useState(user.profession);
  const [city, setCity] = useState(user.city);
  const [category, setCategory] = useState(user.category);
  const [skillsText, setSkillsText] = useState(user.skills.join(", "));
  const [offers, setOffers] = useState(user.offers);
  const [seeks, setSeeks] = useState(user.seeks);
  const [experience, setExperience] = useState(user.experience);
  const [goals, setGoals] = useState<UserGoal[]>(user.goals);

  const myOpportunities = state.opportunities.filter((o) => o.authorId === user.id);

  const toggleGoal = (goal: UserGoal) => {
    setGoals((prev) =>
      prev.includes(goal) ? prev.filter((g) => g !== goal) : [...prev, goal]
    );
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: name.trim() || user.name,
      profession: profession.trim() || user.profession,
      city: city.trim() || user.city,
      category,
      skills: skillsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      offers: offers.trim(),
      seeks: seeks.trim(),
      experience: experience.trim(),
      goals,
    });
    setEditing(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-nexo-text">Mi perfil</h1>
          <p className="text-xs text-nexo-muted mt-0.5">{getDataModeLabel()}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!editing ? (
            <Button variant="secondary" size="sm" onClick={() => setEditing(true)}>
              <Edit3 className="h-3.5 w-3.5" />
              Editar perfil
            </Button>
          ) : (
            <Button variant="ghost" size="sm" onClick={() => setEditing(false)}>
              <X className="h-3.5 w-3.5" />
              Cancelar
            </Button>
          )}
          <Button variant="ghost" size="sm" onClick={reopenOnboarding}>
            Repetir onboarding
          </Button>
          <Button variant="outline" size="sm" onClick={resetDemoData}>
            <RotateCcw className="h-3.5 w-3.5" />
            Restaurar datos demo
          </Button>
        </div>
      </div>

      {!editing ? (
        <Card className="p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <Avatar src={user.avatar} alt={user.name} size="xl" online />
            <div className="space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-semibold text-nexo-text">{user.name}</h2>
                <Badge variant="accent">Perfil activo</Badge>
              </div>
              <p className="text-sm text-nexo-muted">{user.profession}</p>
              <p className="text-xs text-nexo-muted flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" />
                {user.city}, {user.country} · {user.category}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="rounded-xl bg-[#11141B] border border-white/[0.06] p-4">
              <p className="text-[11px] uppercase tracking-wider text-nexo-muted mb-1">Qué ofrezco</p>
              <p className="text-sm text-nexo-text leading-relaxed">{user.offers}</p>
            </div>
            <div className="rounded-xl bg-[#11141B] border border-white/[0.06] p-4">
              <p className="text-[11px] uppercase tracking-wider text-nexo-muted mb-1">Qué busco</p>
              <p className="text-sm text-nexo-text leading-relaxed">{user.seeks}</p>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium text-nexo-muted">Experiencia</p>
            <p className="text-sm text-nexo-text/90 leading-relaxed">{user.experience}</p>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium text-nexo-muted">Habilidades</p>
            <div className="flex flex-wrap gap-1.5">
              {user.skills.map((s) => (
                <Badge key={s}>{s}</Badge>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium text-nexo-muted">Objetivos activos</p>
            <div className="flex flex-wrap gap-1.5">
              {user.goals.map((g) => (
                <Badge key={g} variant="outline">
                  {g}
                </Badge>
              ))}
            </div>
          </div>
        </Card>
      ) : (
        <Card className="p-6">
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs text-nexo-muted">Nombre</label>
                <Input value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs text-nexo-muted">Profesión o actividad</label>
                <Input value={profession} onChange={(e) => setProfession(e.target.value)} required />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs text-nexo-muted">Ciudad</label>
                <Input value={city} onChange={(e) => setCity(e.target.value)} required />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs text-nexo-muted">Categoría</label>
                <Select value={category} onChange={(e) => setCategory(e.target.value)}>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </Select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-nexo-muted">Habilidades (separadas por coma)</label>
              <Input value={skillsText} onChange={(e) => setSkillsText(e.target.value)} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs text-nexo-muted">Qué ofrezco</label>
                <Textarea rows={3} value={offers} onChange={(e) => setOffers(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs text-nexo-muted">Qué busco</label>
                <Textarea rows={3} value={seeks} onChange={(e) => setSeeks(e.target.value)} />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-nexo-muted">Experiencia</label>
              <Input value={experience} onChange={(e) => setExperience(e.target.value)} />
            </div>

            <div className="space-y-2">
              <label className="text-xs text-nexo-muted block">Objetivos</label>
              <div className="flex flex-wrap gap-2">
                {USER_GOALS.map((g) => {
                  const active = goals.includes(g);
                  return (
                    <button
                      key={g}
                      type="button"
                      onClick={() => toggleGoal(g)}
                      className={cn(
                        "rounded-lg px-3 py-1.5 text-xs font-medium border transition-colors",
                        active
                          ? "bg-nexo-accent/15 text-nexo-accent border-nexo-accent/45"
                          : "bg-[#11141B] text-nexo-muted border-white/[0.08]"
                      )}
                    >
                      {g}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-white/[0.08]">
              <Button variant="ghost" onClick={() => setEditing(false)}>
                Cancelar
              </Button>
              <Button type="submit" variant="primary">
                <Save className="h-4 w-4" />
                Guardar cambios
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* User's Published Opportunities */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-nexo-text">
            Mis oportunidades publicadas ({myOpportunities.length})
          </h2>
          <Button variant="outline" size="sm" onClick={() => setActiveSection("publish")}>
            + Nueva oportunidad
          </Button>
        </div>

        {myOpportunities.length === 0 ? (
          <Card className="p-6 text-center space-y-2">
            <p className="text-sm text-nexo-muted">
              Aún no has publicado ninguna oportunidad propia.
            </p>
            <Button variant="primary" size="sm" onClick={() => setActiveSection("publish")}>
              <Sparkles className="h-3.5 w-3.5" />
              Publicar mi primera oportunidad
            </Button>
          </Card>
        ) : (
          <div className="space-y-2.5">
            {myOpportunities.map((opp) => (
              <Card key={opp.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <Badge variant="accent">{opp.type}</Badge>
                    <span className="text-xs text-nexo-muted">{opp.location}</span>
                  </div>
                  <p className="text-sm font-medium text-nexo-text mt-1">{opp.title}</p>
                </div>
                {opp.budget && <span className="text-xs font-mono text-nexo-text">{opp.budget}</span>}
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
