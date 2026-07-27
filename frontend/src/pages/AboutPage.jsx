import SEO from "../components/SEO";
import { MessageCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const values = [
  {
    title: "Student-first pricing",
    desc: "We know the budget pressure of a college project. Every kit is priced to not hurt your pocket.",
  },
  {
    title: "Everything in one box",
    desc: "We pre-test and pack everything together so you don't waste time hunting for missing parts.",
  },
  {
    title: "Real support, not bots",
    desc: "Stuck at 11 PM before a submission? WhatsApp us. We actually reply.",
  },
  {
    title: "No compromise on quality",
    desc: "Every component we ship is tested before packing. No dead-on-arrival parts.",
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-16">
      <SEO
        title="About"
        description="ElectroProject — started by students who were tired of running to 5 shops for one project."
        path="/about"
      />

      {/* Hero */}
      <div className="rounded-2xl border border-slate-200/60 bg-gradient-to-br from-blue-50/60 to-cyan-50/60 p-8 backdrop-blur dark:border-slate-800/60 dark:from-slate-900/60 dark:to-slate-950/60 sm:p-12">
        <p className="text-sm font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
          Our story
        </p>
        <h1 className="font-display mt-4 text-4xl font-bold text-slate-900 dark:text-white sm:text-5xl">
          Started by students,<br className="hidden sm:block" /> for students.
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          We started ElectroProject because we were tired of it ourselves — running
          to 4 different shops across town, waiting a week for components to arrive,
          and still showing up to the lab with the wrong part. There had to be a
          better way.
        </p>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          So we built it. A single place where college students can get every
          component, kit, or expert help they need for their projects — without
          the running around.
        </p>
        <a
          href="https://wa.me/91XXXXXXXXXX"
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
        >
          <MessageCircle className="h-4 w-4 text-green-400" />
          Say hello on WhatsApp
        </a>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { value: "50+", label: "Students helped" },
          { value: "100+", label: "Components available" },
          { value: "2–4d", label: "Average delivery" },
          { value: "24/7", label: "WhatsApp support" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="rounded-2xl border border-slate-200/60 bg-white/60 p-6 text-center backdrop-blur dark:border-slate-800/60 dark:bg-slate-900/40"
          >
            <p className="font-display text-3xl font-bold text-slate-900 dark:text-white">
              {stat.value}
            </p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Values */}
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
          What we stand for
        </p>
        <h2 className="font-display mt-3 text-3xl font-bold text-slate-900 dark:text-white">
          Why students choose us
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl border border-slate-200/60 bg-white/50 p-6 backdrop-blur dark:border-slate-800/60 dark:bg-slate-900/40"
            >
              <h3 className="font-display font-bold text-slate-900 dark:text-white">
                {v.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {v.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="rounded-2xl bg-slate-900 p-8 text-center dark:bg-slate-950/80 sm:p-12">
        <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
          Got a project coming up?
        </h2>
        <p className="mt-3 text-slate-400">
          Browse our kits or drop us a message. We'll help you figure out what
          you need.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Browse Kits <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="https://wa.me/91XXXXXXXXXX"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-6 py-3 font-semibold text-white transition hover:bg-slate-800"
          >
            <MessageCircle className="h-4 w-4 text-green-400" />
            WhatsApp us
          </a>
        </div>
      </div>
    </div>
  );
}
