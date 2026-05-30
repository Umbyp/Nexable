export interface Product {
  id: string
  name: string
  description: string
  features: string[]
  tags: string[]
  version: string
  icon: 'chat' | 'line' | 'tournament' | 'ops' | 'brain'
}

export const products: Product[] = [
  {
    id: 'nexable-chat',
    name: 'Nexable Chat',
    description:
      'A custom RAG chatbot platform with admin dashboard, document ingestion, and an embeddable widget that lives on any website in one line of code.',
    features: [
      'Drag-and-drop knowledge base ingestion',
      'Vector search with citation references',
      'Streaming responses, function calling',
      'White-label widget · brand-safe',
    ],
    tags: ['OpenRouter', 'pgvector', 'React'],
    version: 'v3.2',
    icon: 'chat',
  },
  {
    id: 'nexable-line-suite',
    name: 'Nexable LINE Suite',
    description:
      'Two LINE OA products in one: a Thai-language AI IT support agent, and a full commerce stack with Flex Messages, cart, and PromptPay QR checkout.',
    features: [
      'Thai-first language model routing',
      'Flex Message product carousels',
      'Cart, order summary, PromptPay QR',
      'Ticket sync to existing helpdesks',
    ],
    tags: ['LINE Messaging API', 'PromptPay', 'OpenRouter'],
    version: 'v2.4',
    icon: 'line',
  },
  {
    id: 'nexable-scoreboard',
    name: 'Live Scoreboard & Broadcast Kit',
    description:
      'Custom live scoreboards built per tournament — any sport. Ships with an OBS streaming overlay, a mobile-first score operator, a fan-facing live viewer, and a public schedule + standings site. Production-tested on competitive basketball.',
    features: [
      'OBS browser-source overlay — sub-100ms court-to-broadcast updates',
      'Mobile score operator — run the match from a phone courtside',
      'Public schedule + live standings site for fans and teams',
      'Custom themes per tournament, league, or sponsor',
    ],
    tags: ['OBS', 'WebSockets', 'Mobile-first', 'Custom theming'],
    version: 'Per-event',
    icon: 'tournament',
  },
  {
    id: 'nexable-bigbrain',
    name: 'BigBrain',
    description:
      'An AI-first second brain for IT and Ops teams. Chat with your knowledge base, asset registry, and task tracker in natural language — Thai or English. Self-hosted on your infrastructure, or run as a managed SaaS.',
    features: [
      'Conversational agent — ask, search, create tasks via chat',
      'Hybrid RAG knowledge base — PDF · DOCX · MD ingestion, vector + FTS search',
      'Asset registry, task board, and dashboard in one app',
      'Self-hosted Docker Compose — your data never leaves your network',
      'Pluggable LLM — OpenRouter, on-prem vLLM, or Ollama',
    ],
    tags: ['Next.js 15', 'FastAPI', 'pgvector', 'BGE-M3', 'OpenRouter'],
    version: 'Phase 1',
    icon: 'brain',
  },
  {
    id: 'nexable-ops',
    name: 'Nexable Ops',
    description:
      'Queue management and workflow automation built on n8n and Power Automate, with Grafana dashboards that actually tell you what\'s happening.',
    features: [
      'Visual workflow editor & templates',
      'Cross-system orchestration',
      'Grafana monitoring & alerting',
      'SLA tracking and incident routing',
    ],
    tags: ['n8n', 'Power Automate', 'Grafana'],
    version: 'v2.0',
    icon: 'ops',
  },
]
