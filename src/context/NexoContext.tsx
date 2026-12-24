"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { createInitialAppState } from "@/data/demoData";
import { computeMatches } from "@/lib/nexoMatch";
import type {
  AppSection,
  AppState,
  ConnectionStatus,
  MatchResult,
  Opportunity,
  Profile,
  Project,
} from "@/lib/supabase/types";

const STORAGE_KEY = "nexo_mvp_state_v1";

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
}

interface NexoContextValue {
  state: AppState;
  hydrated: boolean;
  matches: MatchResult[];
  activeSection: AppSection;
  setActiveSection: (section: AppSection) => void;
  activeChatPeerId: string | null;
  setActiveChatPeerId: (id: string | null) => void;
  openChatWith: (profileId: string, contextIntro?: string) => void;
  selectedProfile: Profile | null;
  setSelectedProfile: (profile: Profile | null) => void;
  toasts: ToastItem[];
  showToast: (title: string, description?: string) => void;
  dismissToast: (id: string) => void;
  // Actions
  completeOnboarding: (profile: Profile) => void;
  enterWithDemoProfile: () => void;
  reopenOnboarding: () => void;
  updateProfile: (updates: Partial<Profile>) => void;
  publishOpportunity: (opp: Omit<Opportunity, "id" | "authorId" | "createdAt">) => Opportunity;
  sendConnectionRequest: (profileId: string, note?: string) => void;
  acceptConnection: (profileId: string) => void;
  rejectConnection: (profileId: string) => void;
  cancelConnection: (profileId: string) => void;
  getConnectionStatus: (profileId: string) => ConnectionStatus | null;
  sendMessage: (receiverId: string, text: string) => void;
  applyToProject: (projectId: string, role: string, message: string) => void;
  createProject: (project: Omit<Project, "id" | "founderId" | "participantIds" | "createdAt">) => Project;
  resetDemoData: () => void;
  getProfileById: (id: string) => Profile | undefined;
}

const NexoContext = createContext<NexoContextValue | null>(null);

function generateSimulatedReply(peer: Profile, userText: string): string {
  const lower = userText.toLowerCase();
  if (lower.includes("reun") || lower.includes("llamada") || lower.includes("café") || lower.includes("cafe")) {
    return `¡Me parece excelente! Esta semana tengo disponibilidad en la tarde. ¿Te acomoda coordinar una videollamada de 20 minutos para ver detalles?`;
  }
  if (lower.includes("precio") || lower.includes("presupuesto") || lower.includes("cotiz") || lower.includes("cuanto")) {
    return `Podemos adaptarlo según el alcance. Si me compartes tus objetivos principales, te preparo una propuesta concreta hoy mismo.`;
  }
  if (lower.includes("socio") || lower.includes("colabor") || lower.includes("proyecto") || lower.includes("oportunidad")) {
    return `Me interesa mucho explorar esta colaboración. Desde mi lado en ${peer.category.toLowerCase()} puedo aportar con ${peer.skills.slice(0, 2).join(" y ")}. ¿En qué etapa están hoy?`;
  }
  return `¡Gracias por escribir! Revisé tu perfil en NEXO y veo muy buena complementariedad con lo que estoy trabajando en ${peer.city}. Cuéntame un poco más de lo que tienes en mente.`;
}

export function NexoProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(() => createInitialAppState());
  const [hydrated, setHydrated] = useState(false);
  const [activeSection, setActiveSection] = useState<AppSection>("dashboard");
  const [activeChatPeerId, setActiveChatPeerId] = useState<string | null>("p-mateo");
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as AppState;
        if (parsed && parsed.currentUser && Array.isArray(parsed.profiles)) {
          setState(parsed);
        }
      }
    } catch {
      // ignore corrupted localStorage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state, hydrated]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((title: string, description?: string) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { id, title, description }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const matches = useMemo(
    () => computeMatches(state.currentUser, state.profiles, state.opportunities),
    [state.currentUser, state.profiles, state.opportunities]
  );

  const getProfileById = useCallback(
    (id: string) => {
      if (id === state.currentUser.id) return state.currentUser;
      return state.profiles.find((p) => p.id === id);
    },
    [state.currentUser, state.profiles]
  );

  const getConnectionStatus = useCallback(
    (profileId: string): ConnectionStatus | null => {
      const found = state.connections.find((c) => c.profileId === profileId);
      return found ? found.status : null;
    },
    [state.connections]
  );

  const completeOnboarding = useCallback(
    (profile: Profile) => {
      setState((prev) => ({
        ...prev,
        hasCompletedOnboarding: true,
        currentUser: profile,
      }));
      setActiveSection("dashboard");
      showToast("Perfil creado en NEXO", `Bienvenido, ${profile.name}. Calculamos tus recomendaciones de NEXO MATCH.`);
    },
    [showToast]
  );

  const enterWithDemoProfile = useCallback(() => {
    setState((prev) => ({
      ...prev,
      hasCompletedOnboarding: true,
    }));
    setActiveSection("dashboard");
    showToast("Perfil demo activado", "Ya puedes explorar conexiones, oportunidades y NEXO MATCH.");
  }, [showToast]);

  const reopenOnboarding = useCallback(() => {
    setState((prev) => ({
      ...prev,
      hasCompletedOnboarding: false,
    }));
  }, []);

  const updateProfile = useCallback(
    (updates: Partial<Profile>) => {
      setState((prev) => ({
        ...prev,
        currentUser: { ...prev.currentUser, ...updates },
      }));
      showToast("Perfil actualizado", "Tus puntajes de NEXO MATCH se recalcularon automáticamente.");
    },
    [showToast]
  );

  const publishOpportunity = useCallback(
    (oppInput: Omit<Opportunity, "id" | "authorId" | "createdAt">) => {
      const newOpp: Opportunity = {
        ...oppInput,
        id: `opp-${Date.now()}`,
        authorId: state.currentUser.id,
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        opportunities: [newOpp, ...prev.opportunities],
        activities: [
          {
            id: `act-${Date.now()}`,
            kind: "opportunity",
            title: "Publicaste una oportunidad",
            detail: `${newOpp.type}: ${newOpp.title}`,
            createdAt: newOpp.createdAt,
            targetSection: "discover",
          },
          ...prev.activities,
        ],
      }));
      showToast("Oportunidad publicada", "Ya está visible en Descubrir y en tu Dashboard.");
      return newOpp;
    },
    [state.currentUser.id, showToast]
  );

  const sendConnectionRequest = useCallback(
    (profileId: string, note?: string) => {
      const target = state.profiles.find((p) => p.id === profileId);
      setState((prev) => {
        const exists = prev.connections.find((c) => c.profileId === profileId);
        if (exists && exists.status !== "rejected") return prev;
        const filtered = prev.connections.filter((c) => c.profileId !== profileId);
        const now = new Date().toISOString();
        return {
          ...prev,
          connections: [
            {
              id: `conn-${Date.now()}`,
              profileId,
              status: "pending_sent",
              note: note || "Hola, me gustaría conectar en NEXO para explorar posibles colaboraciones.",
              createdAt: now,
            },
            ...filtered,
          ],
          activities: [
            {
              id: `act-${Date.now()}`,
              kind: "connection",
              title: "Solicitud de conexión enviada",
              detail: `Enviaste una solicitud a ${target?.name ?? "este perfil"}.`,
              createdAt: now,
              targetSection: "connections",
            },
            ...prev.activities,
          ],
        };
      });
      showToast("Solicitud enviada", `Conectando con ${target?.name ?? "el perfil"}.`);
    },
    [state.profiles, showToast]
  );

  const acceptConnection = useCallback(
    (profileId: string) => {
      const target = state.profiles.find((p) => p.id === profileId);
      const now = new Date().toISOString();
      setState((prev) => ({
        ...prev,
        connections: prev.connections.map((c) =>
          c.profileId === profileId ? { ...c, status: "accepted" } : c
        ),
        activities: [
          {
            id: `act-${Date.now()}`,
            kind: "connection",
            title: "Nueva conexión aceptada",
            detail: `Ahora estás conectado con ${target?.name ?? "este perfil"}. Ya pueden conversar.`,
            createdAt: now,
            targetSection: "messages",
          },
          ...prev.activities,
        ],
      }));
      showToast("Conexión aceptada", `Ya puedes escribirle directamente a ${target?.name ?? "esta persona"}.`);
    },
    [state.profiles, showToast]
  );

  const rejectConnection = useCallback(
    (profileId: string) => {
      setState((prev) => ({
        ...prev,
        connections: prev.connections.filter((c) => c.profileId !== profileId),
      }));
      showToast("Solicitud descartada");
    },
    [showToast]
  );

  const cancelConnection = useCallback(
    (profileId: string) => {
      setState((prev) => ({
        ...prev,
        connections: prev.connections.filter((c) => c.profileId !== profileId),
      }));
      showToast("Solicitud cancelada");
    },
    [showToast]
  );

  const sendMessage = useCallback(
    (receiverId: string, text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      const now = new Date().toISOString();
      const peer = state.profiles.find((p) => p.id === receiverId);

      const newMsg = {
        id: `msg-${Date.now()}`,
        senderId: state.currentUser.id,
        receiverId,
        text: trimmed,
        createdAt: now,
      };

      setState((prev) => ({
        ...prev,
        messages: [...prev.messages, newMsg],
        activities: [
          {
            id: `act-${Date.now()}`,
            kind: "message",
            title: `Mensaje enviado a ${peer?.name ?? "contacto"}`,
            detail: `«${trimmed.slice(0, 72)}${trimmed.length > 72 ? "…" : ""}»`,
            createdAt: now,
            targetSection: "messages",
          },
          ...prev.activities,
        ],
      }));

      if (peer) {
        window.setTimeout(() => {
          const reply = {
            id: `msg-sim-${Date.now()}`,
            senderId: peer.id,
            receiverId: state.currentUser.id,
            text: generateSimulatedReply(peer, trimmed),
            createdAt: new Date().toISOString(),
            isSimulated: true,
          };
          setState((prev) => ({
            ...prev,
            messages: [...prev.messages, reply],
          }));
        }, 650);
      }
    },
    [state.currentUser.id, state.profiles]
  );

  const openChatWith = useCallback(
    (profileId: string, contextIntro?: string) => {
      if (profileId === state.currentUser.id) {
        setActiveSection("profile");
        return;
      }
      setActiveChatPeerId(profileId);
      setActiveSection("messages");
      if (contextIntro) {
        const hasMessages = state.messages.some(
          (m) =>
            (m.senderId === profileId && m.receiverId === state.currentUser.id) ||
            (m.senderId === state.currentUser.id && m.receiverId === profileId)
        );
        if (!hasMessages) {
          sendMessage(profileId, contextIntro);
        }
      }
    },
    [state.currentUser.id, state.messages, sendMessage]
  );

  const applyToProject = useCallback(
    (projectId: string, role: string, message: string) => {
      const project = state.projects.find((p) => p.id === projectId);
      const now = new Date().toISOString();
      setState((prev) => {
        if (prev.projectApplications.some((a) => a.projectId === projectId)) return prev;
        return {
          ...prev,
          projectApplications: [
            { projectId, role, message, createdAt: now },
            ...prev.projectApplications,
          ],
          activities: [
            {
              id: `act-${Date.now()}`,
              kind: "project",
              title: `Solicitud enviada a ${project?.name ?? "proyecto"}`,
              detail: `Te postulaste como ${role}.`,
              createdAt: now,
              targetSection: "projects",
            },
            ...prev.activities,
          ],
        };
      });
      showToast("Participación solicitada", `Enviamos tu solicitud a ${project?.name ?? "el proyecto"}.`);
    },
    [state.projects, showToast]
  );

  const createProject = useCallback(
    (projectInput: Omit<Project, "id" | "founderId" | "participantIds" | "createdAt">) => {
      const now = new Date().toISOString();
      const newProject: Project = {
        ...projectInput,
        id: `proj-${Date.now()}`,
        founderId: state.currentUser.id,
        participantIds: [state.currentUser.id],
        createdAt: now,
      };
      setState((prev) => ({
        ...prev,
        projects: [newProject, ...prev.projects],
        activities: [
          {
            id: `act-${Date.now()}`,
            kind: "project",
            title: "Creaste un proyecto colaborativo",
            detail: `${newProject.name} (${newProject.status})`,
            createdAt: now,
            targetSection: "projects",
          },
          ...prev.activities,
        ],
      }));
      showToast("Proyecto creado", `${newProject.name} ya está disponible para colaboradores.`);
      return newProject;
    },
    [state.currentUser.id, showToast]
  );

  const resetDemoData = useCallback(() => {
    const fresh = createInitialAppState();
    fresh.hasCompletedOnboarding = true;
    setState(fresh);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    showToast("Datos demo restaurados", "Se restablecieron perfiles, oportunidades y conversaciones iniciales.");
  }, [showToast]);

  return (
    <NexoContext.Provider
      value={{
        state,
        hydrated,
        matches,
        activeSection,
        setActiveSection,
        activeChatPeerId,
        setActiveChatPeerId,
        openChatWith,
        selectedProfile,
        setSelectedProfile,
        toasts,
        showToast,
        dismissToast,
        completeOnboarding,
        enterWithDemoProfile,
        reopenOnboarding,
        updateProfile,
        publishOpportunity,
        sendConnectionRequest,
        acceptConnection,
        rejectConnection,
        cancelConnection,
        getConnectionStatus,
        sendMessage,
        applyToProject,
        createProject,
        resetDemoData,
        getProfileById,
      }}
    >
      {children}
    </NexoContext.Provider>
  );
}

export function useNexo() {
  const ctx = useContext(NexoContext);
  if (!ctx) throw new Error("useNexo debe usarse dentro de NexoProvider");
  return ctx;
}
