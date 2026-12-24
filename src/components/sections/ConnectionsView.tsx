"use client";

import React, { useState } from "react";
import { Check, MapPin, MessageSquare, Sparkles, UserPlus, X } from "lucide-react";
import { useNexo } from "@/context/NexoContext";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { Tabs } from "@/components/ui/Tabs";
import { formatRelativeTime } from "@/lib/utils";

type ConnTab = "received" | "sent" | "accepted" | "recommended";

export function ConnectionsView() {
  const {
    state,
    matches,
    getProfileById,
    setSelectedProfile,
    acceptConnection,
    rejectConnection,
    cancelConnection,
    sendConnectionRequest,
    openChatWith,
  } = useNexo();

  const [tab, setTab] = useState<ConnTab>("received");

  const received = state.connections.filter((c) => c.status === "pending_received");
  const sent = state.connections.filter((c) => c.status === "pending_sent");
  const accepted = state.connections.filter((c) => c.status === "accepted");

  const connectedIds = new Set(state.connections.map((c) => c.profileId));
  const recommended = matches.filter((m) => !connectedIds.has(m.profile.id));

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-nexo-text">Conexiones</h1>
        <p className="text-sm text-nexo-muted mt-0.5">
          Gestiona solicitudes, contactos aceptados y personas recomendadas para expandir tu red.
        </p>
      </div>

      <Tabs
        value={tab}
        onChange={setTab}
        options={[
          { value: "received", label: "Recibidas", count: received.length },
          { value: "sent", label: "Enviadas", count: sent.length },
          { value: "accepted", label: "Aceptadas", count: accepted.length },
          { value: "recommended", label: "Recomendadas", count: recommended.length },
        ]}
      />

      {tab === "received" && (
        received.length === 0 ? (
          <Card className="p-10 text-center space-y-2">
            <p className="text-sm font-medium text-nexo-text">No tienes solicitudes pendientes</p>
            <p className="text-xs text-nexo-muted">
              Explora perfiles recomendados para iniciar nuevas conversaciones.
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {received.map((conn) => {
              const profile = getProfileById(conn.profileId);
              if (!profile) return null;
              return (
                <Card key={conn.id} className="p-5 space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProfile(profile)}
                      className="flex items-center gap-3 text-left min-w-0"
                    >
                      <Avatar src={profile.avatar} alt={profile.name} size="md" online />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-nexo-text truncate">{profile.name}</p>
                        <p className="text-xs text-nexo-muted truncate">{profile.profession}</p>
                        <p className="text-[11px] text-nexo-muted flex items-center gap-1 mt-0.5">
                          <MapPin className="h-3 w-3" />
                          {profile.city}
                        </p>
                      </div>
                    </button>
                    <span className="text-[10px] font-mono text-nexo-muted">
                      {formatRelativeTime(conn.createdAt)}
                    </span>
                  </div>

                  {conn.note && (
                    <p className="text-xs text-nexo-text/90 bg-[#11141B] border border-white/[0.06] rounded-lg p-3 leading-relaxed">
                      «{conn.note}»
                    </p>
                  )}

                  <div className="flex items-center gap-2">
                    <Button
                      variant="primary"
                      size="sm"
                      className="flex-1"
                      onClick={() => acceptConnection(profile.id)}
                    >
                      <Check className="h-4 w-4" />
                      Aceptar conexión
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => rejectConnection(profile.id)}
                    >
                      <X className="h-4 w-4" />
                      Rechazar
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        )
      )}

      {tab === "sent" && (
        sent.length === 0 ? (
          <Card className="p-10 text-center space-y-2">
            <p className="text-sm font-medium text-nexo-text">No hay solicitudes enviadas pendientes</p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sent.map((conn) => {
              const profile = getProfileById(conn.profileId);
              if (!profile) return null;
              return (
                <Card key={conn.id} className="p-4 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProfile(profile)}
                    className="flex items-center gap-3 text-left min-w-0"
                  >
                    <Avatar src={profile.avatar} alt={profile.name} size="md" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-nexo-text truncate">{profile.name}</p>
                      <p className="text-xs text-nexo-muted truncate">{profile.profession}</p>
                      <p className="text-[11px] text-nexo-muted mt-0.5">
                        Enviada · {formatRelativeTime(conn.createdAt)}
                      </p>
                    </div>
                  </button>
                  <Button variant="ghost" size="sm" onClick={() => cancelConnection(profile.id)}>
                    Cancelar
                  </Button>
                </Card>
              );
            })}
          </div>
        )
      )}

      {tab === "accepted" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {accepted.map((conn) => {
            const profile = getProfileById(conn.profileId);
            if (!profile) return null;
            return (
              <Card key={conn.id} interactive className="p-4 flex flex-col justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setSelectedProfile(profile)}
                  className="flex items-center gap-3 text-left min-w-0"
                >
                  <Avatar src={profile.avatar} alt={profile.name} size="md" online={profile.verified} />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-nexo-text truncate">{profile.name}</p>
                    <p className="text-xs text-nexo-muted truncate">{profile.profession}</p>
                    <p className="text-[11px] text-nexo-muted">{profile.city}</p>
                  </div>
                </button>

                <div className="flex flex-wrap gap-1.5">
                  {profile.skills.slice(0, 3).map((s) => (
                    <Badge key={s} variant="subtle">
                      {s}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-white/[0.06]">
                  <Button
                    variant="primary"
                    size="sm"
                    className="flex-1"
                    onClick={() => openChatWith(profile.id)}
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    Mensaje
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setSelectedProfile(profile)}>
                    Perfil
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {tab === "recommended" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recommended.map(({ profile, score, reasons }) => (
            <Card key={profile.id} interactive className="p-4 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProfile(profile)}
                    className="flex items-center gap-3 text-left min-w-0"
                  >
                    <Avatar src={profile.avatar} alt={profile.name} size="md" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-nexo-text truncate">{profile.name}</p>
                      <p className="text-xs text-nexo-muted truncate">{profile.profession}</p>
                    </div>
                  </button>
                  <Badge variant="accent">
                    <Sparkles className="h-3 w-3" />
                    {score}%
                  </Badge>
                </div>
                <p className="text-xs text-nexo-muted leading-relaxed">{reasons[0]}</p>
              </div>
              <div className="flex items-center gap-2 pt-2 border-t border-white/[0.06]">
                <Button
                  variant="primary"
                  size="sm"
                  className="flex-1"
                  onClick={() => sendConnectionRequest(profile.id)}
                >
                  <UserPlus className="h-3.5 w-3.5" />
                  Conectar
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setSelectedProfile(profile)}>
                  Ver
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
