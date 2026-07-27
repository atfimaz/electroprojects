import {
  ArrowRight,
  Bot,
  CheckCircle2,
  ChevronDown,
  Clock,
  Cpu,
  MessageCircle,
  Package,
  Rocket,
  Search,
  Users,
  Wifi,
  Wrench,
  Zap,
  FileText,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import api from "../services/api";
import SectionTitle from "../components/SectionTitle";
import ProductCard from "../components/ProductCard";
import KitCard from "../components/KitCard";
import Newsletter from "../components/Newsletter";
import LoadingSpinner from "../components/LoadingSpinner";
import SEO from "../components/SEO";

// ─── Static Data ───────────────────────────────────────────────────────────

const heroStats = [
  { value: "50+", label: "Students helped" },
  { value: "2–4d", label: "Avg. delivery" },
  { value: "₹299", label: "Kits start at" },
];

const trustItems = [
  { icon: Users, label: "50+ students helped" },
  { icon: MessageCircle, label: "WhatsApp support" },
  { icon: Clock, label: "Same-day dispatch" },
  { icon: Package, label: "Complete project kits" },
];

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Browse or describe your project",
    description:
      "Search by domain or tell us what you're building. We'll point you to the right kit or components.",
  },
  {
    number: "02",
    icon: Package,
    title: "We pack everything you need",
    description:
      "Your kit ships with components, tested code, wiring diagrams, and a documentation template.",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Build, submit, done",
    description:
      "Stuck somewhere? WhatsApp us. Free basic troubleshooting on every kit we sell.",
  },
];

const domains = [
  { label: "IoT", icon: Wifi,      bg: "bg-cyan-100   dark:bg-cyan-950/50",   text: "text-cyan-800   dark:text-cyan-300",   border: "border-cyan-200   dark:border-cyan-800/50",   dot: "bg-cyan-500"   },
  { label: "Robotics", icon: Bot,  bg: "bg-purple-100 dark:bg-purple-950/50", text: "text-purple-800 dark:text-purple-300", border: "border-purple-200 dark:border-purple-800/50", dot: "bg-purple-500" },
  { label: "Arduino", icon: Cpu,   bg: "bg-blue-100   dark:bg-blue-950/50",   text: "text-blue-800   dark:text-blue-300",   border: "border-blue-200   dark:border-blue-800/50",   dot: "bg-blue-500"   },
  { label: "Sensors",  icon: Zap,  bg: "bg-amber-100  dark:bg-amber-950/50",  text: "text-amber-800  dark:text-amber-300",  border: "border-amber-200  dark:border-amber-800/50",  dot: "bg-amber-500"  },
  { label: "Power Electronics", icon: Wrench, bg: "bg-orange-100 dark:bg-orange-950/50", text: "text-orange-800 dark:text-orange-300", border: "border-orange-200 dark:border-orange-800/50", dot: "bg-orange-500" },
  { label: "Raspberry Pi", icon: FileText, bg: "bg-rose-100 dark:bg-rose-950/50", text: "text-rose-800 dark:text-rose-300", border: "border-rose-200 dark:border-rose-800/50", dot: "bg-rose-500" },
];

const kits = [
  { name: "Arduino Starter Kit", description: "Perfect for first-time builders and student projects.", price: 49 },
  { name: "ESP32 IoT Kit", description: "For connected devices, dashboards, and automation.", price: 79 },
  { name: "Robotics Core Kit", description: "Motion, sensing, and rapid prototyping in one box.", price: 129 },
];

const faqs = [
  {
    q: "What comes in a project kit?",
    a: "All the components for the project, pre-tested code, wiring diagrams, and a documentation template — everything you need to build and present.",
  },
  {
    q: "Can you help if I get stuck mid-project?",
    a: "Yes. WhatsApp us anytime. We offer free basic troubleshooting on any kit you buy from us.",
  },
  {
    q: "How long does delivery take?",
    a: "Same-day dispatch for orders before 2 PM. Most locations receive delivery in 2–4 working days.",
  },
  {
    q: "Can I buy individual components instead of a full kit?",
    a: "Yes — the shop has all individual components if you already have some parts and only need specific ones.",
  },
  {
    q: "Can you handle bulk orders for a whole batch?",
    a: "Absolutely. WhatsApp us for bulk pricing. We regularly handle large batch orders before semester deadlines.",
  },
];

// ─── FAQ Accordion ──────────────────────────────────────────────────────────

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-slate-100 dark:border-slate-800">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-4 text-left"
      >
        <span className="pr-4 text-sm font-semibold text-slate-900 sm:text-base dark:text-white">
          {q}
        </span>
        <ChevronDown
          className={`h-4 w-4 flex-shrink-0 text-slate-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="ans"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <p className="pb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Page ───────────────────────────────────────────────────────────────────

export default function HomePage() {
  const { data: featuredProducts = [], isLoading: productsLoading } = useQuery({
    queryKey: ["products", "featured"],
    queryFn: async () => {
      const { data } = await api.get("/products", { params: { featured: true } });
      return data.products;
    },
  });

  return (
    <div className="space-y-16 pb-16">
      <SEO
        title="Home"
        description="Everything for your school or university project in one place — components, ready-made kits, and expert help."
        path="/"
      />

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/60">
        {/* Background accent blobs */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-100 opacity-60 blur-3xl dark:bg-blue-900/30" />
        <div className="pointer-events-none absolute -bottom-16 left-1/3 h-56 w-56 rounded-full bg-cyan-100 opacity-50 blur-3xl dark:bg-cyan-900/20" />

        <div className="relative grid gap-0 lg:grid-cols-2">
          {/* Left — copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-center px-8 py-12 sm:px-12 lg:py-16"
          >
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">
              🎓 For school &amp; university students
            </span>

            <h1 className="font-display mt-5 text-4xl font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.5rem] dark:text-white">
              Stop hunting<br />
              components.<br />
              <span className="text-blue-600 dark:text-cyan-400">Start building.</span>
            </h1>

            <p className="mt-5 max-w-md text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Everything for your school or university project — components,
              ready-made kits, and expert help. All in one place, delivered to
              your door.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-700 hover:-translate-y-0.5 dark:bg-cyan-600 dark:shadow-cyan-600/20 dark:hover:bg-cyan-500"
              >
                Browse Project Kits <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50 hover:-translate-y-0.5 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-green-500 text-green-500"
                  aria-hidden="true"
                >
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.717-1.456L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.45 5.166 0 9.365-4.194 9.368-9.356.002-2.502-.974-4.855-2.748-6.63A9.27 9.27 0 0 0 12.008 1.9c-5.177 0-9.386 4.192-9.39 9.356a9.298 9.298 0 0 0 1.487 4.993l-.974 3.564 3.656-.959c.001 0-.001 0 0 0zm11.366-6.406c-.312-.156-1.848-.913-2.128-1.015-.282-.1-.487-.152-.691.152-.204.304-.791.997-.97 1.203-.178.205-.357.228-.669.072-1.748-.874-2.855-1.529-3.993-3.483-.3-.518.3-.481.859-1.6.096-.19.048-.356-.024-.507-.072-.152-.691-1.666-.947-2.28-.248-.598-.5-.517-.69-.526-.179-.009-.384-.01-.59-.01-.205 0-.54.077-.822.384-.282.308-1.077 1.053-1.077 2.569 0 1.516 1.101 2.983 1.255 3.188.154.205 2.167 3.31 5.25 4.643.733.316 1.306.505 1.753.647.737.234 1.407.2 1.938.12.59-.09 1.847-.756 2.109-1.45.263-.693.263-1.288.184-1.413-.079-.125-.292-.203-.604-.36l.003-.004z" />
                </svg>
                Chat on WhatsApp
              </a>
            </div>

            {/* Quick stats */}
            <div className="mt-10 flex gap-6">
              {heroStats.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-2xl font-bold text-slate-900 dark:text-white">{s.value}</p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-500">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — domain grid */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="hidden lg:flex flex-col justify-center gap-3 bg-white/60 dark:bg-slate-900/40 border-l border-slate-200/80 dark:border-slate-800/60 px-10 py-12"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
              What are you building?
            </p>
            <div className="grid grid-cols-2 gap-3">
              {domains.map(({ label, icon: Icon, bg, text, border, dot }) => (
                <Link
                  key={label}
                  to={`/shop?category=${encodeURIComponent(label)}`}
                  className={`group flex items-center gap-3 rounded-2xl border p-4 transition hover:-translate-y-0.5 hover:shadow-md ${bg} ${border}`}
                >
                  <div className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-white/70 dark:bg-white/10 ${text}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className={`text-sm font-semibold leading-tight ${text}`}>{label}</span>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── TRUST STRIP ──────────────────────────────────────────────────── */}
      <div className="-mt-6 flex flex-wrap justify-center gap-x-8 gap-y-3">
        {trustItems.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <Icon className="h-4 w-4 text-blue-500 dark:text-cyan-500" />
            {label}
          </div>
        ))}
      </div>

      {/* ── HOW IT WORKS ─────────────────────────────────────────────────── */}
      <section className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-12 dark:border-slate-800/60 dark:bg-slate-900/50">
        <div className="mb-10 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-500">How it works</p>
          <h2 className="font-display mt-3 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
            From idea to submission in three steps.
          </h2>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex flex-col gap-4"
              >
                <div className="flex items-center gap-3">
                  <span className="font-display text-4xl font-bold text-blue-600/20 dark:text-cyan-400/20">{step.number}</span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{step.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ── DOMAIN CATEGORIES (mobile pill row) ──────────────────────────── */}
      <section className="lg:hidden">
        <SectionTitle eyebrow="Categories" title="Browse by what you're building" centered />
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          {domains.map(({ label, icon: Icon, bg, text, border, dot }) => (
            <Link
              key={label}
              to={`/shop?category=${encodeURIComponent(label)}`}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5 hover:shadow-md ${bg} ${text} ${border}`}
            >
              <span className={`h-2 w-2 rounded-full ${dot}`} />
              {label}
            </Link>
          ))}
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ────────────────────────────────────────────── */}
      <section>
        <SectionTitle
          eyebrow="Featured Products"
          title="Popular picks for your next project"
          description="Components and boards trusted by students across colleges."
        />
        {productsLoading ? (
          <LoadingSpinner />
        ) : featuredProducts.length > 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} showBorder={false} />
            ))}
          </div>
        ) : null}
        <div className="mt-6 text-center">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-cyan-400 dark:hover:text-cyan-300"
          >
            View all products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* ── UNIVERSITY/SCHOOL PROJECT BANNER ─────────────────────────────── */}
      <section className="relative overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 p-8 shadow-xl shadow-blue-600/20 sm:p-10 dark:border-blue-900/50">
        {/* decorative circles */}
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/5" />
        <div className="pointer-events-none absolute -bottom-8 right-1/4 h-40 w-40 rounded-full bg-white/5" />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white">
              🎓 School &amp; University Projects
            </span>
            <h2 className="font-display mt-4 text-2xl font-bold text-white sm:text-3xl">
              Ready-made project kits — with code, docs, and all components.
            </h2>
            <p className="mt-3 text-blue-100">
              50+ kits designed for school and university submissions. Everything
              in one box — no last-minute panic buying.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-blue-200">
              {["✓ Tested code", "✓ Wiring diagrams", "✓ Documentation template", "✓ WhatsApp help"].map((i) => (
                <span key={i}>{i}</span>
              ))}
            </div>
          </div>
          <Link
            to="/shop"
            className="inline-flex flex-shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-blue-700 shadow-lg transition hover:bg-blue-50 hover:-translate-y-0.5"
          >
            See Project Kits <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* ── PROJECT KITS ─────────────────────────────────────────────────── */}
      <section>
        <SectionTitle
          eyebrow="Starter Kits"
          title="Pre-packed — no separate ordering"
          description="All the parts you need for a project, bundled and ready to ship."
        />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {kits.map((kit) => (
            <KitCard key={kit.name} kit={kit} />
          ))}
        </div>
      </section>

      {/* ── 3D PRINTING ──────────────────────────────────────────────────── */}
      <section className="flex flex-col gap-6 rounded-3xl border border-slate-200/80 bg-white p-8 dark:border-slate-800/60 dark:bg-slate-900/50 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">3D Printing</p>
          <h3 className="font-display mt-2 text-xl font-bold text-slate-900 dark:text-white">
            Need a custom enclosure or part?
          </h3>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Upload your STL and get a quote in minutes. Perfect for project
            casings and prototypes.
          </p>
        </div>
        <Link
          to="/3d-printing"
          className="inline-flex flex-shrink-0 items-center gap-2 rounded-full bg-slate-900 px-6 py-3 font-semibold text-white transition hover:bg-slate-800 hover:-translate-y-0.5 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
        >
          Start a Print Request <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      {/* ── STUDENT FAQ ──────────────────────────────────────────────────── */}
      <section>
        <SectionTitle
          eyebrow="FAQ"
          title="Questions students ask us"
          description="Straight answers, no fluff."
          centered
        />
        <div className="mx-auto mt-8 max-w-2xl divide-y divide-slate-100 rounded-3xl border border-slate-200/80 bg-white px-6 dark:divide-slate-800 dark:border-slate-800/60 dark:bg-slate-900/50">
          {faqs.map((item) => (
            <FAQItem key={item.q} q={item.q} a={item.a} />
          ))}
        </div>
      </section>

      {/* ── NEWSLETTER ───────────────────────────────────────────────────── */}
      <Newsletter />
    </div>
  );
}
