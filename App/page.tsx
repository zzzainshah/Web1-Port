"use client";
import { useEffect, useRef, useState } from "react";
import { motion, MotionConfig, animate, useInView, useReducedMotion } from "framer-motion";
import { Menu, X, Palette, Code2, Search, Share2, Linkedin, Mail, MessageCircle } from "lucide-react";
import * as c from "./content";

const icons = [Palette, Code2, Search, Share2];
const wrap = "mx-auto max-w-6xl px-6";
const h2 = "font-display text-4xl leading-tight text-white md:text-5xl";
const gold = "rounded-full bg-gold px-7 py-3 font-bold text-navy transition hover:-translate-y-0.5 hover:brightness-110";
const ghost = "rounded-full border border-mist/40 px-7 py-3 font-bold text-white transition hover:border-gold";
const rise = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } };

function Count({ from, to, suffix }: { from: number; to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  const still = useReducedMotion();
  const [n, setN] = useState(from);
  useEffect(() => {
    if (!seen) return;
    if (still) { setN(to); return; }
    const a = animate(from, to, { duration: 1.4, onUpdate: v => setN(Math.round(v)) });
    return () => a.stop();
  }, [seen, still, from, to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

export default function Home() {
  const [open, setOpen] = useState(false);
  const links = c.nav.map(([t, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="py-2 transition hover:text-gold">{t}</a>);
  return (
    <MotionConfig reducedMotion="user">
      <header className="fixed inset-x-0 top-0 z-20 border-b border-white/10 bg-navy/85 backdrop-blur">
        <nav className={`${wrap} flex items-center justify-between py-4`}>
          <a href="#top" className="font-display text-xl text-white">Zain Shah</a>
          <div className="hidden gap-8 text-sm md:flex">{links}</div>
          <button className="md:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </nav>
        {open && <div className="flex flex-col px-6 pb-4 md:hidden">{links}</div>}
      </header>

      <main id="top" className="overflow-x-clip">
        <section className={`${wrap} relative grid min-h-screen items-center gap-14 pb-16 pt-28 lg:grid-cols-[1.3fr_1fr]`}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="font-bold text-gold">{c.name}</p>
            <p>{c.role}</p>
            <h1 className="mt-6 font-display text-5xl leading-[1.08] text-white md:text-7xl">Turning Opportunities Into Actionable Leads.</h1>
            <p className="mt-6 max-w-xl text-lg">Helping businesses discover fresh opportunities through specialized Bark.com lead generation and targeted US market research.</p>
            <div className="mt-9 flex flex-wrap gap-4"><a href="#work" className={gold}>Explore My Work</a><a href="#contact" className={ghost}>Let’s Connect</a></div>
          </motion.div>
          <div className="relative mx-auto aspect-square w-full max-w-sm" role="img" aria-label="Research radar covering four service categories">
            {[0, 14, 28].map(i => <div key={i} className="absolute rounded-full border border-bark/30" style={{ inset: `${i}%` }} />)}
            <motion.div className="absolute inset-0 rounded-full" style={{ background: "conic-gradient(rgba(76,141,255,.35),transparent 25%)" }} animate={{ rotate: 360 }} transition={{ duration: 9, repeat: Infinity, ease: "linear" }} />
            <div className="absolute inset-0 m-auto flex h-24 w-24 items-center justify-center rounded-full bg-gold font-display text-2xl text-navy">USA</div>
            {["Web design", "Development", "SEO", "SMM"].map((t, i) => (
              <span key={t} className={`absolute rounded-full border border-white/15 bg-panel px-4 py-2 text-sm text-white ${["left-0 top-[18%]", "right-0 top-[30%]", "bottom-[12%] left-[10%]", "bottom-[20%] right-[6%]"][i]}`}>{t}</span>
            ))}
          </div>
        </section>

        <section id="about" className="bg-[#EEF1F6] py-24 text-navy">
          <motion.div {...rise} className={`${wrap} grid gap-10 md:grid-cols-2`}>
            <h2 className="font-display text-4xl md:text-5xl">More Than Just Lead Generation.</h2>
            <div className="space-y-4 text-lg text-slate-700">
              <p>For 5 years I have specialized in Bark.com lead generation, with my attention on the United States market.</p>
              <p>I source fresh, location-specific leads and understand what sets web design, web development, SEO and social media marketing enquiries apart.</p>
              <p>My approach is simple: research carefully, keep leads relevant and accurate, and deliver consistently.</p>
            </div>
          </motion.div>
        </section>

        <section aria-label="Experience" className={`${wrap} grid grid-cols-2 gap-y-10 py-20 lg:grid-cols-4`}>
          {c.stats.map(s => (
            <div key={s.label} className="border-l border-gold/60 pl-5">
              <p className="font-display text-5xl text-white">{s.text ?? <Count {...s} />}</p>
              <p className="mt-2 text-sm">{s.label}</p>
            </div>
          ))}
        </section>

        <section id="work" className={`${wrap} py-20`}>
          <h2 className={h2}>My Specializations</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {c.services.map(([t, d], i) => { const Icon = icons[i]; return (
              <motion.article key={t} whileHover={{ y: -6 }} className="rounded-3xl border border-white/10 bg-panel p-8 transition-colors hover:border-gold/70">
                <Icon className="text-gold" size={30} aria-hidden />
                <h3 className="mt-6 font-display text-2xl text-white">{t}</h3>
                <p className="mt-3">{d}</p>
              </motion.article>); })}
          </div>
        </section>

        <section id="workflow" className={`${wrap} py-20`}>
          <h2 className={h2}>How I Approach Lead Generation</h2>
          <ol className="mt-12 grid gap-8 md:grid-cols-4">
            {c.steps.map(([t, d], i) => (
              <motion.li key={t} {...rise} transition={{ duration: 0.5, delay: i * 0.12 }} className="border-t-2 border-bark pt-5">
                <span className="font-display text-3xl text-gold">{i + 1}</span>
                <h3 className="mt-3 font-bold text-white">{t}</h3>
                <p className="mt-2 text-sm">{d}</p>
              </motion.li>
            ))}
          </ol>
        </section>

        <section className={`${wrap} py-20`}>
          <h2 className={h2}>Why Work With Me</h2>
          <div className="mt-12 grid gap-4 md:grid-cols-6">
            {c.strengths.map(([t, d], i) => (
              <div key={t} className={`rounded-2xl p-7 ${["md:col-span-4", "md:col-span-2", "md:col-span-2", "md:col-span-4", "md:col-span-3", "md:col-span-3"][i]} ${i === 0 ? "bg-gold text-navy" : "bg-panel"}`}>
                <h3 className={`font-display text-2xl ${i === 0 ? "" : "text-white"}`}>{t}</h3>
                <p className="mt-2">{d}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className={`${wrap} py-28 text-center`}>
          <motion.div {...rise}>
            <h2 className={h2}>Let’s Create New Opportunities.</h2>
            <p className="mx-auto mt-5 max-w-xl text-lg">Looking for a dedicated Bark Lead Generation specialist? Let’s connect and discuss how I can contribute to your business.</p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <a href={c.whatsapp} target="_blank" rel="noopener noreferrer" className={`${gold} flex items-center gap-2`}><MessageCircle size={18} />Contact me on WhatsApp</a>
              <a href={c.linkedin} target="_blank" rel="noopener noreferrer" className={`${ghost} flex items-center gap-2`}><Linkedin size={18} />LinkedIn</a>
            </div>
            <p className="mt-6 flex items-center justify-center gap-2 text-sm"><Mail size={16} />{c.email ? <a href={`mailto:${c.email}`}>{c.email}</a> : "[Email to be added]"}</p>
          </motion.div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-10">
        <div className={`${wrap} flex flex-col justify-between gap-6 md:flex-row`}>
          <div><p className="font-display text-white">{c.name}</p><p className="text-sm">{c.role}</p></div>
          <div className="flex flex-wrap gap-6 text-sm">{links}</div>
          <p className="text-sm">© {new Date().getFullYear()} {c.name}</p>
        </div>
      </footer>
    </MotionConfig>
  );
}
