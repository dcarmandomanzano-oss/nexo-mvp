"use client";

import React, { useMemo, useState } from "react";
import {
  Check,
  Clock,
  Filter,
  MapPin,
  MessageSquare,
  RotateCcw,
  Search,
  Sparkles,
  UserPlus,
} from "lucide-react";
import { useNexo } from "@/context/NexoContext";
import { CATEGORIES, OPPORTUNITY_TYPES } from "@/data/demoData";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Avatar } from "@/components/ui/Avatar";
import { Tabs } from "@/components/ui/Tabs";
import { formatRelativeTime } from "@/lib/utils";

export function DiscoverView() {
  const {
    state,
    matches,
    setSelectedProfile,
    getConnectionStatus,
    sendConnectionRequest,
    acceptConnection,
    openChatWith,
    getProfileById,
  } = useNexo();

  const [tab, setTab] = useState<"people" | "opportunities">("people");
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("all");
  const [category, setCategory] = useState("all");
  const [skill, setSkill] = useState("all");
  const [oppType, setOppType] = useState("all");

  const cities = useMemo(
    () => Array.from(new Set(state.profiles.map((p) => p.city))).sort(),
    [state.profiles]
  );

  const allSkills = useMemo(() => {
    const set = new Set<string>();
    state.profiles.forEach((p) => p.skills.forEach((s) => set.add(s)));
    state.opportunities.forEach((o) => o.requiredSkills.forEach((s) => set.add(s)));
    return Array.from(set).sort();
  }, [state.profiles, state.opportunities]);

  const scoreMap = useMemo(() => {
    const map = new Map<string, number>();
    matches.forEach((m) => map.set(m.profile.id, m.score));
    return map;
  }, [matches]);

  const filteredPeople = useMemo(() => {
    const q = query.trim().toLowerCase();
    return state.profiles.filter((p) => {
      if (city !== "all" && p.city !== city) return false;
      if (category !== "all" && p.category !== category) return false;
      if (skill !== "all" && !p.skills.some((s) => s.toLowerCase() === skill.toLowerCase())) {
        return false;
      }
      if (oppType !== "all") {
        const hasType = state.opportunities.some(
          (o) => o.authorId === p.id && o.type === oppType
        );
        if (!hasType) return false;
      }
      if (q) {
        const hay = `${p.name} ${p.profession} ${p.city} ${p.skills.join(" ")} ${p.offers} ${p.seeks}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [state.profiles, state.opportunities, query, city, category, skill, oppType]);

  const filteredOpportunities = useMemo(() => {
    const q = query.trim().toLowerCase();
    return state.opportunities.filter((o) => {
      if (city !== "all" && !o.location.toLowerCase().includes(city.toLowerCase())) return false;
      if (category !== "all" && o.category !== category) return false;
      if (skill !== "all" && !o.requiredSkills.some((s) => s.toLowerCase() === skill.toLowerCase())) {
        return false;
      }
      if (oppType !== "all" && o.type !== oppType) return false;
      if (q) {
        const hay = `${o.title} ${o.description} ${o.category} ${o.location} ${o.requiredSkills.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [state.opportunities, query, city, category, skill, oppType]);

  const hasActiveFilters =
    query !== "" || city !== "all" || category !== "all" || skill !== "all" || oppType !== "all";

  const clearFilters = () => {
    setQuery("");
    setCity("all");
    setCategory("all");
    setSkill("all");
    setOppType("all");
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-nexo-text">Descubrir</h1>
          <p className="text-sm text-nexo-muted mt-0.5">
            Explora personas con habilidades complementarias y oportunidades activas en la red.
          </p>
        </div>

        <Tabs
          value={tab}
          onChange={setTab}
          options={[
            { value: "people", label: "Personas", count: filteredPeople.length },
            { value: "opportunities", label: "Oportunidades", count: filteredOpportunities.length },
          ]}
        />
      </div>

      {/* Filter Bar */}
      <Card className="p-4 space-y-3">
        <div className="relative">
          <Search className="h-4 w-4 text-nexo-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              tab === "people"
                ? "Buscar por nombre, profesión, habilidad o qué ofrece..."
                : "Buscar oportunidades por título, habilidad o ciudad..."
            }
            className="pl-10"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          <Select aria-label="Filtrar por ciudad" value={city} onChange={(e) => setCity(e.target.value)}>
            <option value="all">Todas las ciudades</option>
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>

          <Select
            aria-label="Filtrar por categoría"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="all">Todas las categorías</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>

          <Select
            aria-label="Filtrar por habilidad"
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
          >
            <option value="all">Todas las habilidades</option>
            {allSkills.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </Select>

          <Select
            aria-label="Filtrar por tipo de oportunidad"
            value={oppType}
            onChange={(e) => setOppType(e.target.value)}
          >
            <option value="all">Todos los tipos</option>
            {OPPORTUNITY_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </Select>
        </div>

        {hasActiveFilters && (
          <div className="flex items-center justify-between pt-1 text-xs text-nexo-muted">
            <span className="flex items-center gap-1.5">
              <Filter className="h-3.5 w-3.5 text-nexo-accent" />
              Filtros activos
            </span>
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1 text-nexo-accent hover:underline"
            >
              <RotateCcw className="h-3 w-3" />
              Limpiar filtros
            </button>
          </div>
        )}
      </Card>

      {/* People Grid */}
      {tab === "people" && (
        filteredPeople.length === 0 ? (
          <Card className="p-10 text-center space-y-3">
            <p className="text-sm text-nexo-text font-medium">
              No encontramos perfiles con esa combinación de filtros.
            </p>
            <Button variant="secondary" size="sm" onClick={clearFilters}>
              Restablecer búsqueda
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredPeople.map((profile) => {
              const status = getConnectionStatus(profile.id);
              const score = scoreMap.get(profile.id) ?? 72;

              return (
                <Card key={profile.id} interactive className="p-4 flex flex-col justify-between gap-4">
                  <div className="space-y-3.5">
                    <div className="flex items-start justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProfile(profile)}
                        className="flex items-center gap-3 text-left min-w-0"
                      >
                        <Avatar src={profile.avatar} alt={profile.name} size="md" online={profile.verified} />
                        <div className="min-w-0">
                          <h3 className="text-sm font-semibold text-nexo-text truncate hover:text-nexo-accent transition-colors">
                            {profile.name}
                          </h3>
                          <p className="text-xs text-nexo-muted truncate">{profile.profession}</p>
                          <p className="text-[11px] text-nexo-muted flex items-center gap-1 mt-0.5">
                            <MapPin className="h-3 w-3 shrink-0" />
                            {profile.city}, {profile.country}
                          </p>
                        </div>
                      </button>
                      <Badge variant="accent">
                        <Sparkles className="h-3 w-3" />
                        {score}%
                      </Badge>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {profile.skills.slice(0, 4).map((s) => (
                        <Badge key={s} variant="subtle">
                          {s}
                        </Badge>
                      ))}
                    </div>

                    <div className="space-y-2 text-xs">
                      <div className="rounded-lg bg-[#11141B] border border-white/[0.06] p-2.5">
                        <span className="text-[10px] uppercase tracking-wider text-nexo-muted block mb-0.5">
                          Ofrece
                        </span>
                        <p className="text-nexo-text/90 line-clamp-2 leading-relaxed">{profile.offers}</p>
                      </div>
                      <div className="rounded-lg bg-[#11141B] border border-white/[0.06] p-2.5">
                        <span className="text-[10px] uppercase tracking-wider text-nexo-muted block mb-0.5">
                          Busca
                        </span>
                        <p className="text-nexo-text/90 line-clamp-2 leading-relaxed">{profile.seeks}</p>
                      </div>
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
                        Solicitud enviada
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

                    <Button variant="outline" size="sm" onClick={() => setSelectedProfile(profile)}>
                      Ver perfil
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        )
      )}

      {/* Opportunities Grid */}
      {tab === "opportunities" && (
        filteredOpportunities.length === 0 ? (
          <Card className="p-10 text-center space-y-3">
            <p className="text-sm text-nexo-text font-medium">
              No hay oportunidades que coincidan con los filtros actuales.
            </p>
            <Button variant="secondary" size="sm" onClick={clearFilters}>
              Mostrar todas
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredOpportunities.map((opp) => {
              const author = getProfileById(opp.authorId);
              const isMine = opp.authorId === state.currentUser.id;
              return (
                <Card key={opp.id} interactive className="p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Badge variant="accent">{opp.type}</Badge>
                        <Badge variant="subtle">{opp.collaborationType}</Badge>
                      </div>
                      <span className="text-[11px] font-mono text-nexo-muted">
                        {formatRelativeTime(opp.createdAt)}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-base font-semibold text-nexo-text leading-snug">{opp.title}</h3>
                      <p className="text-xs sm:text-sm text-nexo-muted mt-1.5 leading-relaxed">
                        {opp.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-nexo-muted">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {opp.location}
                      </span>
                      <span>· {opp.category}</span>
                      {opp.budget && (
                        <span className="font-mono text-nexo-text font-medium">· {opp.budget}</span>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {opp.requiredSkills.map((s) => (
                        <Badge key={s} variant="outline">
                          {s}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-3 border-t border-white/[0.06]">
                    {author && (
                      <button
                        type="button"
                        onClick={() => setSelectedProfile(author)}
                        className="flex items-center gap-2.5 text-left min-w-0"
                      >
                        <Avatar src={author.avatar} alt={author.name} size="sm" />
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-nexo-text truncate">
                            {author.name} {isMine && "(Tú)"}
                          </p>
                          <p className="text-[11px] text-nexo-muted truncate">{author.profession}</p>
                        </div>
                      </button>
                    )}

                    {!isMine ? (
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() =>
                          openChatWith(
                            opp.authorId,
                            `Hola! Vi tu publicación «${opp.title}» en NEXO y me gustaría conversar para explorar cómo aportar.`
                          )
                        }
                      >
                        <MessageSquare className="h-3.5 w-3.5" />
                        Iniciar chat
                      </Button>
                    ) : (
                      <Badge variant="subtle">Tu publicación</Badge>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        )
      )}
    </div>
  );
}
