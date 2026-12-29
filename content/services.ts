import { facts } from './site'

export type Service = {
  slug: string
  name: string
  short: string
  title: string
  description: string
  h1: string
  intro: string
  problems: { problem: string; fix: string }[]
  includes: string[]
  tools: string[]
  faq: { q: string; a: string }[]
  work?: string
}

export const services: Service[] = [
  {
    slug: 'ai-voice-receptionist',
    name: 'AI voice receptionists',
    short: 'Answers every call, books the appointment, and passes the caller to your team when it should.',
    title: 'AI Voice Receptionist for Chiropractic & Physio Clinics',
    description: `Custom AI voice receptionists that answer calls, book appointments and chase no-shows. Built for ${facts.clinics} chiropractic and physiotherapy clinics.`,
    h1: 'An AI receptionist for the calls your front desk can’t get to',
    intro: `I’ve built voice agents for ${facts.clinics} chiropractic and physio clinics. They pick up during the rush, at lunch and after close, and they book into the calendar you already use.`,
    problems: [
      { problem: 'Calls ring out while the front desk is with a patient.', fix: 'The agent answers, handles the request, or transfers to a person.' },
      { problem: 'New patients call at 9 PM and book elsewhere by morning.', fix: 'They get a confirmed appointment on that first call.' },
      { problem: 'No-shows never get a follow-up.', fix: 'The agent calls or texts the same day and offers a new time.' },
      { problem: 'Last year’s patients have gone quiet.', fix: 'Reactivation and birthday campaigns bring them back by text or phone.' },
    ],
    includes: [
      'Inbound and outbound calls, plus SMS and website chat',
      'Your booking rules: visit lengths, providers, new-patient slots, holiday hours',
      'Warm transfer to the front desk, and messages for a specific doctor',
      'Recordings, transcripts and a summary of every call',
      'Tuning after launch, using real calls',
    ],
    tools: ['Jane App', 'Cliniko', 'ChiroTouch', 'ChiroFusion', 'GoHighLevel', 'Retell', 'Vapi', 'ElevenLabs', 'LiveKit', 'Twilio'],
    faq: [
      { q: 'What happens when the AI can’t help?', a: 'It transfers the call to your team. If nobody is free, it takes a message and sends it to the right person.' },
      { q: 'Do we have to change our booking software?', a: 'Usually not. I connect the agent to the system you already use. If that system can’t be connected, I’ll tell you on the first call.' },
      { q: 'Can we change what it says?', a: 'Yes. Greetings, hours, prices, promotions and policies are all adjustable, before and after launch.' },
    ],
    work: 'ai-receptionist-chiropractic-physio-clinics',
  },
  {
    slug: 'jane-app-ai-receptionist',
    name: 'AI receptionist for Jane App',
    short: 'Phone, SMS and chat booking that respects the way your Jane schedule is set up.',
    title: 'AI Receptionist for Jane App Clinics',
    description: 'AI phone receptionist connected to your Jane App schedule: bookings, reschedules, no-show follow-up and reminders for physio, chiro and massage clinics.',
    h1: 'An AI receptionist that works with your Jane App schedule',
    intro: 'Jane is where your day lives, so that’s where the agent has to work. I build phone, SMS and chat agents around your Jane setup, including the odd rules only your front desk knows.',
    problems: [
      { problem: 'The agent books a 20-minute slot for a 60-minute first visit.', fix: 'Each treatment and provider gets its own length and booking rules.' },
      { problem: 'A returning patient is treated like a stranger.', fix: 'The agent looks the patient up first and can see their existing appointments.' },
      { problem: 'A no-show in Jane just sits there.', fix: 'It triggers a same-day call or text with new times.' },
      { problem: 'You add a provider and the phone agent has no idea.', fix: 'Adding providers and treatments is part of ongoing support.' },
    ],
    includes: [
      'Mapping of your treatments, providers and hours',
      'Booking, rescheduling and cancellation requests',
      'Reminders, no-show recovery and review requests',
      'A test period on your own calls before it goes live',
    ],
    tools: ['Jane App', 'GoHighLevel', 'Twilio', 'n8n', 'Python'],
    faq: [
      { q: 'Are you affiliated with Jane App?', a: 'No. I’m an independent engineer who builds for clinics that use it.' },
      { q: 'Does it work for multi-location clinics?', a: 'Yes. Each location can have its own number, hours, providers and transfer rules.' },
      { q: 'We use Cliniko or ChiroTouch. Can you still help?', a: 'Yes. I’ve built for Cliniko, ChiroTouch and ChiroFusion as well.' },
    ],
    work: 'ai-receptionist-chiropractic-physio-clinics',
  },
  {
    slug: 'ai-answering-contractors-auto-repair',
    name: 'AI answering for contractors and auto shops',
    short: 'Catches the call while you’re on a roof or under a car, and gets the job on the calendar.',
    title: 'AI Answering Service for Contractors & Auto Repair Shops',
    description: `AI phone answering and lead follow-up for construction, home service and auto repair companies. Built for ${facts.trades} businesses in the trades.`,
    h1: 'AI phone answering for contractors and auto repair shops',
    intro: `Your best people are on a job site or under a car when the phone rings. I’ve built voice agents for ${facts.trades} construction and auto repair businesses, plus the lead systems behind them.`,
    problems: [
      { problem: 'You pay for leads from Angi or HomeBuddy and call them back tomorrow.', fix: 'Leads land in one place and follow-up starts right away.' },
      { problem: 'Estimates get booked, then forgotten.', fix: 'Confirmations and reminders go out by text and phone.' },
      { problem: 'Nobody knows what was said on the call.', fix: 'Every call is transcribed, summarized and attached to the customer.' },
      { problem: 'Happy customers never leave a review.', fix: 'A request goes out the day after the visit.' },
    ],
    includes: [
      'Answering, qualifying and booking for estimates, inspections and service visits',
      'Lead sources connected to one CRM',
      'Transfers for urgent jobs',
      'A dashboard showing calls, bookings and where leads come from',
    ],
    tools: ['GoHighLevel', 'RingCentral', 'Twilio', 'CompanyCam', 'n8n', 'Deepgram'],
    faq: [
      { q: 'Will callers know it’s AI?', a: 'I recommend saying so up front. Callers mostly care that someone picked up and the job got booked.' },
      { q: 'Can it quote prices?', a: 'It can share the ranges you approve. Anything beyond that goes to you.' },
      { q: 'We’re a small shop. Is this overkill?', a: 'Sometimes it is. If a missed-call text would fix the problem, I’ll build that instead.' },
    ],
    work: 'contractor-operations-automation-pittsburgh',
  },
  {
    slug: 'custom-crm-internal-tools',
    name: 'Custom CRMs and internal tools',
    short: 'Software shaped around how your team works, without a bill for every seat.',
    title: 'Custom CRM & Internal Tools Developer for Small Business',
    description: `Custom CRMs, dashboards and internal tools that replace expensive subscriptions. Clients went from thousands of dollars a year to about ${facts.serverCost} a month in server costs.`,
    h1: 'Stop renting software your team doesn’t like using',
    intro: `Local companies I work with were paying thousands of dollars a year for subscriptions. Now they run their own tools for about ${facts.serverCost} a month in server costs.`,
    problems: [
      { problem: 'You pay per seat for a CRM and use a tenth of it.', fix: 'You get the parts you use, with no seat limit.' },
      { problem: 'The real process lives in a spreadsheet.', fix: 'It becomes a simple app with logins, history and backups.' },
      { problem: 'Staff type the same customer into three systems.', fix: 'The systems sync, and errors get flagged instead of lost.' },
      { problem: 'The last tool was too complicated, so nobody used it.', fix: 'I build with the people who’ll use it every day.' },
    ],
    includes: [
      'A look at what you pay for today and what you can drop',
      'A working version early, then weekly improvements',
      'Data moved over from your current system',
      'Two-way sync with the tools you’re keeping',
      'Code and data that belong to you',
    ],
    tools: ['Next.js', 'TypeScript', 'Python', 'Django', 'PostgreSQL', 'AWS', 'Railway'],
    faq: [
      { q: 'Is custom always cheaper?', a: 'No. If a $30 tool does the job, keep it. Custom makes sense when you pay for many seats, or when your team works around the software all day.' },
      { q: `What does the ${facts.serverCost} a month cover?`, a: 'Typical hosting for a small internal tool. Build cost and support are separate, and usage-based services like phone minutes are billed by the provider.' },
      { q: 'What if you’re not around later?', a: 'You own the code, it uses common tools, and it comes with documentation. Another engineer can pick it up.' },
    ],
    work: 'contractor-operations-automation-pittsburgh',
  },
  {
    slug: 'business-process-automation',
    name: 'Business automation',
    short: 'n8n, GoHighLevel and custom code doing the copying, chasing and reporting.',
    title: 'Business Process Automation: n8n & GoHighLevel Expert',
    description: 'n8n, GoHighLevel and custom Python automation for local businesses and growing teams: lead routing, follow-up, call logging, reporting and reviews.',
    h1: 'Automate the work your team repeats every day',
    intro: 'If someone on your team copies, checks or chases the same thing every day, it can probably run on its own. I build that, and I make sure you hear about it when something breaks.',
    problems: [
      { problem: 'Leads arrive in five inboxes.', fix: 'They go to one pipeline, tagged by source, with a first reply already sent.' },
      { problem: 'Reports take someone’s Friday afternoon.', fix: 'A live dashboard replaces them.' },
      { problem: 'Calls happen in two phone systems and get logged in neither.', fix: 'Both are pulled in, transcribed and filed under the right customer.' },
      { problem: 'An automation broke weeks ago and nobody noticed.', fix: 'Failed steps retry, then alert a real person.' },
    ],
    includes: [
      'A map of your current process and where the time goes',
      'Automations built in n8n, GoHighLevel, Make or plain code, whichever fits',
      'Error alerts, retries and logs',
      'A handover your team can follow',
    ],
    tools: ['n8n', 'GoHighLevel', 'Make', 'Zapier', 'Airtable', 'Slack', 'Python', 'FastAPI'],
    faq: [
      { q: 'n8n, Make or Zapier?', a: 'n8n for most serious work, because you can host it yourself and costs stay flat. Zapier is fine for a few simple steps.' },
      { q: 'Can you fix automations someone else built?', a: 'Yes. I’ll look first and tell you whether to repair it or rebuild it.' },
      { q: 'Where should we start?', a: 'With the task that annoys your team most and happens every day. It pays back fastest.' },
    ],
    work: 'contractor-operations-automation-pittsburgh',
  },
  {
    slug: 'ai-agents-rag-development',
    name: 'AI agents and RAG for products',
    short: 'AI features inside your SaaS, built by someone who shipped software before AI.',
    title: 'Hire an AI Agent & RAG Developer for Your SaaS',
    description: 'Senior AI engineer for agents, RAG and LLM features in SaaS products. 8 years in software, LLM work since late 2022. Python, LangChain, CrewAI.',
    h1: 'AI features your customers will use, built to production standards',
    intro: `Demos are easy. The hard part is the agent that behaves on its ten-thousandth run. I bring ${facts.years} years of software engineering to that, and I’ve built with LLMs since ChatGPT launched in late 2022.`,
    problems: [
      { problem: 'The prototype impressed everyone, then failed on real data.', fix: 'I test it against your real cases before each release.' },
      { problem: 'Answers sound right but aren’t in your documents.', fix: 'Retrieval with sources, and a clear “I don’t know”.' },
      { problem: 'The agent can take actions, and that worries you.', fix: 'Limited permissions, approval steps and a full log.' },
      { problem: 'Model costs grow faster than revenue.', fix: 'Smaller models, caching and plain code where they’re enough.' },
    ],
    includes: [
      'Agents that call your APIs and tools',
      'RAG over documents, tickets and product data',
      'Voice, chat and MCP interfaces',
      'Tests, monitoring and cost tracking',
      'Every line reviewed before it merges',
    ],
    tools: ['Python', 'FastAPI', 'LangChain', 'LangGraph', 'CrewAI', 'MCP', 'PostgreSQL', 'AWS', 'Docker'],
    faq: [
      { q: 'Can you join our existing team?', a: 'Yes. I’ve worked inside large companies and led engineering teams, so I’m comfortable with your repo, your reviews and your standups.' },
      { q: 'Do you use AI to write code?', a: 'Yes, to move faster. Every line still gets reviewed before it’s merged.' },
      { q: 'Which models do you use?', a: 'Whichever passes your tests at a sensible price. I keep the code flexible so you can switch.' },
    ],
    work: 'multi-agent-ai-platform',
  },
]
