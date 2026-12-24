"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Sparkles, Upload, Zap } from "lucide-react";
import { useNexo } from "@/context/NexoContext";
import {
  CATEGORIES,
  DEFAULT_CURRENT_USER,
  PRESET_AVATARS,
  SUGGESTED_SKILLS,
  USER_GOALS,
} from "@/data/demoData";
import type { Profile, UserGoal } from "@/lib/supabase/types";
import { NexoLogo } from "@/components/layout/NexoLogo";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input, Textarea } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { assetPath, cn } from "@/lib/utils";

export function OnboardingView() {
  const { completeOnboarding, enterWithDemoProfile } = useNexo();
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const [name, setName] = useState(DEFAULT_CURRENT_USER.name);
  const [avatar, setAvatar] = useState(DEFAULT_CURRENT_USER.avatar);
  const [city, setCity] = useState(DEFAULT_CURRENT_USER.city);
  const [country, setCountry] = useState(DEFAULT_CURRENT_USER.country);
  const [profession, setProfession] = useState(DEFAULT_CURRENT_USER.profession);
  const [category, setCategory] = useState(DEFAULT_CURRENT_USER.category);

  const [skills, setSkills] = useState<string[]>(DEFAULT_CURRENT_USER.skills);
  const [customSkill, setCustomSkill] = useState("");
  const [experience, setExperience] = useState(DEFAULT_CURRENT_USER.experience);
  const [interestsText, setInterestsText] = useState(DEFAULT_CURRENT_USER.interests.join(", "));
  const [offers, setOffers] = useState(DEFAULT_CURRENT_USER.offers);
  const [seeks, setSeeks] = useState(DEFAULT_CURRENT_USER.seeks);

  const [goals, setGoals] = useState<UserGoal[]>(DEFAULT_CURRENT_USER.goals);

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

  const toggleGoal = (goal: UserGoal) => {
    setGoals((prev) =>
      prev.includes(goal) ? prev.filter((g) => g !== goal) : [...prev, goal]
    );
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setAvatar(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const profile: Profile = {
      id: "user-current",
      name: name.trim() || DEFAULT_CURRENT_USER.name,
      avatar,
      city: city.trim() || "Santiago",
      country: country.trim() || "Chile",
      profession: profession.trim() || "Emprendedor Digital",
      category,
      skills: skills.length > 0 ? skills : ["Estrategia digital"],
      experience: experience.trim() || "Construyendo proyectos y alianzas de alto impacto.",
      interests: interestsText
        .split(",")
        .map((i) => i.trim())
        .filter(Boolean),
      offers: offers.trim() || "Experiencia práctica y ejecución rápida.",
      seeks: seeks.trim() || "Socios, clientes y proyectos colaborativos.",
      goals: goals.length > 0 ? goals : ["Buscar socios", "Crear un negocio"],
      bio: `${profession.trim() || "Profesional"} en ${city.trim() || "Latam"}. ${offers.trim().slice(0, 95)}`,
      verified: true,
      availability: "Disponible esta semana",
      createdAt: new Date().toISOString(),
    };
    completeOnboarding(profile);
  };

  return (
    <div className="min-h-screen bg-nexo-bg text-nexo-text flex flex-col">
      <header className="w-full max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <NexoLogo />
        <Button variant="secondary" size="sm" onClick={enterWithDemoProfile}>
          <Zap className="h-3.5 w-3.5 text-nexo-accent" />
          Entrar con perfil demo
        </Button>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Value Prop Column */}
        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-nexo-accent/25 bg-nexo-accent/10 px-3 py-1 text-xs font-medium text-nexo-accent">
            <Sparkles className="h-3.5 w-3.5" />
            Plataforma de talentos y oportunidades
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-nexo-text leading-[1.12]">
              Las conexiones correctas pueden cambiarlo todo.
            </h1>
            <p className="text-sm sm:text-base text-nexo-muted leading-relaxed">
              Encuentra personas con habilidades complementarias, descubre oportunidades reales para generar ingresos y construye proyectos con otros.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 pt-1">
            {[
              { value: "12+", label: "Talentos activos" },
              { value: "10", label: "Oportunidades" },
              { value: "5", label: "Proyectos" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl bg-nexo-surface border border-white/[0.08] p-3"
              >
                <p className="text-lg font-mono font-semibold text-nexo-accent">{stat.value}</p>
                <p className="text-[11px] text-nexo-muted mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="hidden lg:block rounded-xl border border-white/[0.08] bg-[#11141B] p-4 space-y-2">
            <p className="text-xs font-medium text-nexo-text">Cómo funciona NEXO</p>
            <ol className="space-y-1.5 text-xs text-nexo-muted">
              <li>1. Defines tus habilidades, lo que ofreces y lo que buscas.</li>
              <li>2. NEXO MATCH detecta compatibilidad real con otros perfiles.</li>
              <li>3. Conectas, conversas y activas oportunidades o proyectos.</li>
            </ol>
          </div>
        </div>

        {/* Right Onboarding Card */}
        <div className="lg:col-span-7">
          <Card className="p-5 sm:p-7">
            <div className="flex items-center justify-between gap-4 pb-5 mb-5 border-b border-white/[0.08]">
              <div>
                <p className="text-xs font-mono text-nexo-accent">PASO {step} DE 3</p>
                <h2 className="text-lg font-semibold text-nexo-text mt-0.5">
                  {step === 1 && "Tu identidad en NEXO"}
                  {step === 2 && "Habilidades y propuesta de valor"}
                  {step === 3 && "Tus objetivos principales"}
                </h2>
              </div>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3].map((n) => (
                  <span
                    key={n}
                    className={cn(
                      "h-1.5 rounded-full transition-all",
                      n === step ? "w-7 bg-nexo-accent" : n < step ? "w-4 bg-nexo-accent/45" : "w-4 bg-white/[0.1]"
                    )}
                  />
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {step === 1 && (
                <>
                  <div className="space-y-2.5">
                    <label className="text-xs font-medium text-nexo-muted block">Fotografía de perfil</label>
                    <div className="flex flex-wrap items-center gap-3">
                      <img
                        src={assetPath(avatar)}
                        alt="Vista previa"
                        className="h-14 w-14 rounded-full object-cover border border-nexo-accent/50"
                      />
                      <div className="flex items-center gap-2">
                        {PRESET_AVATARS.map((preset) => (
                          <button
                            key={preset.path}
                            type="button"
                            onClick={() => setAvatar(preset.path)}
                            className={cn(
                              "h-9 w-9 rounded-full overflow-hidden border transition-all",
                              avatar === preset.path
                                ? "border-nexo-accent ring-2 ring-nexo-accent/30"
                                : "border-white/[0.12] opacity-70 hover:opacity-100"
                            )}
                          >
                            <img
                              src={assetPath(preset.path)}
                              alt={preset.label}
                              className="h-full w-full object-cover"
                            />
                          </button>
                        ))}
                        <label className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-[#0F1218] border border-white/[0.1] text-xs text-nexo-muted hover:text-nexo-text cursor-pointer">
                          <Upload className="h-3.5 w-3.5" />
                          <span>Subir</span>
                          <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="onb-name" className="text-xs font-medium text-nexo-muted">
                        Nombre completo
                      </label>
                      <Input id="onb-name" value={name} onChange={(e) => setName(e.target.value)} required />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="onb-prof" className="text-xs font-medium text-nexo-muted">
                        Profesión o actividad
                      </label>
                      <Input
                        id="onb-prof"
                        value={profession}
                        onChange={(e) => setProfession(e.target.value)}
                        placeholder="Ej. Diseñador, Programador, Fundador"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="onb-city" className="text-xs font-medium text-nexo-muted">
                        Ciudad
                      </label>
                      <Input id="onb-city" value={city} onChange={(e) => setCity(e.target.value)} required />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="onb-country" className="text-xs font-medium text-nexo-muted">
                        País
                      </label>
                      <Input id="onb-country" value={country} onChange={(e) => setCountry(e.target.value)} required />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="onb-cat" className="text-xs font-medium text-nexo-muted">
                        Categoría principal
                      </label>
                      <Select id="onb-cat" value={category} onChange={(e) => setCategory(e.target.value)}>
                        {CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </Select>
                    </div>
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-nexo-muted block">
                      Habilidades ({skills.length} seleccionadas)
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {SUGGESTED_SKILLS.map((skill) => {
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
                        Añadir
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="onb-offers" className="text-xs font-medium text-nexo-muted">
                        Qué puedes ofrecer
                      </label>
                      <Textarea
                        id="onb-offers"
                        rows={3}
                        value={offers}
                        onChange={(e) => setOffers(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="onb-seeks" className="text-xs font-medium text-nexo-muted">
                        Qué estás buscando
                      </label>
                      <Textarea
                        id="onb-seeks"
                        rows={3}
                        value={seeks}
                        onChange={(e) => setSeeks(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="onb-exp" className="text-xs font-medium text-nexo-muted">
                        Experiencia breve
                      </label>
                      <Input id="onb-exp" value={experience} onChange={(e) => setExperience(e.target.value)} />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="onb-int" className="text-xs font-medium text-nexo-muted">
                        Intereses (separados por coma)
                      </label>
                      <Input
                        id="onb-int"
                        value={interestsText}
                        onChange={(e) => setInterestsText(e.target.value)}
                      />
                    </div>
                  </div>
                </>
              )}

              {step === 3 && (
                <div className="space-y-3">
                  <p className="text-xs text-nexo-muted">
                    Selecciona los objetivos que quieres activar hoy. NEXO MATCH ajustará tus recomendaciones según esta selección.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {USER_GOALS.map((goal) => {
                      const active = goals.includes(goal);
                      return (
                        <button
                          key={goal}
                          type="button"
                          onClick={() => toggleGoal(goal)}
                          className={cn(
                            "flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium border transition-all",
                            active
                              ? "bg-nexo-accent/12 text-nexo-text border-nexo-accent/45"
                              : "bg-[#11141B] text-nexo-muted border-white/[0.08] hover:border-white/[0.16] hover:text-nexo-text"
                          )}
                        >
                          <span>{goal}</span>
                          <span
                            className={cn(
                              "flex h-5 w-5 items-center justify-center rounded-md border",
                              active
                                ? "bg-nexo-accent border-nexo-accent text-nexo-bg"
                                : "border-white/[0.15]"
                            )}
                          >
                            {active && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/[0.08]">
                {step > 1 ? (
                  <Button variant="ghost" onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3)}>
                    <ArrowLeft className="h-4 w-4" />
                    Atrás
                  </Button>
                ) : (
                  <button
                    type="button"
                    onClick={enterWithDemoProfile}
                    className="text-xs text-nexo-muted hover:text-nexo-text transition-colors"
                  >
                    Omitir y explorar demo
                  </button>
                )}

                {step < 3 ? (
                  <Button variant="primary" onClick={() => setStep((s) => (s + 1) as 1 | 2 | 3)}>
                    Continuar
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button type="submit" variant="primary">
                    <Sparkles className="h-4 w-4" />
                    Entrar a NEXO
                  </Button>
                )}
              </div>
            </form>
          </Card>
        </div>
      </main>
    </div>
  );
}
