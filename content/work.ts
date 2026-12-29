import { facts } from './site'

export type CaseStudy = {
  slug: string
  name: string
  meta: string
  short: string
  title: string
  description: string
  headline: string
  problem: string
  built: { title: string; body: string }[]
  hard?: string
  result?: string
  stack: string[]
  service: string
}

export const work: CaseStudy[] = [
  {
    slug: 'ai-receptionist-chiropractic-physio-clinics',
    name: `Voice agents for ${facts.clinics} clinics`,
    meta: 'Chiropractic, physio and wellness, US and Canada',
    short: 'Phone, SMS and chat agents that book visits, chase no-shows and know when to hand over to a person.',
    title: `AI Receptionist Case Study: ${facts.clinics} Chiro & Physio Clinics`,
    description: `How I built AI voice receptionists for ${facts.clinics} chiropractic and physiotherapy clinics, with booking in Jane App, Cliniko, ChiroTouch and ChiroFusion.`,
    headline: `AI receptionists for ${facts.clinics} chiropractic and physio clinics`,
    problem: 'Clinics miss calls when they’re busiest. The front desk is checking someone in, the phone rings out, and a new patient calls the next clinic on the list. After hours it’s every call.',
    built: [
      { title: 'A receptionist that books', body: 'It answers calls, texts and website chats, checks real availability and books or moves the visit.' },
      { title: 'No-show recovery', body: 'A missed visit triggers a same-day call or text with new times.' },
      { title: 'Patient campaigns', body: 'Reactivation, birthdays, reminders and review requests, each with its own rules.' },
      { title: 'Handover', body: 'Calls transfer to the front desk, or a message goes to the right doctor.' },
      { title: 'A record of everything', body: 'Recordings, transcripts and summaries, so owners can see what was said.' },
    ],
    hard: 'Talking is the easy part. The rules are hard. One clinic needs a full hour free for a new patient. Another takes walk-ins. A third has a provider who only works some mornings. Every agent is set up around those details, then tuned on real calls.',
    result: `Voice agents built for ${facts.clinics} clinics, from solo practices to multi-location groups.`,
    stack: ['Python', 'FastAPI', 'Retell', 'Vapi', 'ElevenLabs', 'Twilio', 'GoHighLevel', 'n8n', 'Jane App', 'Cliniko', 'ChiroTouch', 'ChiroFusion'],
    service: 'ai-voice-receptionist',
  },
  {
    slug: 'contractor-operations-automation-pittsburgh',
    name: 'Running a contractor’s back office',
    meta: 'Home services, Pittsburgh',
    short: 'Every lead, call, appointment and review request in one system, plus a custom desk for the office team.',
    title: 'Case Study: CRM & Automation for a Pittsburgh Contractor',
    description: 'How a Pittsburgh home services contractor connected its lead sources, calls, appointments and reviews with n8n, GoHighLevel and a custom internal tool.',
    headline: 'One system for a Pittsburgh contractor’s leads, calls and appointments',
    problem: 'Leads came from several marketplaces. Calls ran through two phone systems. Appointments, job photos and reviews each lived somewhere else. The office team was the glue.',
    built: [
      { title: 'Lead intake', body: 'Angi, HomeBuddy, QuinStreet and LocalIQ all feed one CRM, tagged by source.' },
      { title: 'Call intelligence', body: 'Calls from both phone systems are transcribed, summarized by AI and posted to the customer’s record.' },
      { title: 'A desk for the office team', body: 'A custom web app for working leads and confirmations, synced both ways with the CRM.' },
      { title: 'Review requests', body: 'They go out the day after a visit, and wait if the customer has another appointment coming up.' },
      { title: 'Dashboards', body: 'Calls, texts, appointments and leads in one view.' },
    ],
    hard: 'Things fail quietly when five systems talk to each other. So failed syncs retry on their own, repeated errors get grouped, and anything that needs a person shows up in Slack with the details.',
    result: 'The office works from one place, and each customer’s calls, notes and appointments sit on a single record.',
    stack: ['n8n', 'GoHighLevel', 'RingCentral', 'Deepgram', 'Airtable', 'CompanyCam', 'Next.js', 'Railway', 'Slack'],
    service: 'custom-crm-internal-tools',
  },
  {
    slug: 'multi-agent-ai-platform',
    name: 'TeamAI, a multi-agent platform',
    meta: 'SaaS, AI Team Lead',
    short: 'A platform where teams design AI agents, give them roles and put them to work together, without writing code.',
    title: 'Case Study: Building TeamAI, a Multi-Agent AI Platform',
    description: 'As AI Team Lead I built TeamAI: a visual agent builder, workflow orchestration, shared knowledge bases and support for several LLM providers.',
    headline: 'TeamAI: AI agents that teams can build themselves',
    problem: 'Most teams want AI agents, but few have engineers to spare for them. TeamAI needed to let anyone set up an agent, connect it to real work and share it with colleagues.',
    built: [
      { title: 'Visual agent builder', body: 'People set an agent’s role, tools and instructions by dragging blocks, not coding.' },
      { title: 'Orchestration', body: 'Several agents work through a multi-step task and pass results along.' },
      { title: 'Choice of models', body: 'OpenAI, Anthropic and Google models behind one interface.' },
      { title: 'Shared knowledge', body: 'Teams upload documents once and every agent can use them.' },
    ],
    stack: ['React', 'Node.js', 'Python', 'FastAPI', 'PostgreSQL', 'Docker', 'Kubernetes', 'AWS'],
    service: 'ai-agents-rag-development',
  },
  {
    slug: 'enterprise-knowledge-assistant-rag',
    name: 'Maya Knows, an enterprise assistant',
    meta: 'Enterprise, RAG',
    short: 'Ask a question in plain language and get an answer from the company’s own documents and tools.',
    title: 'Case Study: Maya Knows, an Enterprise RAG Assistant',
    description: 'How I built Maya Knows, an enterprise AI assistant that uses RAG to search internal documents and tools and answer questions in chat.',
    headline: 'Maya Knows: one place to ask about anything the company knows',
    problem: 'In a large company the answer usually exists. It’s in a document, a tool or a system that the person asking doesn’t know about.',
    built: [
      { title: 'Search by meaning', body: 'Questions in plain language, matched against documents and connected tools.' },
      { title: 'Answers in chat', body: 'Short summaries, so nobody has to read ten files.' },
      { title: 'Enterprise access', body: 'Sign-in and permissions for company users, running on AWS.' },
    ],
    stack: ['React', 'Node.js', 'Python', 'FastAPI', 'LangChain', 'PostgreSQL', 'Vector search', 'Docker', 'AWS'],
    service: 'ai-agents-rag-development',
  },
]

/** Shown in the work list without a page of their own yet. */
export const alsoWorked = [
  {
    name: 'Lumi AI, supply chain analytics',
    meta: 'SaaS, seed round announced March 2025',
    short: `I helped build Lumi AI, which lets companies ask questions of their supply chain data in plain language. It raised a ${facts.raised} seed round.`,
    href: facts.raisedSource,
  },
  {
    name: 'Voice agents for the trades',
    meta: 'Construction and auto repair',
    short: `Phone agents for ${facts.trades} construction and auto repair businesses, so a job isn’t lost because everyone was working.`,
    href: '/services/ai-answering-contractors-auto-repair',
  },
  {
    name: 'Subscriptions replaced with owned software',
    meta: 'Local companies, Indiana and Pittsburgh',
    short: `Custom CRMs and internal tools that cost about ${facts.serverCost} a month to run. The old subscriptions cost thousands of dollars a year.`,
    href: '/services/custom-crm-internal-tools',
  },
]
