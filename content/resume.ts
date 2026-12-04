// Web version of the project-based resume (Documents\CV\Full-Stack-Projects\Kirman-Shahab-CV.html).
// Same content, except the phone number, which never goes on the website.
// When the resume changes, update both.

export const resume = {
  title: "Lead Full Stack Engineer",
  headline: "React · Next.js · NestJS · TypeScript · Real-Time, AI Agents & E-commerce",
  summary:
    "Full stack engineer with 5+ years of shipping production products: a multi-tenant SaaS CRM, Slack-style team chat, an automation engine, AI agents and voice agents, e-commerce stores, mobile apps, crypto wallets and DeFi apps. As Technical Architect at XisLabs I own the architecture of a NestJS, Next.js, MongoDB and Redis platform and lead a team of developers through design, code review and delivery. I stay hands-on in React and NestJS, and I use Claude Code and Cursor daily, with every AI-generated change reviewed, tested and kept free of confidential data.",
  roles: [
    {
      title: "Technical Architect, Full Stack Development",
      org: "XisLabs, Lahore, Pakistan",
      period: "Jul 2023 – Present",
      bullets: [
        "Own architecture and technical direction across frontend, backend, APIs, integrations, data and security, and lead a team of 10 (developers, QA engineers and business analysts) through design reviews, estimates, code reviews, releases and mentoring.",
        "Multi-tenant SaaS CRM: a modular NestJS backend of 170+ modules, 200+ schemas and 1,700+ REST endpoints, with a separate worker running 100+ scheduled jobs and 35+ BullMQ queue processors, and a Next.js frontend of 160+ screens on shared shadcn/Tailwind components, in English and Arabic (RTL).",
        "Role-based access with ~250 permission flags, record scope and plan limits, and tenant isolation enforced through guards at the request level, plus a registry and build check that closed a 92-flag gap between backend and frontend.",
        "Slack-style team chat: channels and direct messages with presence, typing and member roles on Socket.IO and a Redis adapter, with the JWT checked at handshake and membership checked before any event is relayed.",
        "Visual workflow automation engine: an n8n-style builder with webhook and event triggers, If/Switch routing, run history and OAuth-connected credentials for apps such as Google Sheets and Zoho.",
        "AI agents: an MCP server exposing 200+ permission-checked CRM tools, a Hermes agent runtime with one agent per CRM module and history kept per user per company, a provider router across Claude, OpenAI and Gemini, and a token ledger for usage billing.",
        "AI voice agents on ElevenLabs and Twilio that answer calls, take orders and handle client questions, with every call recorded against the right customer.",
        "WoodUImagine: a photo-on-wood store where customers upload a photo and preview it live, built on MedusaJS with custom TypeORM entities on PostgreSQL, a React storefront, an admin dashboard for orders, reports and shipping, and a React Native app.",
        "Automated testing (Jest, Supertest) in CI and automated deploys through GitHub Actions, so every change was tested before it reached clients.",
      ],
    },
    {
      title: "Blockchain & Full Stack Developer",
      org: "Scytale Labs, Remote",
      period: "Jan 2022 – Jul 2023",
      bullets: [
        "Curve DeFi (Casper Network): integrated Rust smart contracts with backend JavaScript clients and the web frontend, wrote GraphQL queries and mutations, and tested every flow end to end, from minting tokens to transactions.",
        "Tradex: built the frontend of a blockchain trading platform in React, Next.js and MUI, covering orders, transactions, reports and an admin dashboard.",
        "Kryptnex: built a React Native cryptocurrency wallet and transaction app for iOS and Android.",
        "Xmana and RobotDrop: built frontend features in React.",
      ],
    },
    {
      title: "Freelance Software Developer",
      org: "Self-employed, Remote",
      period: "2021",
      bullets: [
        "250sqft: built a real estate web app in React for browsing and listing properties.",
        "Built responsive websites for small businesses, and added features to C# business applications on .NET Core and ASP.NET MVC with MySQL.",
      ],
    },
  ],
  skills: [
    ["Frontend", "React, Next.js (App Router), TypeScript, React Native, React Query, Redux Toolkit, Zustand, Tailwind, shadcn/Radix, MUI, accessibility, RTL"],
    ["Backend", "Node.js, NestJS, Express, REST, GraphQL, WebSockets (Socket.IO and a Redis adapter), BullMQ, webhooks"],
    ["Python", "Python 3.12, SQLAlchemy 2, Alembic, pydantic, httpx, pytest (personal projects; growing)"],
    ["Data", "PostgreSQL, TypeORM, MongoDB (Mongoose), MySQL, Redis"],
    ["Security", "JWT, RBAC, multi-tenant isolation, OWASP practices, webhook signature checks, rate limiting, audit logging"],
    ["DevOps & testing", "Docker, GitHub Actions (CI/CD), Linux, Caddy, DigitalOcean, Vercel, Jest, Supertest, Vitest, Playwright"],
    ["AI & Blockchain", "MCP, AI agents (Hermes), Claude, OpenAI, Gemini, ElevenLabs, Claude Code, Cursor, Casper Network"],
  ],
  education: [
    ["BSc in Computer Science, Virtual University of Pakistan, Lahore", "2016 – 2020"],
    ["MERN Stack Development Cohort, Gaper and Generation International, Lahore", "2021"],
  ],
  languages: "English (professional), Urdu (native)",
} as const;
