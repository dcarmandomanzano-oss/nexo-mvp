# NEXO — Plataforma social de conexiones, talentos y oportunidades económicas

> **«Las conexiones correctas pueden cambiarlo todo».**

Demo en vivo: **[https://dcarmandomanzano-oss.github.io/nexo-mvp/](https://dcarmandomanzano-oss.github.io/nexo-mvp/)**

---

## 1. Visión del producto

**NEXO** conecta personas mediante sus habilidades, intereses, necesidades y oportunidades económicas reales. No es una red social tradicional ni un portal de empleo: es una herramienta de ejecución para encontrar socios, clientes, colaboradores y proyectos en construcción.

## 2. Stack tecnológico

- **Frontend:** Next.js 15 (App Router, export estático) + React 19 + TypeScript
- **Estilos:** Tailwind CSS + componentes reutilizables estilo shadcn/ui
- **Iconografía:** `lucide-react`
- **PWA:** `manifest.json`, iconos propios en PNG/SVG y soporte móvil `viewport-fit=cover`
- **Estado MVP:** React Context + `localStorage` (`nexo_mvp_state_v1`)
- **Arquitectura Backend (preparada):** Supabase (PostgreSQL + Supabase Auth + RLS + Realtime)

## 3. Instalación y ejecución local

```bash
# 1. Clonar el repositorio
git clone https://github.com/dcarmandomanzano-oss/nexo-mvp.git
cd nexo-mvp

# 2. Instalar dependencias
npm install

# 3. Ejecutar en desarrollo
npm run dev

# 4. Compilar export estático (genera carpeta /out)
npm run build
```

## 4. Cómo conectar Supabase en producción

1. Crea un proyecto en [supabase.com](https://supabase.com).
2. Ejecuta el esquema SQL completo incluido en `supabase/schema.sql` desde el **SQL Editor** de Supabase (crea tablas `profiles`, `opportunities`, `projects`, `project_applications`, `connections`, `messages`, índices y políticas RLS).
3. Copia `.env.example` a `.env.local` y completa:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Instala `@supabase/supabase-js` y conecta los métodos tipados de `src/lib/supabase/client.ts`.

## 5. Funcionalidades implementadas vs. pendientes para producción

| Módulo | Implementado en este MVP | Pendiente para producción |
| --- | --- | --- |
| **Onboarding y Perfil** | Creación paso a paso, carga/selección de foto, edición en vivo y persistencia en `localStorage`, más acceso demo en 1 toque. | Autenticación real con Supabase Auth (correo/Google/Magic Link) y almacenamiento de avatares en Supabase Storage. |
| **Dashboard principal** | Saludo personalizado, métricas activas, acceso rápido a publicar, Top 3 NEXO MATCH, oportunidades, proyectos y actividad reciente. | Métricas en tiempo real y notificaciones push PWA. |
| **Descubrir** | 12 perfiles realistas y 10 oportunidades activas con búsqueda y filtros combinables por ciudad, categoría, habilidad y tipo. | Paginación server-side y búsqueda full-text con PostgreSQL. |
| **Publicar oportunidad** | Formulario completo con los 6 tipos, presupuesto opcional, habilidades y persistencia inmediata. | Moderación, edición/archivo y vencimiento automático de publicaciones. |
| **Conexiones** | Solicitudes recibidas (aceptar/rechazar), enviadas (cancelar), aceptadas y recomendadas. | Notificaciones por correo/push al recibir o aceptar una solicitud. |
| **Mensajería** | Interfaz de chat responsive con conversaciones precargadas, inicio desde oportunidades y respuestas demo simuladas locales. | Mensajería real en tiempo real con Supabase Realtime y confirmación de lectura. |
| **Proyectos** | 5 proyectos colaborativos, filtros por estado, postulación funcional y creación de nuevos proyectos. | Aprobación de postulantes por el fundador y tablero interno por proyecto. |
| **NEXO MATCH** | Motor local determinístico de reglas y puntuación (0–99%) que recalcula al editar el perfil, con razones transparentes. | Embeddings vectoriales (`pgvector`) y re-ranking asistido por IA con historial real. |

---

Construido como MVP visual y funcional listo para validación con usuarios reales.
