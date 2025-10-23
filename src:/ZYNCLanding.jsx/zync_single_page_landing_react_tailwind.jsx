// src/ZYNCLanding.jsx
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Twitter, Send, Link as LinkIcon, Coins, Rocket, ShieldCheck, Sparkles } from "lucide-react";

// ====== QUICK SETTINGS (edit these) ======
const PUMPFUN_LINK = "https://pump.fun/coin/your-zync-link"; // Remplace par le vrai lien
const TELEGRAM_LINK = "https://t.me/JoinZYNC";
const TWITTER_LINK = "https://twitter.com/ZYNCtoken";

// Brand colors
const brand = {
  primary: "#0ea5ff", // electric blue
  primarySoft: "#7dd3fc",
  bgStart: "#0b1220",
  bgEnd: "#020617",
};

// Small helper components
const Glow = ({ className = "" }) => (
  <div
    className={`pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,white,transparent_65%)] ${className}`}
    style={{
      background:
        "radial-gradient(60% 60% at 50% 40%, rgba(14,165,255,0.25), transparent 60%), radial-gradient(40% 40% at 20% 80%, rgba(125,211,252,0.15), transparent 60%)",
      filter: "blur(40px)",
    }}
  />
);

const Section = ({ id, title, subtitle, children }) => (
  <section id={id} className="relative py-20 md:py-28">
    <div className="container mx-auto max-w-6xl px-6">
      <div className="mb-10">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-white/95">{title}</h2>
        {subtitle && (
          <p className="mt-2 text-white/60 max-w-3xl">{subtitle}</p>
        )}
      </div>
      {children}
    </div>
  </section>
);

export default function ZYNCLanding() {
  return (
    <div className="min-h-screen text-white" style={{
      background: `radial-gradient(1200px 600px at 70% -10%, rgba(14,165,255,0.15), transparent 60%), linear-gradient(180deg, ${brand.bgStart}, ${brand.bgEnd})`,
    }}>
      {/* NAV */}
      <nav className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-black/30 bg-black/20 border-b border-white/10">
        <div className="container mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative h-8 w-8 rounded-lg bg-white/5 grid place-items-center overflow-hidden">
              <Sparkles className="h-4 w-4 text-sky-300" />
              <Glow />
            </div>
            <span className="font-semibold tracking-wider">
              ZYNC <span className="text-sky-300">$ZYNC</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm text-white/70">
            <a href="#about" className="hover:text-white">À propos</a>
            <a href="#tokenomics" className="hover:text-white">Tokenomics</a>
            <a href="#roadmap" className="hover:text-white">Roadmap</a>
            <a href="#faq" className="hover:text-white">FAQ</a>
            <a href={TWITTER_LINK} target="_blank" className="inline-flex items-center gap-2 hover:text-white" rel="noreferrer"><Twitter className="h-4 w-4"/>X</a>
            <a href={TELEGRAM_LINK} target="_blank" className="inline-flex items-center gap-2 hover:text-white" rel="noreferrer"><Send className="h-4 w-4"/>Telegram</a>
            <a href={PUMPFUN_LINK} target="_blank" className="group inline-flex items-center gap-2 rounded-xl bg-sky-500/20 px-4 py-2 text-sky-200 hover:bg-sky-500/30 border border-sky-300/30" rel="noreferrer">
              Buy on Pump.fun <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5"/>
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header className="relative overflow-hidden">
        <div className="container mx-auto max-w-6xl px-6 pt-20 pb-24 md:pt-28 md:pb-32">
          <div className="relative">
            <Glow />
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-6xl font-semibold tracking-tight"
            >
              In perfect <span className="text-sky-300">sync</span> with innovation
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="mt-5 max-w-2xl text-white/70"
            >
              ZYNC est un token sérieux et communautaire construit sur Solana. Il symbolise la
              synergie entre <span className="text-white/90">builders</span>, <span className="text-white/90">traders</span> et <span className="text-white/90">créateurs</span>. Ensemble, nous transformons l’énergie collective en mouvement.
            </motion.p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={PUMPFUN_LINK} target="_blank" className="group inline-flex items-center gap-2 rounded-2xl bg-sky-500 px-5 py-3 font-medium text-black hover:bg-sky-400" rel="noreferrer">
                Buy $ZYNC <Coins className="h-4 w-4"/>
              </a>
              <a href={TELEGRAM_LINK} target="_blank" className="inline-flex items-center gap-2 rounded-2xl border border-white/15 px-5 py-3 text-white/80 hover:text-white hover:bg-white/5" rel="noreferrer">
                Join Telegram <Send className="h-4 w-4"/>
              </a>
              <a href={TWITTER_LINK} target="_blank" className="inline-flex items-center gap-2 rounded-2xl border border-white/15 px-5 py-3 text-white/80 hover:text-white hover:bg-white/5" rel="noreferrer">
                Follow on X <Twitter className="h-4 w-4"/>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* ABOUT */}
      <Section id="about" title="À propos" subtitle="$ZYNC unit rêveurs et faiseurs sous une même bannière. Conçu pour la vitesse de Solana, pensé pour la communauté.">
        <div className="grid md:grid-cols-3 gap-6">
          {[{
            icon: <Rocket className="h-5 w-5"/>,
            title: "Rapide & Efficient",
            text: "Construit sur Solana pour des transactions rapides et peu coûteuses.",
          },{
            icon: <ShieldCheck className="h-5 w-5"/>,
            title: "Sérieux & Transparent",
            text: "Positionnement pro : communication claire, liens officiels et suivi public.",
          },{
            icon: <Sparkles className="h-5 w-5"/>,
            title: "Énergie Collective",
            text: "La synergie de la communauté alimente la croissance de l’écosystème.",
          }].map((c, i) => (
            <div key={i} className="relative rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="mb-2 text-sky-300">{c.icon}</div>
              <h3 className="text-lg font-medium mb-1">{c.title}</h3>
              <p className="text-white/70 text-sm">{c.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* TOKENOMICS */}
      <Section id="tokenomics" title="Tokenomics claires" subtitle="Un modèle simple pour démarrer proprement. Modifie ces valeurs selon ton plan.">
        <div className="grid md:grid-cols-4 gap-6">
          {[{
            k: "Supply initial",
            v: "1,000,000,000 ZYNC",
          },{
            k: "Liquidité",
            v: "Ajoutée au lancement (via Pump.fun)",
          },{
            k: "Trésorerie communauté",
            v: "5% — marketing, partenariats, concours",
          },{
            k: "Airdrop/Contributeurs",
            v: "5% — pour early supporters",
          }].map((t, i) => (
            <div key={i} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="text-white/50 text-xs uppercase tracking-wider">{t.k}</div>
              <div className="mt-2 text-xl">{t.v}</div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-white/60 text-sm">*Ces champs sont indicatifs. Définis ta vraie répartition avant l’annonce officielle.*</p>
      </Section>

      {/* ROADMAP */}
      <Section id="roadmap" title="Roadmap" subtitle="Un plan simple en trois étapes pour lancer et structurer $ZYNC.">
        <ol className="grid md:grid-cols-3 gap-6 list-decimal list-inside">
          <li className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h3 className="font-medium mb-1">Phase 1 — Lancement</h3>
            <p className="text-white/70 text-sm">Création sur Pump.fun, pages officielles (X, Telegram), bannière & logo, première annonce.</p>
          </li>
          <li className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h3 className="font-medium mb-1">Phase 2 — Communauté</h3>
            <p className="text-white/70 text-sm">Threads X réguliers, mini-concours, partenaires KOL, page Notion / Linktree.</p>
          </li>
          <li className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h3 className="font-medium mb-1">Phase 3 — Crédibilisation</h3>
            <p className="text-white/70 text-sm">Liquidité renforcée, simple site vitrine, tracking DEX, FAQ & transparence.</p>
          </li>
        </ol>
      </Section>

      {/* FAQ */}
      <Section id="faq" title="FAQ rapide">
        <div className="grid md:grid-cols-2 gap-6">
          {[{
            q: "Qu’est-ce que ZYNC ?",
            a: "Un token communautaire sérieux sur Solana, centré sur la synergie et l’innovation.",
          },{
            q: "Où acheter $ZYNC ?",
            a: "Sur Pump.fun au lancement — utilise le bouton en haut ou dans le hero.",
          },{
            q: "Où suivre l’actu ?",
            a: "Twitter (X) pour les annonces et Telegram pour l’échange communautaire.",
          },{
            q: "Puis-je contribuer ?",
            a: "Oui — propose des idées, crée des visuels, parle du projet. La communauté avance ensemble.",
          }].map((item, i) => (
            <div key={i} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="font-medium">{item.q}</div>
              <div className="text-white/70 mt-1 text-sm">{item.a}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-10">
        <div className="container mx-auto max-w-6xl px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-white/60 text-sm">© {new Date().getFullYear()} ZYNC — Built on Solana.</div>
          <div className="flex items-center gap-4 text-white/70">
            <a href={TWITTER_LINK} target="_blank" className="inline-flex items-center gap-2 hover:text-white" rel="noreferrer"><Twitter className="h-4 w-4"/>Twitter</a>
            <a href={TELEGRAM_LINK} target="_blank" className="inline-flex items-center gap-2 hover:text-white" rel="noreferrer"><Send className="h-4 w-4"/>Telegram</a>
            <a href={PUMPFUN_LINK} target="_blank" className="inline-flex items-center gap-2 hover:text-white" rel="noreferrer"><LinkIcon className="h-4 w-4"/>Pump.fun</a>
          </div>
        </div>
      </footer>
    </div>
  );
}