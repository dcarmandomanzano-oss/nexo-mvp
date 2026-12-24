"use client";

import React from "react";
import { Check, Clock, MapPin, MessageSquare, Sparkles, UserPlus, Briefcase } from "lucide-react";
import { useNexo } from "@/context/NexoContext";
import { Dialog } from "@/components/ui/Dialog";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export function ProfileModal() {
  const {
    selectedProfile,
    setSelectedProfile,
    matches,
    getConnectionStatus,
    sendConnectionRequest,
    acceptConnection,
    openChatWith,
    state,
  } = useNexo();

  if (!selectedProfile) return null;

  const isMe = selectedProfile.id === state.currentUser.id;
  const connStatus = getConnectionStatus(selectedProfile.id);
  const matchInfo = matches.find((m) => m.profile.id === selectedProfile.id);

  return (
    <Dialog
      open={Boolean(selectedProfile)}
      onClose={() => setSelectedProfile(null)}
      title={selectedProfile.name}
      subtitle={selectedProfile.profession}
    >
      <div className="space-y-5">
        <div className="flex items-start gap-4">
          <Avatar src={selectedProfile.avatar} alt={selectedProfile.name} size="xl" online={selectedProfile.verified} />
          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="subtle">
                <MapPin className="h-3 w-3" />
                {selectedProfile.city}, {selectedProfile.country}
              </Badge>
              <Badge variant="outline">{selectedProfile.category}</Badge>
              {matchInfo && (
                <Badge variant="accent">
                  <Sparkles className="h-3 w-3" />
                  {matchInfo.score}% Match
                </Badge>
              )}
            </div>
            <p className="text-sm text-nexo-text/90 leading-relaxed">{selectedProfile.bio}</p>
            {selectedProfile.availability && (
              <p className="text-xs text-nexo-accent/90 flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-nexo-accent" />
                {selectedProfile.availability}
              </p>
            )}
          </div>
        </div>

        {matchInfo && !isMe && (
          <div className="rounded-xl bg-[#11141B] border border-nexo-accent/20 p-3.5 space-y-1.5">
            <p className="text-xs font-medium text-nexo-accent flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              Por qué NEXO MATCH recomienda esta conexión
            </p>
            <ul className="space-y-1 text-xs text-nexo-muted">
              {matchInfo.reasons.map((reason) => (
                <li key={reason} className="flex items-start gap-2">
                  <span className="text-nexo-accent mt-0.5">•</span>
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="rounded-xl bg-[#11141B] border border-white/[0.06] p-3.5">
            <p className="text-[11px] uppercase tracking-wider text-nexo-muted mb-1">Qué ofrece</p>
            <p className="text-sm text-nexo-text leading-relaxed">{selectedProfile.offers}</p>
          </div>
          <div className="rounded-xl bg-[#11141B] border border-white/[0.06] p-3.5">
            <p className="text-[11px] uppercase tracking-wider text-nexo-muted mb-1">Qué busca</p>
            <p className="text-sm text-nexo-text leading-relaxed">{selectedProfile.seeks}</p>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium text-nexo-muted flex items-center gap-1.5">
            <Briefcase className="h-3.5 w-3.5" />
            Experiencia
          </p>
          <p className="text-sm text-nexo-text/90 leading-relaxed">{selectedProfile.experience}</p>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium text-nexo-muted">Habilidades</p>
          <div className="flex flex-wrap gap-1.5">
            {selectedProfile.skills.map((skill) => (
              <Badge key={skill}>{skill}</Badge>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium text-nexo-muted">Objetivos en NEXO</p>
          <div className="flex flex-wrap gap-1.5">
            {selectedProfile.goals.map((goal) => (
              <Badge key={goal} variant="outline">
                {goal}
              </Badge>
            ))}
          </div>
        </div>

        {!isMe && (
          <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-white/[0.08]">
            {connStatus === "accepted" ? (
              <Button variant="secondary" disabled className="flex-1 sm:flex-none">
                <Check className="h-4 w-4 text-nexo-accent" />
                Conectado
              </Button>
            ) : connStatus === "pending_sent" ? (
              <Button variant="secondary" disabled className="flex-1 sm:flex-none">
                <Clock className="h-4 w-4 text-nexo-muted" />
                Solicitud enviada
              </Button>
            ) : connStatus === "pending_received" ? (
              <Button
                variant="primary"
                className="flex-1 sm:flex-none"
                onClick={() => acceptConnection(selectedProfile.id)}
              >
                <Check className="h-4 w-4" />
                Aceptar solicitud
              </Button>
            ) : (
              <Button
                variant="primary"
                className="flex-1 sm:flex-none"
                onClick={() => sendConnectionRequest(selectedProfile.id)}
              >
                <UserPlus className="h-4 w-4" />
                Conectar
              </Button>
            )}

            <Button
              variant="outline"
              className="flex-1 sm:flex-none"
              onClick={() => {
                const id = selectedProfile.id;
                setSelectedProfile(null);
                openChatWith(id);
              }}
            >
              <MessageSquare className="h-4 w-4" />
              Enviar mensaje
            </Button>
          </div>
        )}
      </div>
    </Dialog>
  );
}
