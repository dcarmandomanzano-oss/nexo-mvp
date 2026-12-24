"use client";

import React from "react";
import {
  Compass,
  FolderKanban,
  Home,
  MessageSquare,
  Plus,
  Sparkles,
  User,
  Users,
} from "lucide-react";
import { useNexo } from "@/context/NexoContext";
import type { AppSection } from "@/lib/supabase/types";
import { NexoLogo } from "./NexoLogo";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface NavItem {
  id: AppSection;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const { state, activeSection, setActiveSection } = useNexo();

  const pendingReceivedCount = state.connections.filter(
    (c) => c.status === "pending_received"
  ).length;

  const conversationCount = new Set(
    state.messages.map((m) =>
      m.senderId === state.currentUser.id ? m.receiverId : m.senderId
    )
  ).size;

  const desktopNav: NavItem[] = [
    { id: "dashboard", label: "Inicio", icon: Home },
    { id: "match", label: "NEXO MATCH", icon: Sparkles },
    { id: "discover", label: "Descubrir", icon: Compass },
    { id: "projects", label: "Proyectos", icon: FolderKanban },
    { id: "connections", label: "Conexiones", icon: Users, badge: pendingReceivedCount },
    { id: "messages", label: "Mensajes", icon: MessageSquare, badge: conversationCount },
    { id: "profile", label: "Perfil", icon: User },
  ];

  const mobileBottomNav: NavItem[] = [
    { id: "dashboard", label: "Inicio", icon: Home },
    { id: "discover", label: "Descubrir", icon: Compass },
    { id: "publish", label: "Publicar", icon: Plus },
    { id: "connections", label: "Conexiones", icon: Users, badge: pendingReceivedCount },
    { id: "profile", label: "Perfil", icon: User },
  ];

  return (
    <div className="min-h-screen bg-nexo-bg text-nexo-text flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 border-r border-white/[0.08] bg-[#0D1016] z-30">
        <div className="px-5 h-16 flex items-center border-b border-white/[0.06]">
          <button
            type="button"
            onClick={() => setActiveSection("dashboard")}
            className="focus:outline-none text-left"
          >
            <NexoLogo />
          </button>
        </div>

        <div className="p-4">
          <Button
            variant="primary"
            className="w-full justify-center"
            onClick={() => setActiveSection("publish")}
          >
            <Plus className="h-4 w-4" />
            Publicar oportunidad
          </Button>
        </div>

        <nav className="flex-1 px-3 space-y-1 overflow-y-auto" aria-label="Navegación principal">
          {desktopNav.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSection(item.id)}
                className={cn(
                  "w-full flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-white/[0.08] text-nexo-text border border-white/[0.08]"
                    : "text-nexo-muted hover:text-nexo-text hover:bg-white/[0.04] border border-transparent"
                )}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Icon
                    className={cn(
                      "h-4 w-4 shrink-0",
                      active ? "text-nexo-accent" : item.id === "match" ? "text-nexo-accent/80" : ""
                    )}
                  />
                  <span className="truncate">{item.label}</span>
                </span>
                {typeof item.badge === "number" && item.badge > 0 && (
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.5 text-[10px] font-mono leading-none",
                      active
                        ? "bg-nexo-accent text-nexo-bg font-semibold"
                        : "bg-white/[0.08] text-nexo-text"
                    )}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/[0.06]">
          <button
            type="button"
            onClick={() => setActiveSection("profile")}
            className="w-full flex items-center gap-3 rounded-xl p-2 hover:bg-white/[0.04] transition-colors text-left"
          >
            <Avatar src={state.currentUser.avatar} alt={state.currentUser.name} size="sm" online />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-nexo-text truncate">{state.currentUser.name}</p>
              <p className="text-[11px] text-nexo-muted truncate">{state.currentUser.city}</p>
            </div>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Mobile Top Bar */}
        <header className="lg:hidden sticky top-0 z-30 h-14 px-4 flex items-center justify-between border-b border-white/[0.08] bg-nexo-bg/90 backdrop-blur-md">
          <button
            type="button"
            onClick={() => setActiveSection("dashboard")}
            className="focus:outline-none"
          >
            <NexoLogo compact={false} />
          </button>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveSection("match")}
              aria-label="NEXO MATCH"
              className={cn(
                "inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium border transition-colors",
                activeSection === "match"
                  ? "bg-nexo-accent/15 text-nexo-accent border-nexo-accent/40"
                  : "bg-nexo-surface text-nexo-text border-white/[0.08]"
              )}
            >
              <Sparkles className="h-3.5 w-3.5 text-nexo-accent" />
              <span>Match</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveSection("projects")}
              aria-label="Proyectos"
              className={cn(
                "p-2 rounded-lg border transition-colors",
                activeSection === "projects"
                  ? "bg-white/[0.1] text-nexo-accent border-white/[0.15]"
                  : "bg-nexo-surface text-nexo-muted border-white/[0.08]"
              )}
            >
              <FolderKanban className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setActiveSection("messages")}
              aria-label="Mensajes"
              className={cn(
                "relative p-2 rounded-lg border transition-colors",
                activeSection === "messages"
                  ? "bg-white/[0.1] text-nexo-accent border-white/[0.15]"
                  : "bg-nexo-surface text-nexo-muted border-white/[0.08]"
              )}
            >
              <MessageSquare className="h-4 w-4" />
              {conversationCount > 0 && (
                <span className="absolute -top-1 -right-1 h-4 min-w-4 px-1 rounded-full bg-nexo-accent text-nexo-bg text-[9px] font-mono font-bold flex items-center justify-center">
                  {conversationCount}
                </span>
              )}
            </button>
          </div>
        </header>

        {/* Page Container */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 lg:py-8 pb-24 lg:pb-10">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Navegación móvil"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-white/[0.08] bg-[#0D1016]/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-5 h-16 max-w-lg mx-auto px-1">
          {mobileBottomNav.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            const isPublish = item.id === "publish";

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSection(item.id)}
                className={cn(
                  "relative flex flex-col items-center justify-center gap-1 text-[10px] font-medium transition-colors",
                  active ? "text-nexo-accent" : "text-nexo-muted"
                )}
              >
                {isPublish ? (
                  <span
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-xl transition-transform",
                      active
                        ? "bg-nexo-accent text-nexo-bg shadow-glow"
                        : "bg-nexo-accent/90 text-nexo-bg"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                ) : (
                  <>
                    <span className="relative">
                      <Icon className="h-5 w-5" />
                      {typeof item.badge === "number" && item.badge > 0 && (
                        <span className="absolute -top-1.5 -right-2 h-4 min-w-4 px-1 rounded-full bg-nexo-accent text-nexo-bg text-[9px] font-mono font-bold flex items-center justify-center">
                          {item.badge}
                        </span>
                      )}
                    </span>
                    <span className="leading-none">{item.label}</span>
                  </>
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
