/**
 * Cliente preparado para conectar NEXO con Supabase (PostgreSQL + Auth + Realtime).
 * En el MVP estático (sin variables NEXT_PUBLIC_SUPABASE_*), la app opera 100%
 * contra almacenamiento local persistente (localStorage) usando los mismos tipos.
 */
import type { Profile, Opportunity, Project, Connection, Message } from "./types";

export interface SupabaseConfig {
  url: string | undefined;
  anonKey: string | undefined;
}

export const supabaseConfig: SupabaseConfig = {
  url: process.env.NEXT_PUBLIC_SUPABASE_URL,
  anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
};

export function isSupabaseConfigured(): boolean {
  return Boolean(supabaseConfig.url && supabaseConfig.anonKey);
}

export interface NexoRepository {
  mode: "local" | "supabase";
  getProfiles: () => Promise<Profile[]>;
  getOpportunities: () => Promise<Opportunity[]>;
  getProjects: () => Promise<Project[]>;
  getConnections: () => Promise<Connection[]>;
  getMessages: (peerId: string) => Promise<Message[]>;
}

export function getDataModeLabel(): string {
  return isSupabaseConfigured()
    ? "Conectado a Supabase"
    : "Modo MVP local (listo para Supabase)";
}
