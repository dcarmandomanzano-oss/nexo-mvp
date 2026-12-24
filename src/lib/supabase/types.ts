export type UserGoal =
  | "Buscar socios"
  | "Encontrar clientes"
  | "Ofrecer servicios"
  | "Encontrar colaboradores"
  | "Aprender habilidades"
  | "Crear un negocio"
  | "Encontrar oportunidades laborales";

export type OpportunityType =
  | "Busco socio"
  | "Ofrezco servicio"
  | "Busco colaborador"
  | "Tengo una idea de negocio"
  | "Necesito ayuda"
  | "Busco inversión";

export type CollaborationType =
  | "Socio / Equity"
  | "Proyecto puntual"
  | "Retainer mensual"
  | "Colaboración abierta"
  | "Inversión / Capital";

export type ProjectStatus =
  | "Buscando equipo"
  | "En construcción"
  | "En validación"
  | "Lanzado";

export type ConnectionStatus = "pending_received" | "pending_sent" | "accepted" | "rejected";

export type AppSection =
  | "dashboard"
  | "match"
  | "discover"
  | "publish"
  | "projects"
  | "connections"
  | "messages"
  | "profile";

export interface Profile {
  id: string;
  name: string;
  avatar: string;
  city: string;
  country: string;
  profession: string;
  category: string;
  skills: string[];
  experience: string;
  interests: string[];
  offers: string;
  seeks: string;
  goals: UserGoal[];
  bio: string;
  verified?: boolean;
  availability?: string;
  createdAt: string;
}

export interface Opportunity {
  id: string;
  authorId: string;
  type: OpportunityType;
  title: string;
  description: string;
  category: string;
  location: string;
  budget?: string;
  requiredSkills: string[];
  collaborationType: CollaborationType;
  createdAt: string;
}

export interface ProjectApplication {
  projectId: string;
  role: string;
  message: string;
  createdAt: string;
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  founderId: string;
  participantIds: string[];
  neededSkills: string[];
  status: ProjectStatus;
  category: string;
  city: string;
  createdAt: string;
}

export interface Connection {
  id: string;
  profileId: string;
  status: ConnectionStatus;
  note?: string;
  createdAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  createdAt: string;
  isSimulated?: boolean;
}

export interface MatchResult {
  profile: Profile;
  score: number;
  reasons: string[];
  complementarySkills: string[];
  sharedGoals: UserGoal[];
}

export interface ActivityItem {
  id: string;
  kind: "connection" | "opportunity" | "project" | "message" | "match";
  title: string;
  detail: string;
  createdAt: string;
  targetSection?: AppSection;
}

export interface AppState {
  hasCompletedOnboarding: boolean;
  currentUser: Profile;
  profiles: Profile[];
  opportunities: Opportunity[];
  projects: Project[];
  projectApplications: ProjectApplication[];
  connections: Connection[];
  messages: Message[];
  activities: ActivityItem[];
}
