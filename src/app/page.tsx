"use client";

import { motion } from "framer-motion";
import { Cloud, ShieldCheck, DatabaseZap, Activity, ArrowRight, ServerCog, Scale } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative min-h-screen font-sans">
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Capabilities />
        <Compliance />
        <CTA />
      </main>
      <SiteFooter />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 backdrop-blur supports-[backdrop-filter]:bg-black/40">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <Link href="#" className="flex items-center gap-2">
          <div className="size-7 rounded bg-gradient-to-tr from-fuchsia-600 to-cyan-400" />
          <span className="text-zinc-100 font-semibold tracking-tight">Multi‑Cloud Orchestrator</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm text-zinc-300">
          <a href="#capabilities" className="hover:text-white transition">Capabilities</a>
          <a href="#compliance" className="hover:text-white transition">Compliance</a>
          <a href="#" className="hover:text-white transition">Docs</a>
        </nav>
        <div className="flex items-center gap-3">
          <button className="hidden sm:inline-flex h-10 rounded-md px-4 text-sm text-zinc-300 hover:text-white transition">Sign in</button>
          <button className="group inline-flex h-10 items-center gap-2 rounded-md bg-white text-black px-4 text-sm font-medium hover:bg-zinc-200 transition">
            Get Started
            <ArrowRight className="size-4 transition -translate-x-0.5 group-hover:translate-x-0" />
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 h-[600px] w-[1200px] rounded-full bg-gradient-to-b from-fuchsia-600/20 to-cyan-400/10 blur-3xl" />
      </div>
      <div className="mx-auto max-w-7xl px-6 py-28">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">
            <span className="inline-flex items-center gap-1">
              <Cloud className="size-3.5" /> Multi‑Cloud Infrastructure Orchestration
            </span>
            <span className="h-1 w-1 rounded-full bg-zinc-500" />
            <span>AWS · Azure · GCP</span>
          </div>
          <h1 className="mt-6 text-4xl sm:text-6xl font-semibold tracking-tight text-white">
            Seamlessly manage enterprise workloads across clouds
          </h1>
          <p className="mt-6 text-zinc-300 text-lg">
            Intelligent allocation for cost, performance, and compliance. Automated disaster recovery and cross‑cloud data synchronization, built for regulated enterprises.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="group inline-flex h-11 items-center gap-2 rounded-lg bg-white text-black px-5 text-sm font-medium hover:bg-zinc-200 transition">
              Launch Demo
              <ArrowRight className="size-4 transition -translate-x-0.5 group-hover:translate-x-0" />
            </button>
            <button className="h-11 rounded-lg border border-white/15 bg-white/5 px-5 text-sm text-zinc-200 hover:bg-white/10 transition">
              View Architecture
            </button>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.6, delay: 0.1 }} className="mx-auto mt-14 grid w-full max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2">
          <FeatureCard icon={<ServerCog className="size-5" />} title="Intelligent Orchestration" desc="Place workloads across clouds based on real‑time cost, latency, and policy guardrails." accent="from-fuchsia-500/20 to-fuchsia-500/0" />
          <FeatureCard icon={<Activity className="size-5" />} title="Automated DR" desc="Cross‑cloud failover and data replication with RPO/RTO objectives you define." accent="from-cyan-400/20 to-cyan-400/0" />
          <FeatureCard icon={<DatabaseZap className="size-5" />} title="Sync & Portability" desc="Consistent Terraform‑driven provisioning and data sync pipelines across providers." accent="from-emerald-400/20 to-emerald-400/0" />
          <FeatureCard icon={<ShieldCheck className="size-5" />} title="Enterprise Compliance" desc="Controls and monitoring for SOX, GDPR with continuous evidence collection." accent="from-amber-400/20 to-amber-400/0" />
        </motion.div>
      </div>
    </section>
  );
}

function FeatureCard({ icon, title, desc, accent }: { icon: React.ReactNode; title: string; desc: string; accent: string }) {
  return (
    <motion.div whileHover={{ y: -3 }} className="glass relative rounded-xl p-5">
      <div className={`pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-b ${accent}`} />
      <div className="relative z-10">
        <div className="mb-3 inline-flex items-center justify-center rounded-md bg-white/10 p-2 text-zinc-100">
          {icon}
        </div>
        <h3 className="text-lg font-medium text-white">{title}</h3>
        <p className="mt-1 text-sm text-zinc-300">{desc}</p>
      </div>
    </motion.div>
  );
}

function TrustBar() {
  return (
    <div className="mx-auto max-w-7xl px-6">
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          "Terraform",
          "AWS",
          "Azure",
          "GCP",
        ].map((name) => (
          <div key={name} className="glass rounded-lg px-4 py-3 text-center text-sm text-zinc-300">
            {name}
          </div>
        ))}
      </div>
    </div>
  );
}

function Capabilities() {
  const items = [
    {
      icon: <Scale className="size-5" />,
      title: "Policy‑driven placement",
      desc: "Define business rules for cost, latency, data residency, and compliance to guide orchestration.",
    },
    {
      icon: <ServerCog className="size-5" />,
      title: "Unified control plane",
      desc: "Provision with Terraform and manage via a single pane across AWS, Azure, and GCP APIs.",
    },
    {
      icon: <DatabaseZap className="size-5" />,
      title: "Cross‑cloud data sync",
      desc: "Change‑data‑capture and storage‑class mapping for consistent datasets across clouds.",
    },
    {
      icon: <Activity className="size-5" />,
      title: "SLO‑aware automation",
      desc: "Health checks and auto‑failover honoring your RPO/RTO and performance SLOs.",
    },
  ];

  return (
    <section id="capabilities" className="mx-auto max-w-7xl px-6 py-24">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <h2 className="text-3xl sm:text-4xl font-semibold text-white">Built for scale, reliability, and cost control</h2>
          <p className="mt-4 text-zinc-300">
            Balance spend with performance while staying compliant. The platform continuously evaluates provider pricing, regional latency, and policy constraints to place and move workloads intelligently.
          </p>
          <ul className="mt-8 space-y-4">
            {items.map((item) => (
              <li key={item.title} className="flex items-start gap-3">
                <div className="mt-0.5 rounded-md bg-white/10 p-2 text-zinc-100">{item.icon}</div>
                <div>
                  <p className="text-zinc-100 font-medium">{item.title}</p>
                  <p className="text-zinc-400 text-sm">{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }} className="relative">
          <div className="glass relative rounded-2xl p-6">
            <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-tr from-fuchsia-600/20 to-cyan-400/20 blur-2xl -z-10" />
            <div className="grid gap-4 sm:grid-cols-2">
              <Stat label="Avg. cost reduction" value="28%" />
              <Stat label="Median RTO" value="< 60s" />
              <Stat label="Managed assets" value="> 10k" />
              <Stat label="Compliance checks" value="+150" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-5 text-center">
      <div className="text-2xl font-semibold text-white">{value}</div>
      <div className="mt-1 text-xs text-zinc-400">{label}</div>
    </div>
  );
}

function Compliance() {
  return (
    <section id="compliance" className="mx-auto max-w-7xl px-6 py-24">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl sm:text-4xl font-semibold text-white">Continuous compliance for SOX and GDPR</h2>
        <p className="mt-4 text-zinc-300">
          Pre‑built controls, evidence collection, and drift detection mapped to SOX and GDPR requirements. Export reports and integrate with your GRC tools.
        </p>
      </div>
      <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-3">
        {["Access controls", "Data residency", "Audit trails"].map((item) => (
          <motion.div key={item} whileHover={{ y: -3 }} className="glass rounded-xl p-5 text-center text-sm text-zinc-300">
            {item}
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 pb-24">
      <div className="glass relative overflow-hidden rounded-2xl p-8 sm:p-12">
        <div className="absolute inset-0 bg-gradient-to-tr from-fuchsia-600/10 to-cyan-400/10" />
        <div className="relative z-10 grid items-center gap-6 sm:grid-cols-2">
          <div>
            <h3 className="text-2xl sm:text-3xl font-semibold text-white">Ready to orchestrate across clouds?</h3>
            <p className="mt-2 text-zinc-300">Deploy the reference architecture on your account with Terraform in minutes.</p>
          </div>
          <div className="flex justify-end gap-3">
            <button className="h-11 rounded-lg border border-white/15 bg-white/5 px-5 text-sm text-zinc-200 hover:bg-white/10 transition">View Docs</button>
            <button className="group inline-flex h-11 items-center gap-2 rounded-lg bg-white text-black px-5 text-sm font-medium hover:bg-zinc-200 transition">
              Start Free
              <ArrowRight className="size-4 transition -translate-x-0.5 group-hover:translate-x-0" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-white/10 py-10 text-center text-sm text-zinc-500">
      <div className="mx-auto max-w-7xl px-6">
        © {new Date().getFullYear()} Multi‑Cloud Orchestrator. All rights reserved.
      </div>
    </footer>
  );
}
