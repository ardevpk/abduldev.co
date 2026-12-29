/** Earlier projects. Lives at /projects: reachable by URL, not linked, not in the sitemap. */
export type ArchiveItem = { slug: string; name: string; year: number; body: string; stack: string; href?: string }
export type ArchiveGroup = { title: string; items: ArchiveItem[] }

const p = (slug: string, name: string, year: number, body: string, stack: string, href?: string): ArchiveItem => ({ slug, name, year, body, stack, href })

export const archive: ArchiveGroup[] = [
  {
    title: 'AI products',
    items: [
      p('teamai', 'TeamAI', 2024, 'Multi-agent platform where teams build, configure and run AI agents. Worked as AI Team Lead.', 'React, Node.js, Python, FastAPI, PostgreSQL', '/work/multi-agent-ai-platform'),
      p('mayaknows', 'Maya Knows', 2024, 'Enterprise assistant that answers questions from internal documents and tools.', 'React, Python, FastAPI, LangChain, AWS', '/work/enterprise-knowledge-assistant-rag'),
      p('promptimizeai', 'PromptimizeAI', 2024, 'Browser extension that improves prompts in one click across ChatGPT, Claude and Gemini.', 'JavaScript, Chrome Extension API'),
      p('blackbearai', 'BlackBearAi', 2023, 'Added chatbots, credits and questions over PDFs using a vector database.', 'Django, OpenAI, Pinecone, Docker, AWS'),
      p('d-id', 'D-ID', 2023, 'Talking avatar app with voice input and real-time animation.', 'FastAPI, OpenAI, D-ID API, PostgreSQL'),
      p('einstein', 'Einstein', 2022, 'Speech-to-text and text-to-speech app with paid plans.', 'Django, OpenAI, Whisper, Stripe'),
      p('thoughtfulresponse', 'ThoughtfulResponse', 2022, 'Drafts replies for social media posts, with history and premium plans.', 'Django, OpenAI, Selenium, Stripe'),
      p('gpt-article', 'GPT Article', 2022, 'Writes and edits articles with sources pulled from Google Scholar.', 'FastAPI, OpenAI, Stripe'),
      p('databeats', 'DataBeats', 2022, 'Diabetes prediction app built on a machine learning model.', 'Django, machine learning, AWS'),
    ],
  },
  {
    title: 'Platforms and SaaS',
    items: [
      p('surge-algo', 'Surge Algo', 2022, 'Dashboard for managing crypto accounts and assets.', 'Django'),
      p('edgecoin', 'EdgeCoin', 2022, 'Web platform with token authentication and identity checks.', 'Django REST Framework, Sumsub, PostgreSQL'),
      p('hosting', 'Hosting', 2022, 'Cloud server ordering with payments and minimal setup.', 'Django, OpenStack, Stripe'),
      p('api-service', 'API Service', 2022, 'API product with accounts, pricing and memberships.', 'FastAPI, Stripe, AWS'),
      p('audit-doc', 'Audit Doc', 2022, 'Document management for audits, with user roles and API docs.', 'Django REST Framework, React, AWS'),
      p('pharmacist', 'Pharmacist', 2022, 'Connects pharmacists with pharmacies that need cover.', 'Django, Stripe'),
      p('tweets', 'Tweets', 2023, 'Scheduling and approval workflow for tweets, with team roles.', 'Django, PostgreSQL, Docker'),
      p('podkit', 'PodKit', 2022, 'React front end for social media account data.', 'React, Node.js, MongoDB, AWS'),
      p('lifesound', 'Life Sound', 2022, 'Backend API for a music app with playlists.', 'Django REST Framework, React'),
      p('analytics', 'Analytics Dashboard', 2022, 'Data dashboard with shared login between Django and Streamlit.', 'Django, Streamlit, Heroku'),
      p('close-dashboard', 'Close Dashboard', 2022, 'Sales reporting built on aggregated queries and scheduled jobs.', 'Django'),
    ],
  },
  {
    title: 'Online stores',
    items: [
      p('dashcore', 'Dashcore', 2022, 'Full store with accounts, checkout and email.', 'Django, Stripe, PayPal, AWS'),
      p('gift-cash', 'GiftCash', 2022, 'Gift card store with wallet, invoices and purchase history.', 'Django, Stripe'),
      p('qahwa', 'Qahwa', 2022, 'Coffee store with cart, checkout and order management.', 'Django'),
      p('chegg', 'Ebook platform', 2022, 'Sells and delivers ebooks to registered readers.', 'Django, Stripe'),
      p('python-script', 'Store sync script', 2022, 'Repaired a large scraper that keeps a Shopify catalog up to date.', 'Python, Shopify, SQL'),
    ],
  },
  {
    title: 'Web apps',
    items: [
      p('caravan', 'Caravan', 2022, 'Caravan records, staff permissions and invoicing.', 'Django, AWS'),
      p('roadinity', 'Roadinity', 2022, 'Incident reports and vehicle plate lookup.', 'Django, Google sign-in'),
      p('wiley-fox', 'Wiley Fox', 2022, 'QR labels that help return lost clothing and find lost children.', 'Django, QR codes, geolocation'),
      p('fun2win', 'Fun2Win', 2021, 'Golf tournament registration and email updates.', 'Django, Mailchimp'),
      p('schiena', 'Schiena', 2022, 'Health quizzes with recommendations based on the answers.', 'Django'),
      p('clue', 'Clue', 2022, 'Quizzes and a blog, managed from an admin panel.', 'Django, PostgreSQL'),
      p('enplace', 'Enplace', 2022, 'Recipe collector that imports from other sites, plus to-dos.', 'Django, BeautifulSoup'),
      p('hpa', 'HPA', 2021, 'Fitness video library with playlists and favorites.', 'Django'),
      p('metaselectorsite', 'MetaSelector', 2022, 'NFT listings with categories, pricing and a blog.', 'Django'),
      p('crowface', 'CrowFace', 2022, 'NFT data tables and detail pages.', 'Django'),
      p('devio-pin', 'Devio Pin', 2022, 'Rich text notes with user accounts.', 'Django, MySQL'),
      p('wlspy', 'Wlspy', 2022, 'User accounts and a feed built from external data.', 'Django'),
      p('mioni', 'Mioni', 2022, 'Turned a static site into an app with accounts and email.', 'Django'),
      p('imageupload', 'Image Upload', 2022, 'Image hosting with user accounts and IP tracking.', 'Django, Pillow, AWS'),
      p('csvupload', 'CSV Upload', 2022, 'File uploads with accounts and payments.', 'Django, Stripe'),
      p('gdrive', 'GDrive', 2022, 'Browses and displays files from Google Drive.', 'Django, Google Drive API'),
      p('pdf-csv', 'PDF to CSV', 2022, 'Turns scene descriptions in PDFs into structured data.', 'Python'),
    ],
  },
  {
    title: 'Company websites',
    items: [
      p('accelsobio', 'Accelsobio', 2022, 'Investor-facing site for a biotech company.', 'Django, AWS'),
      p('bumi', 'Bumi Energy', 2022, 'Showcase for energy-saving parts.', 'Django, AWS'),
      p('decoupling', 'Decoupling', 2022, 'Company page with contact form and email alerts.', 'Django'),
    ],
  },
  {
    title: 'Open source',
    items: [
      p('django-deployment', 'django-deployment', 2022, 'Deploys a Django app to a Linux server over SSH.', 'Python', 'https://github.com/ardevpk/django-deployment'),
      p('django-initialize', 'django-initialize', 2022, 'Starts a Django project with sensible settings.', 'Python', 'https://github.com/ardevpk/django-initialize'),
      p('django-accounts', 'django-accounts', 2022, 'Sign-in, sign-up, email verification and password reset views.', 'Python', 'https://github.com/ardevpk/django-accounts'),
      p('django-automate', 'django-automate', 2022, 'Converts a static site into a Django app.', 'Python', 'https://github.com/ardevpk/django-automate'),
    ],
  },
]
