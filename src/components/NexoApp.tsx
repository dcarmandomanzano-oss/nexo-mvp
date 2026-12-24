"use client";

import React from "react";
import { NexoProvider, useNexo } from "@/context/NexoContext";
import { AppShell } from "@/components/layout/AppShell";
import { ProfileModal } from "@/components/layout/ProfileModal";
import { ToastContainer } from "@/components/ui/Toast";
import { OnboardingView } from "@/components/sections/OnboardingView";
import { DashboardView } from "@/components/sections/DashboardView";
import { DiscoverView } from "@/components/sections/DiscoverView";
import { PublishView } from "@/components/sections/PublishView";
import { ConnectionsView } from "@/components/sections/ConnectionsView";
import { MessagesView } from "@/components/sections/MessagesView";
import { ProjectsView } from "@/components/sections/ProjectsView";
import { MatchView } from "@/components/sections/MatchView";
import { ProfileView } from "@/components/sections/ProfileView";

function NexoContent() {
  const { state, hydrated, activeSection } = useNexo();

  if (!hydrated) {
    return (
      <div className="min-h-screen bg-nexo-bg flex items-center justify-center">
        <div className="flex items-center gap-3 text-sm text-nexo-muted">
          <span className="h-2.5 w-2.5 rounded-full bg-nexo-accent animate-pulse" />
          Cargando NEXO...
        </div>
      </div>
    );
  }

  if (!state.hasCompletedOnboarding) {
    return (
      <>
        <OnboardingView />
        <ToastContainer />
      </>
    );
  }

  return (
    <>
      <AppShell>
        {activeSection === "dashboard" && <DashboardView />}
        {activeSection === "match" && <MatchView />}
        {activeSection === "discover" && <DiscoverView />}
        {activeSection === "publish" && <PublishView />}
        {activeSection === "projects" && <ProjectsView />}
        {activeSection === "connections" && <ConnectionsView />}
        {activeSection === "messages" && <MessagesView />}
        {activeSection === "profile" && <ProfileView />}
      </AppShell>
      <ProfileModal />
      <ToastContainer />
    </>
  );
}

export function NexoApp() {
  return (
    <NexoProvider>
      <NexoContent />
    </NexoProvider>
  );
}
