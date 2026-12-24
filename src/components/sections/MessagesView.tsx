"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, Info, Send, User } from "lucide-react";
import { useNexo } from "@/context/NexoContext";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Avatar } from "@/components/ui/Avatar";
import { cn, formatRelativeTime } from "@/lib/utils";

export function MessagesView() {
  const {
    state,
    activeChatPeerId,
    setActiveChatPeerId,
    sendMessage,
    getProfileById,
    setSelectedProfile,
  } = useNexo();

  const [draft, setDraft] = useState("");
  const [mobileShowThread, setMobileShowThread] = useState(Boolean(activeChatPeerId));
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const peerIds = useMemo(() => {
    const ids = new Set<string>();
    state.messages.forEach((m) => {
      const other = m.senderId === state.currentUser.id ? m.receiverId : m.senderId;
      ids.add(other);
    });
    state.connections
      .filter((c) => c.status === "accepted")
      .forEach((c) => ids.add(c.profileId));
    if (activeChatPeerId) ids.add(activeChatPeerId);
    return Array.from(ids);
  }, [state.messages, state.connections, state.currentUser.id, activeChatPeerId]);

  const selectedPeerId = activeChatPeerId || peerIds[0] || null;
  const selectedPeer = selectedPeerId ? getProfileById(selectedPeerId) : undefined;

  const threadMessages = useMemo(() => {
    if (!selectedPeerId) return [];
    return state.messages.filter(
      (m) =>
        (m.senderId === state.currentUser.id && m.receiverId === selectedPeerId) ||
        (m.senderId === selectedPeerId && m.receiverId === state.currentUser.id)
    );
  }, [state.messages, state.currentUser.id, selectedPeerId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [threadMessages.length]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPeerId || !draft.trim()) return;
    sendMessage(selectedPeerId, draft);
    setDraft("");
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-nexo-text">Mensajes</h1>
          <p className="text-sm text-nexo-muted mt-0.5">
            Conversa directo con tus conexiones y autores de oportunidades.
          </p>
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#11141B] border border-white/[0.08] px-3 py-1.5 text-[11px] text-nexo-muted">
          <Info className="h-3.5 w-3.5 text-nexo-accent shrink-0" />
          Mensajería simulada local para demo
        </div>
      </div>

      <Card className="overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[540px] max-h-[680px]">
        {/* Conversation List */}
        <div
          className={cn(
            "md:col-span-4 border-r border-white/[0.08] flex flex-col bg-[#12151C]",
            mobileShowThread ? "hidden md:flex" : "flex"
          )}
        >
          <div className="px-4 py-3 border-b border-white/[0.08] text-xs font-medium text-nexo-muted">
            Conversaciones ({peerIds.length})
          </div>
          <div className="flex-1 overflow-y-auto divide-y divide-white/[0.06]">
            {peerIds.map((pid) => {
              const peer = getProfileById(pid);
              if (!peer) return null;
              const msgs = state.messages.filter(
                (m) =>
                  (m.senderId === pid && m.receiverId === state.currentUser.id) ||
                  (m.senderId === state.currentUser.id && m.receiverId === pid)
              );
              const lastMsg = msgs[msgs.length - 1];
              const active = pid === selectedPeerId;

              return (
                <button
                  key={pid}
                  type="button"
                  onClick={() => {
                    setActiveChatPeerId(pid);
                    setMobileShowThread(true);
                  }}
                  className={cn(
                    "w-full text-left px-4 py-3.5 flex items-center gap-3 transition-colors",
                    active ? "bg-white/[0.07]" : "hover:bg-white/[0.03]"
                  )}
                >
                  <Avatar src={peer.avatar} alt={peer.name} size="sm" online={peer.verified} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-medium text-nexo-text truncate">{peer.name}</p>
                      {lastMsg && (
                        <span className="text-[10px] font-mono text-nexo-muted shrink-0">
                          {formatRelativeTime(lastMsg.createdAt)}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-nexo-muted truncate mt-0.5">
                      {lastMsg ? lastMsg.text : `Inicia una conversación sobre ${peer.category.toLowerCase()}`}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Thread */}
        <div
          className={cn(
            "md:col-span-8 flex flex-col bg-nexo-surface min-h-[480px]",
            mobileShowThread ? "flex" : "hidden md:flex"
          )}
        >
          {selectedPeer ? (
            <>
              <div className="px-4 py-3 border-b border-white/[0.08] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <button
                    type="button"
                    onClick={() => setMobileShowThread(false)}
                    aria-label="Volver a conversaciones"
                    className="md:hidden p-1.5 rounded-lg text-nexo-muted hover:text-nexo-text hover:bg-white/[0.06]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <Avatar src={selectedPeer.avatar} alt={selectedPeer.name} size="sm" online />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-nexo-text truncate">{selectedPeer.name}</p>
                    <p className="text-[11px] text-nexo-muted truncate">
                      {selectedPeer.profession} · {selectedPeer.city}
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setSelectedProfile(selectedPeer)}>
                  <User className="h-3.5 w-3.5" />
                  Ver perfil
                </Button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {threadMessages.length === 0 && (
                  <div className="text-center py-10 space-y-1">
                    <p className="text-sm font-medium text-nexo-text">
                      Inicia la conversación con {selectedPeer.name}
                    </p>
                    <p className="text-xs text-nexo-muted">
                      Escribe un mensaje concreto sobre cómo podrían colaborar.
                    </p>
                  </div>
                )}

                {threadMessages.map((msg) => {
                  const mine = msg.senderId === state.currentUser.id;
                  return (
                    <div key={msg.id} className={cn("flex flex-col", mine ? "items-end" : "items-start")}>
                      <div
                        className={cn(
                          "max-w-[82%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                          mine
                            ? "bg-nexo-accent text-nexo-bg font-medium rounded-br-md"
                            : "bg-[#11141B] text-nexo-text border border-white/[0.08] rounded-bl-md"
                        )}
                      >
                        {msg.text}
                      </div>
                      <span className="text-[10px] font-mono text-nexo-muted mt-1 px-1">
                        {formatRelativeTime(msg.createdAt)}
                        {msg.isSimulated ? " · respuesta demo" : ""}
                      </span>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>

              <form onSubmit={handleSend} className="p-3 border-t border-white/[0.08] flex gap-2">
                <Input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={`Escribe un mensaje a ${selectedPeer.name.split(" ")[0]}...`}
                />
                <Button type="submit" variant="primary" disabled={!draft.trim()}>
                  <Send className="h-4 w-4" />
                  <span className="hidden sm:inline">Enviar</span>
                </Button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center p-8 text-sm text-nexo-muted">
              Selecciona una conversación para comenzar.
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
