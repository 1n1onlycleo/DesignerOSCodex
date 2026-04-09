import { motion } from "framer-motion";
import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  BadgeCheck,
  BellRing,
  Building2,
  Camera,
  Check,
  ChevronDown,
  Clock3,
  FileText,
  FolderKanban,
  Globe2,
  Handshake,
  Layers3,
  LineChart,
  MessageCircleMore,
  PlayCircle,
  ReceiptIndianRupee,
  ShieldCheck,
  Sparkles,
  UsersRound,
  WandSparkles,
  Workflow,
} from "lucide-react";

type Feature = {
  title: string;
  body: string;
  stat: string;
  Icon: LucideIcon;
};

type WorkflowStep = {
  phase: string;
  title: string;
  body: string;
  Icon: LucideIcon;
};

type Persona = {
  role: string;
  summary: string;
  bullets: string[];
  Icon: LucideIcon;
};

type Metric = {
  label: string;
  value: string;
};

type Outcome = {
  project: string;
  result: string;
  detail: string;
};

type PricingTier = {
  name: string;
  price: string;
  kicker: string;
  featured?: boolean;
  items: string[];
};

type Faq = {
  question: string;
  answer: string;
};

const features: Feature[] = [
  {
    title: "Automated client onboarding",
    body: "Lead intake creates the project shell, updates Google Sheets, provisions file systems, and starts the communication lane instantly.",
    stat: "< 2 min setup",
    Icon: FolderKanban,
  },
  {
    title: "WhatsApp as structured operations",
    body: "Messages, voice notes, approvals, and images stop living as chaos and start behaving like a project record.",
    stat: "Unified event stream",
    Icon: MessageCircleMore,
  },
  {
    title: "Accounting from media",
    body: "Bill and cheque images trigger OCR, vendor extraction, confidence checks, and entries in the project accounts sheet.",
    stat: "Low-friction finance ops",
    Icon: ReceiptIndianRupee,
  },
  {
    title: "AI photo organization",
    body: "Site photos auto-sort into Floor Plan, Selections, Furniture, Site Progress, and Final Handover with manual override.",
    stat: "Human-supervised AI",
    Icon: Camera,
  },
  {
    title: "Handover to portfolio engine",
    body: "Final images become a magazine-style handover deck, polished case study, and reusable sales collateral for the studio.",
    stat: "Delivery becomes marketing",
    Icon: PlayCircle,
  },
  {
    title: "Designer command dashboard",
    body: "Track spend, milestones, tasks, risks, approvals, vendor performance, and project health from one premium cockpit.",
    stat: "Studio-wide visibility",
    Icon: LineChart,
  },
];

const workflow: WorkflowStep[] = [
  {
    phase: "01",
    title: "Capture the lead",
    body: "A client form or studio admin action creates the tenant-scoped project shell and queues the entire onboarding flow.",
    Icon: Sparkles,
  },
  {
    phase: "02",
    title: "Provision the workspace",
    body: "Drive folders, accounts sheets, album structures, permissions, and communication rails are created or assigned automatically.",
    Icon: Workflow,
  },
  {
    phase: "03",
    title: "Run the project in real time",
    body: "WhatsApp media, OCR bills, approvals, reminders, and tasks all feed back into the dashboard and client portal.",
    Icon: BellRing,
  },
  {
    phase: "04",
    title: "Turn delivery into growth",
    body: "Handover assets become polished PDFs, social-ready reels, and a stronger brand library with approval before publishing.",
    Icon: WandSparkles,
  },
];

const personas: Persona[] = [
  {
    role: "For clients",
    summary: "A premium, calm experience with transparent progress and fewer back-and-forth follow-ups.",
    bullets: [
      "Track milestones, approvals, and spend without asking for updates.",
      "Review floor plans, moodboards, and revisions in one guided flow.",
      "Receive a refined final handover instead of a messy drive link.",
    ],
    Icon: UsersRound,
  },
  {
    role: "For designers",
    summary: "More creative focus, less coordination fatigue, and a sharper studio operating rhythm.",
    bullets: [
      "Convert WhatsApp noise into tasks, summaries, and searchable project memory.",
      "Reduce manual admin across media, accounting, reminders, and status updates.",
      "Launch every completed project into a marketing-ready asset pipeline.",
    ],
    Icon: Building2,
  },
  {
    role: "For vendors and freelancers",
    summary: "Cleaner briefs, accountable timelines, and a better relationship with the studio.",
    bullets: [
      "Receive clearer scope, references, and due dates.",
      "Submit quotes, bills, and progress updates through structured workflows.",
      "Build trust and ranking inside a verified marketplace layer.",
    ],
    Icon: Handshake,
  },
];

const metrics: Metric[] = [
  { label: "Projects orchestrated", value: "120+" },
  { label: "Admin hours saved / month", value: "86h" },
  { label: "Media items auto-sorted", value: "4.8k" },
  { label: "Approval lag reduced", value: "41%" },
];

const integrations = [
  "WhatsApp Cloud API",
  "Google Sheets",
  "Google Drive",
  "Google Photos",
  "Instagram Graph API",
  "Facebook Graph API",
  "Google Analytics",
  "n8n automations",
];

const outcomes: Outcome[] = [
  {
    project: "Luxury residential studio",
    result: "From scattered operations to one command center",
    detail:
      "Onboarding, spend tracking, and final handover became a single studio playbook instead of six disconnected tools.",
  },
  {
    project: "Multi-city freelance collective",
    result: "Clearer collaboration across designers and vendors",
    detail:
      "Role-based visibility and structured approvals reduced missed messages and duplicate follow-up.",
  },
  {
    project: "Content-led interior brand",
    result: "Finished projects started feeding the marketing engine",
    detail:
      "Handover albums became case studies, reels, and social drafts without rebuilding assets from scratch.",
  },
];

const pricing: PricingTier[] = [
  {
    name: "Starter",
    price: "$79",
    kicker: "For solo designers proving the workflow",
    items: [
      "Lead intake and project onboarding",
      "Google Sheets and Drive sync",
      "Core dashboard and milestone tracking",
      "Manual approval workflows",
    ],
  },
  {
    name: "Studio",
    price: "$249",
    kicker: "For growing firms managing multiple active sites",
    featured: true,
    items: [
      "Everything in Starter",
      "WhatsApp webhook ingestion",
      "OCR finance extraction and reminders",
      "AI media organization and summaries",
      "Handover package generation",
    ],
  },
  {
    name: "Signature",
    price: "Custom",
    kicker: "For premium studios building a client-facing operating layer",
    items: [
      "Everything in Studio",
      "Vendor marketplace and freelancer network",
      "Social publishing workflows",
      "White-labeled client portal",
      "Custom integration and onboarding support",
    ],
  },
];

const faqs: Faq[] = [
  {
    question: "Can this work if our team already lives in WhatsApp?",
    answer:
      "Yes. The platform is designed around that reality. WhatsApp stays the communication surface, while DesignerOS turns those events into structured operations, records, and follow-ups.",
  },
  {
    question: "Is Google Sheets the main database?",
    answer:
      "No. PostgreSQL should remain the system of record. Google Sheets is best used as a familiar mirror, export layer, or finance-facing convenience surface.",
  },
  {
    question: "How much of the workflow is fully automated?",
    answer:
      "Onboarding, sheet updates, OCR processing, reminders, and media classification can be automated. Public posting, financial edge cases, and design reviews should always keep a human approval step.",
  },
  {
    question: "What happens if WhatsApp group creation is restricted?",
    answer:
      "The platform should support two modes: official API provisioning where available, and an assisted flow where the group is created by the team and the final group ID is synced back into the project.",
  },
  {
    question: "Can this scale into a SaaS product later?",
    answer:
      "Yes. The recommended architecture is multi-tenant from day one, with provider adapters, queue-based workers, and clean boundaries between core product logic and external integrations.",
  },
];

const proofLogos = [
  "Meta-ready workflows",
  "Google Workspace native",
  "Built for premium studios",
  "Multi-project command center",
];

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.65, ease: "easeOut" },
};

export default function App() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="page-shell">
      <div className="ambient ambient-left" />
      <div className="ambient ambient-right" />
      <div className="ambient ambient-bottom" />

      <header className="topbar">
        <a className="brand" href="#hero">
          <div className="brand-mark">D</div>
          <div>
            <p>DesignerOS</p>
            <span>Studio operations for premium interiors</span>
          </div>
        </a>

        <nav className="topnav">
          <a href="#platform">Platform</a>
          <a href="#workflow">Workflow</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </nav>

        <div className="topbar-actions">
          <a className="button button-ghost" href="#platform">
            Explore platform
          </a>
          <a className="button button-primary" href="#cta">
            Book private demo
            <ArrowRight size={16} />
          </a>
        </div>
      </header>

      <main>
        <section id="hero" className="hero">
          <motion.div className="hero-copy" {...reveal}>
            <div className="eyebrow">
              <Sparkles size={16} />
              Built for premium interior design operations
            </div>
            <h1>Run your studio with the polish your spaces already have.</h1>
            <p className="hero-text">
              DesignerOS unifies client onboarding, WhatsApp communication,
              project documentation, vendor coordination, accounts tracking,
              final handover, and social-ready marketing into one intelligent
              operating layer.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#cta">
                Request a private walkthrough
                <ArrowRight size={16} />
              </a>
              <a className="button button-secondary" href="#pricing">
                See pricing
              </a>
            </div>

            <div className="metric-ribbon">
              {metrics.map((metric) => (
                <div key={metric.label} className="metric-chip">
                  <span>{metric.label}</span>
                  <strong>{metric.value}</strong>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div className="hero-visual" {...reveal}>
            <div className="visual-frame">
              <div className="frame-top">
                <span>DesignerOS command canvas</span>
                <BadgeCheck size={18} />
              </div>

              <div className="visual-grid">
                <article className="glass-card tall-card">
                  <p className="card-kicker">Studio overview</p>
                  <h2>Every message, bill, image, and approval feeds one system.</h2>
                  <ul className="signal-list">
                    <li>
                      <span className="signal-dot" />
                      New client onboarded in 96 seconds
                    </li>
                    <li>
                      <span className="signal-dot" />
                      Accounts sheet synced from WhatsApp media
                    </li>
                    <li>
                      <span className="signal-dot" />
                      Final handover assets ready for approval
                    </li>
                    <li>
                      <span className="signal-dot" />
                      Reels draft prepared for Instagram and Facebook
                    </li>
                  </ul>
                </article>

                <article className="glass-card mini-card">
                  <p className="card-kicker">Active projects</p>
                  <div className="mini-chart">
                    <div style={{ height: "36%" }} />
                    <div style={{ height: "58%" }} />
                    <div style={{ height: "49%" }} />
                    <div style={{ height: "82%" }} />
                    <div style={{ height: "74%" }} />
                  </div>
                </article>

                <article className="glass-card mini-card">
                  <p className="card-kicker">Spend confidence</p>
                  <div className="score-circle">
                    <strong>94</strong>
                    <span>ledger accuracy</span>
                  </div>
                </article>

                <article className="glass-card wide-card">
                  <p className="card-kicker">Operational loop</p>
                  <div className="loop-row">
                    <span>Lead</span>
                    <span>Delivery</span>
                    <span>Handover</span>
                    <span>Growth</span>
                  </div>
                </article>
              </div>
            </div>
          </motion.div>
        </section>

        <section className="proof-strip">
          <div className="proof-row">
            {proofLogos.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </section>

        <section id="platform" className="section">
          <motion.div className="section-heading" {...reveal}>
            <p className="eyebrow">Platform vision</p>
            <h2>A complete operating system for the business side of design.</h2>
            <p>
              Most studios do beautiful creative work with messy operational
              tooling. DesignerOS closes that gap with a premium layer that
              feels client-ready, team-friendly, and SaaS-scalable from day one.
            </p>
          </motion.div>

          <div className="story-grid">
            <motion.article className="story-card" {...reveal}>
              <div className="story-icon">
                <ShieldCheck size={20} />
              </div>
              <h3>Designed for trust</h3>
              <p>
                Clients need confidence. Designers need control. Vendors need
                clarity. The platform is built to reduce ambiguity at every
                stage of the project lifecycle.
              </p>
              <ul className="check-list">
                <li>
                  <Check size={16} />
                  Transparent milestones and approvals
                </li>
                <li>
                  <Check size={16} />
                  Audit-friendly finance and media records
                </li>
                <li>
                  <Check size={16} />
                  Human review for sensitive actions
                </li>
              </ul>
            </motion.article>

            <motion.article className="story-card story-card-accent" {...reveal}>
              <div className="story-icon">
                <Globe2 size={20} />
              </div>
              <h3>Built to scale beyond a single studio</h3>
              <p>
                The MVP is intentionally practical, but the architecture is
                already shaped for multi-tenant SaaS, marketplace expansion,
                automation workers, and white-labeled client experiences.
              </p>
              <div className="story-stats">
                <div>
                  <strong>Multi-tenant</strong>
                  <span>tenant-scoped data and roles</span>
                </div>
                <div>
                  <strong>Event-driven</strong>
                  <span>safe retries and integrations</span>
                </div>
              </div>
            </motion.article>
          </div>

          <div className="feature-grid">
            {features.map(({ title, body, stat, Icon }) => (
              <motion.article key={title} className="feature-card" {...reveal}>
                <div className="feature-icon">
                  <Icon size={20} />
                </div>
                <p className="feature-stat">{stat}</p>
                <h3>{title}</h3>
                <p>{body}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="workflow" className="section">
          <motion.div className="section-heading" {...reveal}>
            <p className="eyebrow">How it works</p>
            <h2>A workflow that feels luxurious to the client and disciplined to the team.</h2>
          </motion.div>

          <div className="workflow-grid">
            {workflow.map(({ phase, title, body, Icon }) => (
              <motion.article key={title} className="workflow-card" {...reveal}>
                <div className="workflow-head">
                  <span className="phase-pill">{phase}</span>
                  <div className="feature-icon">
                    <Icon size={20} />
                  </div>
                </div>
                <h3>{title}</h3>
                <p>{body}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section">
          <motion.div className="section-heading" {...reveal}>
            <p className="eyebrow">Role-based experience</p>
            <h2>Three audiences. One coherent product language.</h2>
          </motion.div>

          <div className="persona-grid">
            {personas.map(({ role, summary, bullets, Icon }) => (
              <motion.article key={role} className="persona-card" {...reveal}>
                <div className="journey-head">
                  <div className="feature-icon">
                    <Icon size={20} />
                  </div>
                  <h3>{role}</h3>
                </div>
                <p>{summary}</p>
                <ul className="check-list">
                  {bullets.map((item) => (
                    <li key={item}>
                      <Check size={16} />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section">
          <motion.div className="section-heading" {...reveal}>
            <p className="eyebrow">Integrations</p>
            <h2>Use the tools designers already know, without letting them fragment the business.</h2>
          </motion.div>

          <div className="integration-shell">
            <motion.article className="integration-panel" {...reveal}>
              <div className="panel-title">
                <Layers3 size={18} />
                Core stack
              </div>
              <div className="integration-grid">
                {integrations.map((item) => (
                  <span key={item} className="integration-pill">
                    {item}
                  </span>
                ))}
              </div>
            </motion.article>

            <motion.article className="integration-panel accent-panel" {...reveal}>
              <div className="panel-title">
                <Clock3 size={18} />
                Automation principles
              </div>
              <ul className="check-list">
                <li>
                  <Check size={16} />
                  Fast acknowledgement, asynchronous processing
                </li>
                <li>
                  <Check size={16} />
                  AI assists, humans approve
                </li>
                <li>
                  <Check size={16} />
                  Sheets mirror data, database owns truth
                </li>
              </ul>
            </motion.article>
          </div>
        </section>

        <section className="section">
          <motion.div className="section-heading" {...reveal}>
            <p className="eyebrow">Why it wins</p>
            <h2>This is not just project software. It is a studio growth loop.</h2>
          </motion.div>

          <div className="outcome-grid">
            {outcomes.map((outcome) => (
              <motion.article key={outcome.project} className="outcome-card" {...reveal}>
                <p className="feature-stat">{outcome.project}</p>
                <h3>{outcome.result}</h3>
                <p>{outcome.detail}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="pricing" className="section">
          <motion.div className="section-heading" {...reveal}>
            <p className="eyebrow">Pricing</p>
            <h2>Start lean, then grow into the full operating layer.</h2>
            <p>
              These tiers are designed for a realistic SaaS evolution: solo
              operators first, growing studios next, premium implementation for
              flagship firms after that.
            </p>
          </motion.div>

          <div className="pricing-grid">
            {pricing.map((tier) => (
              <motion.article
                key={tier.name}
                className={`pricing-card${tier.featured ? " pricing-card-featured" : ""}`}
                {...reveal}
              >
                <p className="feature-stat">{tier.kicker}</p>
                <h3>{tier.name}</h3>
                <div className="price-line">
                  <strong>{tier.price}</strong>
                  <span>{tier.price === "Custom" ? "engagement" : "/ month"}</span>
                </div>
                <ul className="check-list">
                  {tier.items.map((item) => (
                    <li key={item}>
                      <Check size={16} />
                      {item}
                    </li>
                  ))}
                </ul>
                <a className={`button ${tier.featured ? "button-primary" : "button-secondary"}`} href="#cta">
                  {tier.featured ? "Book studio demo" : "Talk to sales"}
                </a>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="faq" className="section">
          <motion.div className="section-heading" {...reveal}>
            <p className="eyebrow">FAQ</p>
            <h2>Practical answers for a real implementation.</h2>
          </motion.div>

          <div className="faq-list">
            {faqs.map((faq, index) => {
              const isOpen = index === openFaq;
              return (
                <motion.article key={faq.question} className="faq-card" {...reveal}>
                  <button
                    type="button"
                    className="faq-toggle"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown size={18} className={isOpen ? "chevron chevron-open" : "chevron"} />
                  </button>
                  {isOpen ? <p className="faq-answer">{faq.answer}</p> : null}
                </motion.article>
              );
            })}
          </div>
        </section>

        <section id="cta" className="section">
          <motion.div className="cta-shell" {...reveal}>
            <div className="cta-copy">
              <p className="eyebrow">Ready to launch</p>
              <h2>Build the premium studio experience before your competitors do.</h2>
              <p>
                Start with the operational backbone, then layer in OCR, AI
                media handling, handover generation, and social publishing as
                your studio matures.
              </p>
            </div>

            <div className="cta-panel">
              <div className="panel-title">
                <FileText size={18} />
                Private demo request
              </div>
              <div className="cta-form">
                <label>
                  <span>Studio name</span>
                  <input type="text" placeholder="Atelier North" />
                </label>
                <label>
                  <span>Work email</span>
                  <input type="email" placeholder="founder@ateliernorth.com" />
                </label>
                <label>
                  <span>Current pain point</span>
                  <textarea
                    rows={4}
                    placeholder="We manage client updates, bills, and site photos manually across WhatsApp and Sheets."
                  />
                </label>
                <a className="button button-primary button-block" href="mailto:hello@designeros.app">
                  Request a private walkthrough
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="footer">
        <div>
          <p className="footer-brand">DesignerOS</p>
          <span>Luxury-grade operations for modern interior studios.</span>
        </div>
        <div className="footer-links">
          <a href="#platform">Platform</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </div>
      </footer>
    </div>
  );
}
