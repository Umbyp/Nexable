export interface SearchProject {
  id: string
  title: string
  cat: string
  cats: string[]
  stack: string[]
  searchText: string
}

export const searchProjects: SearchProject[] = [
  {
    id: 'chatbot-rag',
    title: 'ChatBot platform with custom RAG & embeddable widget',
    cat: 'AI · RAG · WIDGET',
    cats: ['ai'],
    stack: ['React', 'pgvector', 'OpenRouter'],
    searchText: 'chatbot rag widget custom react pgvector openrouter streaming embeddings',
  },
  {
    id: 'bigbrain-platform',
    title: 'BigBrain — AI 2nd brain for IT & Ops teams',
    cat: 'AI · RAG · INTERNAL OPS',
    cats: ['ai', 'ops'],
    stack: ['Next.js 15', 'FastAPI', 'pgvector', 'BGE-M3'],
    searchText: 'bigbrain second brain knowledge base ai assistant rag hybrid search bge-m3 fastapi nextjs self-hosted on-prem it ops team agent chat tool-use thai english',
  },
  {
    id: 'line-it-support',
    title: 'LINE Official IT Support agent (Thai)',
    cat: 'LINE · AI · THAI',
    cats: ['ai', 'line'],
    stack: ['LINE API', 'OpenRouter', 'ServiceNow'],
    searchText: 'line it support thai oa agent openrouter servicenow tickets',
  },
  {
    id: 'line-commerce',
    title: 'LINE commerce chatbot with Flex Messages & QR PromptPay',
    cat: 'LINE · COMMERCE · PROMPTPAY',
    cats: ['line'],
    stack: ['LINE Flex', 'PromptPay', 'Node.js'],
    searchText: 'line commerce flex messages promptpay qr cart checkout retail',
  },
  {
    id: 'live-scoreboard',
    title: 'Live broadcast scoreboard — OBS-ready, any sport',
    cat: 'SPORTS · OBS · LIVE',
    cats: ['sport'],
    stack: ['WebSockets', 'OBS', 'React'],
    searchText: 'live scoreboard obs streaming broadcast websocket realtime basketball volleyball badminton esport tournament overlay theming sponsor',
  },
  {
    id: 'tournament-schedule-site',
    title: 'Public tournament schedule & standings site',
    cat: 'SPORTS · SCHEDULE · FANS',
    cats: ['sport'],
    stack: ['Next.js', 'PostgreSQL', 'WebSockets'],
    searchText: 'tournament schedule standings public website fans realtime bracket match cards groups',
  },
  {
    id: '3x3-platform',
    title: 'Multi-court 3x3 basketball platform — full broadcast kit',
    cat: '3X3 · MULTI-COURT · STREAM',
    cats: ['sport'],
    stack: ['WebSockets', 'YouTube Live', 'Redis'],
    searchText: '3x3 basketball tournament multi court livestream youtube twitch realtime platform broadcast scoreboard kit operator obs',
  },
  {
    id: 'queue-automation',
    title: 'Queue automation with n8n, Power Automate & Grafana',
    cat: 'OPERATIONS · AUTOMATION',
    cats: ['ops'],
    stack: ['n8n', 'Power Automate', 'Grafana'],
    searchText: 'queue automation n8n power automate grafana prometheus monitoring sla incident',
  },
]
