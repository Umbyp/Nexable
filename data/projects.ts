export type Category = 'ai' | 'line' | 'sport' | 'ops'

export interface Project {
  id: string
  title: string
  category: string // display label
  cats: Category[] // for filtering
  challenge: string
  solution: string
  stack: string[]
  mockup: 'chat' | 'line' | 'flex' | 'bracket' | 'score' | 'court' | 'flow' | 'brain'
  bgGradient: string // tailwind gradient classes for mockup background
}

export const projects: Project[] = [
  {
    id: 'chatbot-rag',
    title: 'ChatBot platform with custom RAG & embeddable widget',
    category: 'AI · RAG · WIDGET',
    cats: ['ai'],
    challenge:
      'A growing SaaS team wanted self-serve answers grounded in their product docs — without leaking hallucinations.',
    solution:
      'A full RAG pipeline with chunking, embeddings, retrieval-with-citations, and a one-line embed widget that drops onto any page.',
    stack: ['React', 'pgvector', 'OpenRouter', 'streaming'],
    mockup: 'chat',
    bgGradient: 'from-[#0e1015] to-[#143157]',
  },
  {
    id: 'bigbrain-platform',
    title: 'BigBrain — AI 2nd brain for IT & Ops teams',
    category: 'AI · RAG · INTERNAL OPS',
    cats: ['ai', 'ops'],
    challenge:
      'IT and Ops teams accumulate runbooks, server inventories, and tribal knowledge in five different places — and still spend half their day in chat asking "where do I find…?"',
    solution:
      'A self-hosted platform that unifies knowledge base, asset registry, and a lightweight task tracker behind a single conversational agent. Hybrid RAG (BGE-M3 + Postgres FTS, RRF-merged) keeps answers grounded; a tool-use loop with a confirmation modal lets the agent create and update records safely.',
    stack: ['Next.js 15', 'FastAPI', 'pgvector', 'BGE-M3', 'OpenRouter'],
    mockup: 'brain',
    bgGradient: 'from-[#1E1B4B] to-[#0e1015]',
  },
  {
    id: 'line-it-support',
    title: 'LINE Official IT Support agent (Thai)',
    category: 'LINE · AI · THAI',
    cats: ['ai', 'line'],
    challenge:
      'An enterprise IT team was overwhelmed with repeat tickets, mostly in Thai, mostly resolvable in two steps.',
    solution:
      'A Thai-first LINE OA agent over OpenRouter with model fallback, ticket sync, and human handoff. Deflected ~62% of tier-1 volume in month one.',
    stack: ['LINE Messaging API', 'OpenRouter', 'ServiceNow'],
    mockup: 'line',
    bgGradient: 'from-[#06283d] to-[#080a0d]',
  },
  {
    id: 'line-commerce',
    title: 'LINE commerce chatbot with Flex Messages & QR PromptPay',
    category: 'LINE · COMMERCE · PROMPTPAY',
    cats: ['line'],
    challenge:
      'A retailer needed full-funnel commerce inside LINE — browse, cart, checkout — without sending users to a separate site.',
    solution:
      'Flex Message product carousels, a stateful cart, an order summary screen, and PromptPay QR generation for one-tap payment.',
    stack: ['LINE Flex', 'PromptPay', 'Node.js', 'Redis'],
    mockup: 'flex',
    bgGradient: 'from-[#312E81] to-[#1E1B4B]',
  },
  {
    id: 'live-scoreboard',
    title: 'Live broadcast scoreboard — OBS-ready, any sport',
    category: 'SPORTS · OBS · LIVE',
    cats: ['sport'],
    challenge:
      'Streaming crews needed a broadcast-quality scoreboard they could drop into OBS — updated instantly from courtside, themed per tournament, without browser hacks.',
    solution:
      'A websocket-driven HTML overlay that loads as an OBS browser source. A mobile-first operator app on the bench updates the broadcast in under 100ms. Themes, sponsor logos, and stat layouts are configured per event.',
    stack: ['WebSockets', 'OBS', 'React', 'Tailwind'],
    mockup: 'score',
    bgGradient: 'from-[#0F172A] to-[#020617]',
  },
  {
    id: 'tournament-schedule-site',
    title: 'Public tournament schedule & standings site',
    category: 'SPORTS · SCHEDULE · FANS',
    cats: ['sport'],
    challenge:
      'Tournament organizers were emailing PDFs and re-posting screenshots every time a match shifted — and fans had no way to follow live results.',
    solution:
      'A public schedule site fed by the same realtime backend as the scoreboard. Match cards update the moment a score does; brackets, group standings, and per-team pages stay in sync without anyone re-uploading anything.',
    stack: ['Next.js', 'PostgreSQL', 'WebSockets'],
    mockup: 'bracket',
    bgGradient: 'from-[#0e1015] to-[#1E293B]',
  },
  {
    id: '3x3-platform',
    title: 'Multi-court 3x3 basketball platform — full broadcast kit',
    category: '3X3 · MULTI-COURT · STREAM',
    cats: ['sport'],
    challenge:
      'A 3x3 basketball league needed multi-court realtime updates, livestream integration, and public-facing brackets — all running on tournament day with zero latency for staff.',
    solution:
      'The full Nexable scoreboard kit deployed across multiple courts: per-court OBS overlays, mobile operators on every bench, embedded YouTube/Twitch streams, and a fan-facing site updating the moment scores do.',
    stack: ['WebSockets', 'YouTube Live API', 'Next.js', 'Redis'],
    mockup: 'court',
    bgGradient: 'from-[#083344] to-[#080a0d]',
  },
  {
    id: 'queue-automation',
    title: 'Queue automation with n8n, Power Automate & Grafana',
    category: 'OPERATIONS · AUTOMATION',
    cats: ['ops'],
    challenge:
      'An ops team was triaging hundreds of inbound requests by hand — and had no visibility into where bottlenecks were forming.',
    solution:
      'A multi-layer automation: n8n for branching logic, Power Automate for Microsoft-native steps, Grafana dashboards monitoring queue depth and SLA breach in real time.',
    stack: ['n8n', 'Power Automate', 'Grafana', 'Prometheus'],
    mockup: 'flow',
    bgGradient: 'from-[#1E1B4B] to-[#0F0A2E]',
  },
]
