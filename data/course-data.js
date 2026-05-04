/**
 * COURSE DATA
 * Edit this file to customise the course content.
 *
 * Structure:
 *   COURSE_DATA {
 *     title: string,
 *     phases: Phase[]
 *   }
 *
 *   Phase {
 *     name: string,
 *     topics: Topic[]
 *   }
 *
 *   Topic {
 *     id: string,           — unique identifier
 *     label: string,        — short name for the node (max ~12 chars)
 *     title: string,        — full title shown in content
 *     icon: string,         — emoji
 *     phase: string,        — phase name (for breadcrumb)
 *     status: "locked" | "available" | "in-progress" | "done",
 *     videoId: string,      — YouTube video ID
 *     duration: string,     — e.g. "5h 32m"
 *     highlights: Highlight[],
 *     chapters?: Chapter[]  — optional
 *   }
 *
 *   Highlight {
 *     timestamp: string,    — "H:MM:SS" or "M:SS"
 *     title: string,
 *     desc?: string,
 *     videoId?: string      — override if different from topic video
 *   }
 *
 *   Chapter {
 *     title: string,
 *     duration?: string,
 *     videoId?: string,     — separate chapter video
 *     highlights: Highlight[]
 *   }
 */

window.COURSE_DATA = {
  title: "Desarrollo Web Full Stack",

  phases: [

    // ── FASE 1: FUNDAMENTOS ────────────────────────────────────────────
    {
      name: "Fundamentos",
      topics: [
        {
          id: "terminal",
          label: "Terminal",
          title: "Terminal & Línea de Comandos",
          icon: "⌨",
          phase: "Fundamentos",
          status: "done",
          videoId: "nkdagV-9DmI",
          duration: "4h 12m",
          highlights: [
            { timestamp: "0:04:30", title: "¿Qué es la terminal?", desc: "Introducción al concepto de CLI vs GUI" },
            { timestamp: "0:18:45", title: "Comandos básicos de navegación", desc: "cd, ls, pwd, mkdir, rm, cp, mv" },
            { timestamp: "0:52:10", title: "Variables de entorno y PATH", desc: "Cómo funciona el PATH del sistema" },
            { timestamp: "1:24:33", title: "Pipes y redirecciones", desc: "Uso de | > >> para encadenar comandos" },
            { timestamp: "2:01:15", title: "Scripts de bash", desc: "Automatizar tareas con scripts" },
            { timestamp: "3:15:00", title: "SSH y conexiones remotas", desc: "Conexión a servidores de forma segura" },
          ],
          chapters: [
            {
              title: "Primeros pasos en la terminal",
              duration: "45 min",
              highlights: [
                { timestamp: "0:04:30", title: "¿Qué es la terminal?", desc: "Introducción al concepto de CLI vs GUI" },
                { timestamp: "0:18:45", title: "Comandos básicos de navegación", desc: "cd, ls, pwd, mkdir, rm, cp, mv" },
              ]
            },
            {
              title: "Entorno y automatización",
              duration: "38 min",
              highlights: [
                { timestamp: "0:52:10", title: "Variables de entorno y PATH", desc: "Cómo funciona el PATH del sistema" },
                { timestamp: "1:24:33", title: "Pipes y redirecciones", desc: "Uso de | > >> para encadenar comandos" },
                { timestamp: "2:01:15", title: "Scripts de bash", desc: "Automatizar tareas con scripts" },
              ]
            },
          ]
        },

        {
          id: "git",
          label: "Git",
          title: "Control de Versiones con Git",
          icon: "⎇",
          phase: "Fundamentos",
          status: "done",
          videoId: "3GymExBkKjE",
          duration: "5h 44m",
          highlights: [
            { timestamp: "0:05:00", title: "¿Qué es Git y por qué usarlo?", desc: "Historia y filosofía del control de versiones" },
            { timestamp: "0:28:20", title: "git init, add, commit", desc: "El flujo básico de trabajo con Git" },
            { timestamp: "1:05:45", title: "Ramas (branches)", desc: "Crear, cambiar y fusionar ramas" },
            { timestamp: "1:48:30", title: "Resolución de conflictos", desc: "Cómo manejar conflictos de merge" },
            { timestamp: "2:30:00", title: "GitHub: remotes y pull requests", desc: "Colaboración en proyectos con GitHub" },
            { timestamp: "3:50:15", title: "Git flow y convenciones", desc: "Estrategias de branching para equipos" },
            { timestamp: "4:40:00", title: "Rebase interactivo", desc: "Limpiar el historial con rebase -i" },
          ],
          chapters: [
            {
              title: "Git básico",
              duration: "55 min",
              highlights: [
                { timestamp: "0:05:00", title: "¿Qué es Git y por qué usarlo?", desc: "Historia y filosofía del control de versiones" },
                { timestamp: "0:28:20", title: "git init, add, commit", desc: "El flujo básico de trabajo con Git" },
              ]
            },
            {
              title: "Ramas y colaboración",
              duration: "1h 10min",
              highlights: [
                { timestamp: "1:05:45", title: "Ramas (branches)", desc: "Crear, cambiar y fusionar ramas" },
                { timestamp: "1:48:30", title: "Resolución de conflictos", desc: "Cómo manejar conflictos de merge" },
                { timestamp: "2:30:00", title: "GitHub: remotes y pull requests", desc: "Colaboración en proyectos con GitHub" },
              ]
            },
            {
              title: "Git avanzado",
              duration: "52 min",
              highlights: [
                { timestamp: "3:50:15", title: "Git flow y convenciones", desc: "Estrategias de branching para equipos" },
                { timestamp: "4:40:00", title: "Rebase interactivo", desc: "Limpiar el historial con rebase -i" },
              ]
            },
          ]
        },
      ]
    },

    // ── FASE 2: HTML & CSS ─────────────────────────────────────────────
    {
      name: "HTML & CSS",
      topics: [
        {
          id: "html",
          label: "HTML",
          title: "HTML5 Semántico",
          icon: "◻",
          phase: "HTML & CSS",
          status: "in-progress",
          videoId: "kUMe1FH4CHE",
          duration: "6h 30m",
          highlights: [
            { timestamp: "0:10:00", title: "Estructura base de un documento", desc: "DOCTYPE, head, body y metadatos" },
            { timestamp: "0:45:15", title: "Semántica: header, main, footer", desc: "Por qué usar etiquetas semánticas" },
            { timestamp: "1:20:30", title: "Formularios HTML5", desc: "Input types, validación nativa, label" },
            { timestamp: "2:05:00", title: "Tablas accesibles", desc: "thead, tbody, scope, caption" },
            { timestamp: "3:10:45", title: "Multimedia: video y audio", desc: "Embeds nativos en HTML5" },
            { timestamp: "4:30:00", title: "Accesibilidad básica (a11y)", desc: "ARIA roles y atributos esenciales" },
          ]
        },

        {
          id: "css",
          label: "CSS",
          title: "CSS3 Moderno",
          icon: "◈",
          phase: "HTML & CSS",
          status: "available",
          videoId: "wZniZEbPAzk",
          duration: "7h 18m",
          highlights: [
            { timestamp: "0:08:20", title: "Box model y especificidad", desc: "Cómo funciona el modelo de caja en CSS" },
            { timestamp: "1:02:00", title: "Flexbox completo", desc: "Alineación, dirección, wrapping" },
            { timestamp: "2:15:45", title: "CSS Grid Layout", desc: "Creación de layouts complejos con Grid" },
            { timestamp: "3:30:10", title: "Variables CSS (Custom Properties)", desc: "--variables y :root para temas" },
            { timestamp: "4:50:20", title: "Animaciones y transiciones", desc: "@keyframes, transition, transform" },
            { timestamp: "5:40:00", title: "Media queries y responsive", desc: "Mobile-first y breakpoints" },
          ],
          chapters: [
            {
              title: "Fundamentos del layout",
              duration: "1h 20min",
              highlights: [
                { timestamp: "0:08:20", title: "Box model y especificidad", desc: "Cómo funciona el modelo de caja en CSS" },
                { timestamp: "1:02:00", title: "Flexbox completo", desc: "Alineación, dirección, wrapping" },
                { timestamp: "2:15:45", title: "CSS Grid Layout", desc: "Creación de layouts complejos con Grid" },
              ]
            },
            {
              title: "CSS Moderno",
              duration: "1h 05min",
              highlights: [
                { timestamp: "3:30:10", title: "Variables CSS (Custom Properties)", desc: "--variables y :root para temas" },
                { timestamp: "4:50:20", title: "Animaciones y transiciones", desc: "@keyframes, transition, transform" },
                { timestamp: "5:40:00", title: "Media queries y responsive", desc: "Mobile-first y breakpoints" },
              ]
            },
          ]
        },

        {
          id: "tailwind",
          label: "Tailwind",
          title: "Tailwind CSS",
          icon: "◧",
          phase: "HTML & CSS",
          status: "locked",
          videoId: "lCxcTsOHrjo",
          duration: "4h 05m",
          highlights: [
            { timestamp: "0:05:00", title: "Utilidades vs clases semánticas", desc: "Filosofía de Tailwind" },
            { timestamp: "0:30:00", title: "Configuración y tailwind.config", desc: "Personalizar el framework" },
            { timestamp: "1:15:00", title: "Responsive con prefijos", desc: "sm:, md:, lg:, xl: en Tailwind" },
          ]
        },
      ]
    },

    // ── FASE 3: JAVASCRIPT ─────────────────────────────────────────────
    {
      name: "JavaScript",
      topics: [
        {
          id: "js-basics",
          label: "JS Básico",
          title: "JavaScript Fundamentos",
          icon: "⚡",
          phase: "JavaScript",
          status: "locked",
          videoId: "PkZNo7MFNFg",
          duration: "4h 26m",
          highlights: [
            { timestamp: "0:00:00", title: "Variables: var, let, const", desc: "Diferencias y scope" },
            { timestamp: "0:25:00", title: "Tipos de datos", desc: "String, Number, Boolean, null, undefined" },
            { timestamp: "1:05:00", title: "Funciones y arrow functions", desc: "Declaraciones, expresiones, arrow" },
            { timestamp: "2:00:00", title: "Arrays y métodos", desc: "map, filter, reduce, forEach" },
            { timestamp: "3:00:00", title: "Objetos y desestructuración", desc: "Spread, rest, destructuring" },
          ]
        },

        {
          id: "js-dom",
          label: "DOM",
          title: "Manipulación del DOM",
          icon: "🌐",
          phase: "JavaScript",
          status: "locked",
          videoId: "0ik6X4DJKCc",
          duration: "3h 15m",
          highlights: [
            { timestamp: "0:10:00", title: "querySelector y getElementById", desc: "Selección de elementos" },
            { timestamp: "0:45:00", title: "Eventos: addEventListener", desc: "Tipos de eventos y propagación" },
            { timestamp: "1:30:00", title: "Crear y modificar elementos", desc: "createElement, append, innerHTML" },
            { timestamp: "2:15:00", title: "Delegación de eventos", desc: "Event delegation pattern" },
          ]
        },

        {
          id: "js-async",
          label: "Async JS",
          title: "JavaScript Asíncrono",
          icon: "↻",
          phase: "JavaScript",
          status: "locked",
          videoId: "ZYb_ZU8LNxs",
          duration: "5h 02m",
          highlights: [
            { timestamp: "0:08:00", title: "Callbacks y el Event Loop", desc: "Cómo funciona JS de forma asíncrona" },
            { timestamp: "1:00:00", title: "Promises: then, catch, finally", desc: "Encadenamiento de promesas" },
            { timestamp: "2:10:00", title: "async / await", desc: "Sintaxis moderna para código asíncrono" },
            { timestamp: "3:20:00", title: "fetch API", desc: "Peticiones HTTP desde el navegador" },
            { timestamp: "4:15:00", title: "Error handling asíncrono", desc: "try/catch con async/await" },
          ]
        },
      ]
    },

    // ── FASE 4: TYPESCRIPT ─────────────────────────────────────────────
    {
      name: "TypeScript",
      topics: [
        {
          id: "typescript",
          label: "TypeScript",
          title: "TypeScript Completo",
          icon: "Ts",
          phase: "TypeScript",
          status: "locked",
          videoId: "BwuLxPH8IDs",
          duration: "6h 54m",
          highlights: [
            { timestamp: "0:05:00", title: "Tipos básicos y anotaciones", desc: "string, number, boolean, any, unknown" },
            { timestamp: "0:50:00", title: "Interfaces y tipos", desc: "interface vs type, extensión" },
            { timestamp: "1:45:00", title: "Genéricos (Generics)", desc: "Funciones y clases genéricas" },
            { timestamp: "2:50:00", title: "Utility Types", desc: "Partial, Required, Readonly, Pick, Omit" },
            { timestamp: "4:00:00", title: "TypeScript con DOM", desc: "Tipado de eventos y elementos HTML" },
          ]
        },
      ]
    },

    // ── FASE 5: REACT ──────────────────────────────────────────────────
    {
      name: "React",
      topics: [
        {
          id: "react-basics",
          label: "React",
          title: "React Fundamentos",
          icon: "⚛",
          phase: "React",
          status: "locked",
          videoId: "SqcY0GlETPk",
          duration: "5h 08m",
          highlights: [
            { timestamp: "0:10:00", title: "JSX y componentes", desc: "Componentes funcionales y retorno de JSX" },
            { timestamp: "1:00:00", title: "Props y state", desc: "useState y flujo de datos" },
            { timestamp: "2:00:00", title: "useEffect y ciclo de vida", desc: "Efectos secundarios en componentes" },
            { timestamp: "3:10:00", title: "Context API", desc: "Estado global sin librerías externas" },
            { timestamp: "4:00:00", title: "Custom Hooks", desc: "Reutilizar lógica entre componentes" },
          ]
        },

        {
          id: "react-router",
          label: "Router",
          title: "React Router",
          icon: "⇄",
          phase: "React",
          status: "locked",
          videoId: "Ul3y1LXxzdU",
          duration: "2h 30m",
          highlights: [
            { timestamp: "0:05:00", title: "BrowserRouter y rutas básicas", desc: "Configuración inicial de rutas" },
            { timestamp: "0:40:00", title: "Rutas anidadas y Outlet", desc: "Layouts compartidos con rutas" },
            { timestamp: "1:15:00", title: "useNavigate y useParams", desc: "Navegación programática y parámetros" },
          ]
        },

        {
          id: "react-query",
          label: "TanStack",
          title: "TanStack Query",
          icon: "◬",
          phase: "React",
          status: "locked",
          videoId: "novnyCaa7To",
          duration: "3h 45m",
          highlights: [
            { timestamp: "0:08:00", title: "useQuery: fetching de datos", desc: "Caché, loading y error states" },
            { timestamp: "1:00:00", title: "useMutation: modificar datos", desc: "POST/PUT/DELETE con mutaciones" },
            { timestamp: "2:00:00", title: "Invalidación y refetch", desc: "invalidateQueries y staleTime" },
          ]
        },
      ]
    },

    // ── FASE 6: BACKEND ────────────────────────────────────────────────
    {
      name: "Backend",
      topics: [
        {
          id: "nodejs",
          label: "Node.js",
          title: "Node.js & Express",
          icon: "⬡",
          phase: "Backend",
          status: "locked",
          videoId: "Oe421EPjeBE",
          duration: "7h 22m",
          highlights: [
            { timestamp: "0:10:00", title: "¿Qué es Node.js?", desc: "Event loop y modelo asíncrono de Node" },
            { timestamp: "1:00:00", title: "Express: rutas y middlewares", desc: "Creación de APIs REST con Express" },
            { timestamp: "2:30:00", title: "CRUD con base de datos", desc: "Conectar Express con PostgreSQL" },
            { timestamp: "4:00:00", title: "Autenticación con JWT", desc: "Tokens y middleware de autenticación" },
            { timestamp: "5:30:00", title: "Despliegue en producción", desc: "Deploy en Railway / Fly.io" },
          ]
        },

        {
          id: "databases",
          label: "Bases de Datos",
          title: "SQL & PostgreSQL",
          icon: "⊞",
          phase: "Backend",
          status: "locked",
          videoId: "qw--VYLpxG4",
          duration: "4h 50m",
          highlights: [
            { timestamp: "0:05:00", title: "Modelo relacional", desc: "Tablas, relaciones y claves" },
            { timestamp: "0:45:00", title: "CRUD en SQL", desc: "SELECT, INSERT, UPDATE, DELETE" },
            { timestamp: "1:40:00", title: "JOINs y subconsultas", desc: "Combinar tablas en consultas" },
            { timestamp: "2:50:00", title: "Índices y optimización", desc: "Mejorar el rendimiento de consultas" },
          ]
        },
      ]
    },
  ]
};

// Signal that data is ready
window.dispatchEvent(new Event('course-data-ready'));