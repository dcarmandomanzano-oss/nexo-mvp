"use client";

import React, { useMemo, useState } from "react";
import { Check, Clock, Cpu, MapPin, MessageSquare, Sparkles, UserPlus } from "lucide-react";
import { useNexo } from "@/context/NexoContext";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { Select } from "@/components/ui/Select";

export function MatchView() {
  const {
    state,
    matches,
    setSelectedProfile,
    getConnectionStatus,
    sendConnectionRequest,
    acceptConnection,
    openChatWith,
    setActiveSection,
  } = useNexo();

  const [minScore, setMinScore] = useState("0");
  const [cityFilter, setCityFilter] = useState("all");

  const cities = useMemo(
    () => Array.from(new Set(state.profiles.map((p) => p.city))).sort(),
    [state.profiles]
  );

  const filteredMatches = useMemo(() => {
    const threshold = Number(minScore);
    return matches.filter((m) => {
      if (m.score < threshold) return false;
      if (cityFilter !== "all" && m.profile.city !== cityFilter) return false;
      return true;
    });
  }, [matches, minScore, cityFilter]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-nexo-accent/12 border border-nexo-accent/30 px-2.5 py-0.5 text-[11px] font-mono text-nexo-accent mb-2">
            <Sparkles className="h-3 w-3" />
            NEXO MATCH
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-nexo-text">
            Compatibilidad inteligente para tu perfil
          </h1>
          <p className="text-sm text-nexo-muted mt-1">
            Comparamos tus habilidades, intereses, ubicación, lo que ofreces y lo que buscas contra toda la red.
          </p>
        </div>

        <Button variant="outline" size="sm" onClick={() => setActiveSection("profile")}>
          Ajustar mi perfil
        </Button>
      </div>

      {/* Honest MVP notice + filters */}
      <Card className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-2.5 text-xs text-nexo-muted max-w-xl">
          <Cpu className="h-4 w-4 text-nexo-accent shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong className="text-nexo-text font-medium">Motor local de reglas y puntuación (MVP):</strong>{" "}
            calcula compatibilidad en tiempo real con tus datos reales de perfil sin fingir una IA externa conectada. Arquitectura lista para embeddings en producción.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Select
            aria-label="Filtrar por puntaje mínimo"
            value={minScore}
            onChange={(e) => setMinScore(e.target.value)}
            className="w-36"
          >
            <option value="0">Todos (%)</option>
            <option value="75">75%+ afinidad</option>
            <option value="85">85%+ afinidad</option>
          </Select>

          <Select
            aria-label="Filtrar por ciudad"
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
            className="w-40"
          >
            <option value="all">Todas las ciudades</option>
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
        </div>
      </Card>

      {/* Ranked Match List */}
      <div className="space-y-3.5">
        {filteredMatches.map(({ profile, score, reasons, complementarySkills }, idx) => {
          const status = getConnectionStatus(profile.id);

          return (
            <Card key={profile.id} interactive className="p-5">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                <div className="flex items-start gap-4 min-w-0 flex-1">
                  <div className="relative">
                    <Avatar src={profile.avatar} alt={profile.name} size="lg" online={profile.verified} />
                    <span className="absolute -top-1.5 -left-1.5 h-5 min-w-5 px-1 rounded-md bg-[#0B0D12] border border-white/[0.14] text-[10px] font-mono text-nexo-muted flex items-center justify-center">
                      #{idx + 1}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedProfile(profile)}
                        className="text-base font-semibold text-nexo-text hover:text-nexo-accent transition-colors text-left"
                      >
                        {profile.name}
                      </button>
                      <Badge variant="accent">{score}% Match</Badge>
                      <span className="text-xs text-nexo-muted flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {profile.city}, {profile.country}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-nexo-muted">{profile.profession}</p>

                    {/* Progress bar */}
                    <div className="h-1.5 w-full max-w-sm rounded-full bg-white/[0.06] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-nexo-accent transition-all duration-500"
                        style={{ width: `${score}%` }}
                      />
                    </div>

                    <div className="rounded-xl bg-[#11141B] border border-white/[0.06] p-3 space-y-1">
                      {reasons.map((r) => (
                        <p key={r} className="text-xs text-nexo-text/90 flex items-start gap-2">
                          <span className="text-nexo-accent">•</span>
                          <span>{r}</span>
                        </p>
                      ))}
                    </div>

                    {complementarySkills.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] text-nexo-muted mr-1">Complementa con:</span>
                        {complementarySkills.map((s) => (
                          <Badge key={s} variant="subtle">
                            {s}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex sm:flex-row lg:flex-col items-stretch gap-2 shrink-0 lg:w-44">
                  {status === "accepted" ? (
                    <Button variant="secondary" size="sm" onClick={() => openChatWith(profile.id)}>
                      <MessageSquare className="h-3.5 w-3.5 text-nexo-accent" />
                      Conversar
                    </Button>
                  ) : status === "pending_sent" ? (
                    <Button variant="secondary" size="sm" disabled>
                      <Clock className="h-3.5 w-3.5" />
                      Solicitud enviada
                    </Button>
                  ) : status === "pending_received" ? (
                    <Button variant="primary" size="sm" onClick={() => acceptConnection(profile.id)}>
                      <Check className="h-3.5 w-3.5" />
                      Aceptar conexión
                    </Button>
                  ) : (
                    <Button variant="primary" size="sm" onClick={() => sendConnectionRequest(profile.id)}>
                      <UserPlus className="h-3.5 w-3.5" />
                      Conectar
                    </Button>
                  )}

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      openChatWith(
                        profile.id,
                        `Hola ${profile.name.split(" ")[0]}, NEXO MATCH nos mostró un ${score}% de compatibilidad. Me gustaría conversar sobre cómo colaborar.`
                      )
                    }
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    Enviar mensaje
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
