"use client";
// Next.js (App Router) + TS + Tailwind + framer-motion + lucide-react
// npm i framer-motion lucide-react
// Use: app/page.tsx -> import BirthdaySurprise from "@/components/BirthdaySurprise"; export default () => <BirthdaySurprise />;

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ShieldCheck, Handshake, Brain, MessageCircleHeart, BadgeCheck, HeartHandshake,
  Sprout, UserRound, Heart, Gem, ClipboardCheck, Hourglass, Wallet, TrendingUp,
  Home, Laugh, Scale, Repeat, Target, Lock, Volume2, VolumeX, Gift, RotateCcw,
  type LucideIcon,
} from "lucide-react";

const NAME = "Palak";

const QUALITIES: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: ShieldCheck, title: "Honesty", text: "Your honesty makes you someone people can trust." },
  { icon: Handshake, title: "Respect", text: "You know how to respect others and their individuality." },
  { icon: Brain, title: "Emotional Maturity", text: "You understand emotions and handle situations thoughtfully." },
  { icon: MessageCircleHeart, title: "Good Communication", text: "You make conversations meaningful." },
  { icon: BadgeCheck, title: "Trustworthiness", text: "Your words and actions matter." },
  { icon: HeartHandshake, title: "Empathy", text: "You understand feelings beyond just words." },
  { icon: Sprout, title: "Supportive Nature", text: "You encourage people to become better versions of themselves." },
  { icon: UserRound, title: "Independence", text: "You have your own identity, dreams and ambitions." },
  { icon: Heart, title: "Kindness", text: "Your kindness makes little moments special." },
  { icon: Gem, title: "Self-Respect", text: "You know your worth and stand by it." },
  { icon: ClipboardCheck, title: "Accountability", text: "You have the courage to accept your mistakes." },
  { icon: Hourglass, title: "Patience", text: "You understand that not everything needs an immediate reaction." },
  { icon: Wallet, title: "Financial Responsibility", text: "You understand the importance of priorities and planning." },
  { icon: TrendingUp, title: "Growth Mindset", text: "You never stop learning and improving." },
  { icon: Home, title: "Family Values", text: "You appreciate the people who matter." },
  { icon: Laugh, title: "Sense of Humour", text: "You know how to make ordinary moments memorable." },
  { icon: Scale, title: "Conflict Resolution", text: "You believe in understanding rather than just arguing." },
  { icon: Repeat, title: "Consistency", text: "You understand that actions speak louder than words." },
  { icon: Target, title: "Shared Life Goals", text: "You have dreams and a vision for the future." },
  { icon: Lock, title: "Loyalty", text: "You value genuine connections and commitment." },
];

const LETTER = [
  "I know I'm a little late, but some wishes deserve to be celebrated even after the day has passed.",
  "This little surprise is a reminder that there are so many beautiful qualities worth appreciating.",
  "May this new chapter bring you happiness, confidence, opportunities and beautiful memories.",
  "Keep growing, keep smiling, and keep being yourself.",
  "You deserve all the good things life has to offer.",
];

/* deterministic pseudo-random so SSR and client match */
const rnd = (i: number, s: number) => {
  const x = Math.sin(i * 9301 + s * 49297) * 233280;
  return x - Math.floor(x);
};

/* ---------- background: floating hearts + petals ---------- */
function Floaters({ count = 14 }: { count?: number }) {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
      {Array.from({ length: count }).map((_, i) => {
        const petal = i % 3 === 0;
        const size = 10 + rnd(i, 1) * 16;
        return (
          <motion.span
            key={i}
            className="absolute"
            style={{ left: `${rnd(i, 2) * 100}%`, bottom: -40, width: size, height: size }}
            initial={{ y: 0, opacity: 0, rotate: 0 }}
            animate={{ y: -1100, opacity: [0, 0.7, 0.7, 0], rotate: petal ? 360 : 25 * (rnd(i, 3) - 0.5) }}
            transition={{ duration: 14 + rnd(i, 4) * 10, repeat: Infinity, delay: rnd(i, 5) * 12, ease: "linear" }}
          >
            {petal ? (
              <svg viewBox="0 0 20 20"><path d="M10 1C15 5 18 10 10 19 2 10 5 5 10 1Z" fill="#e8a0ad" opacity=".75" /></svg>
            ) : (
              <svg viewBox="0 0 24 24"><path d="M12 21s-8-5.3-8-11a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 5.7-8 11-8 11Z" fill="#c9506b" opacity=".6" /></svg>
            )}
          </motion.span>
        );
      })}
    </div>
  );
}

/* ---------- confetti ---------- */
function Confetti({ burst }: { burst: number }) {
  const reduce = useReducedMotion();
  if (reduce) return null;
  const colors = ["#c9506b", "#e8a0ad", "#d4af6a", "#f6d9de", "#7a1f3d"];
  return (
    <div aria-hidden key={burst} className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {Array.from({ length: 42 }).map((_, i) => (
        <motion.i
          key={i}
          className="absolute block"
          style={{
            left: `${rnd(i, 7) * 100}%`, top: -20,
            width: 6 + rnd(i, 8) * 6, height: 10 + rnd(i, 9) * 8,
            background: colors[i % colors.length], borderRadius: 2,
          }}
          initial={{ y: 0, rotate: 0, opacity: 1 }}
          animate={{ y: "110vh", rotate: 540 * (rnd(i, 10) - 0.3), x: (rnd(i, 11) - 0.5) * 160, opacity: [1, 1, 0] }}
          transition={{ duration: 3 + rnd(i, 12) * 2.5, delay: rnd(i, 13) * 0.9, ease: "easeIn" }}
        />
      ))}
    </div>
  );
}

/* ---------- cake ---------- */
function Cake({ lit, size = 220, onCandle }: { lit: boolean; size?: number; onCandle?: () => void }) {
  const candles = [78, 100, 122, 144];
  return (
    <svg viewBox="0 0 220 230" width={size} role="img" aria-label="Birthday cake with candles" className="drop-shadow-[0_18px_30px_rgba(122,31,61,.25)]">
      <ellipse cx="110" cy="214" rx="92" ry="9" fill="#7a1f3d" opacity=".12" />
      <rect x="30" y="150" width="160" height="58" rx="14" fill="#7a1f3d" />
      <rect x="30" y="150" width="160" height="14" rx="7" fill="#f6d9de" />
      <path d="M30 164c14 14 20-2 34 8s24-6 38 6 24-6 38 6 22-8 34 2 12-12 16-10v-6H30z" fill="#f6d9de" />
      <rect x="52" y="104" width="116" height="52" rx="12" fill="#c9506b" />
      <rect x="52" y="104" width="116" height="12" rx="6" fill="#fff6ee" />
      {[70, 96, 124, 150].map((x) => <circle key={x} cx={x} cy={136} r="4" fill="#d4af6a" />)}
      {candles.map((x, i) => (
        <g key={x} onClick={onCandle} style={{ cursor: onCandle ? "pointer" : "default" }}>
          <rect x={x - 3} y="72" width="6" height="32" rx="2" fill={i % 2 ? "#f6d9de" : "#d4af6a"} />
          <AnimatePresence>
            {lit && (
              <motion.g
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -6 }}
              >
                <motion.ellipse
                  cx={x} cy="62" rx="5" ry="9" fill="#ffd27a"
                  animate={{ ry: [9, 11, 8, 10, 9], rx: [5, 4.4, 5.2, 4.6, 5] }}
                  transition={{ duration: 0.9 + i * 0.13, repeat: Infinity }}
                  style={{ filter: "drop-shadow(0 0 8px #ffb347)" }}
                />
                <ellipse cx={x} cy="65" rx="2" ry="4" fill="#fff6ee" />
              </motion.g>
            )}
          </AnimatePresence>
        </g>
      ))}
    </svg>
  );
}

/* ---------- background song via official YouTube embed (OFF by default) ---------- */
const VIDEO_ID = "xVvbtrjazoM";
/* eslint-disable @typescript-eslint/no-explicit-any */
declare global {
  interface Window { YT?: any; onYouTubeIframeAPIReady?: () => void }
}

function useMusic() {
  const [on, setOn] = useState(false);
  const [error, setError] = useState(false);
  const player = useRef<any>(null);
  const ready = useRef(false);
  const wantPlay = useRef(false);

  useEffect(() => {
    let dead = false; // guards React StrictMode double-mount
    let p: any;
    const mount = document.createElement("div");
    mount.style.cssText = "position:fixed;right:0;bottom:0;width:200px;height:200px;opacity:0;pointer-events:none;z-index:-1;";
    const inner = document.createElement("div");
    mount.appendChild(inner);
    document.body.appendChild(mount);

    const init = () => {
      if (dead) return;
      p = new window.YT.Player(inner, {
        videoId: VIDEO_ID,
        playerVars: { playsinline: 1, controls: 0, rel: 0 },
        events: {
          onReady: () => {
            if (dead) return;
            player.current = p;
            ready.current = true;
            if (wantPlay.current) p.playVideo();
          },
          onStateChange: (e: { data: number }) => {
            if (e.data === 0 && !dead) p.playVideo(); // loop
          },
          onError: () => {
            if (dead) return;
            wantPlay.current = false;
            setOn(false);
            setError(true);
          },
        },
      });
    };

    if (window.YT?.Player) init();
    else {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { prev?.(); init(); };
      if (!document.getElementById("yt-iframe-api")) {
        const tag = document.createElement("script");
        tag.id = "yt-iframe-api";
        tag.src = "https://www.youtube.com/iframe_api";
        document.head.appendChild(tag);
      }
    }
    return () => {
      dead = true;
      ready.current = false;
      player.current = null;
      try { p?.destroy?.(); } catch {}
      mount.remove();
    };
  }, []);

  const toggle = useCallback(() => {
    const next = !on;
    setError(false);
    setOn(next);
    wantPlay.current = next;
    if (!ready.current || !player.current) return;
    if (next) player.current.playVideo();
    else player.current.pauseVideo();
  }, [on]);

  return { on, toggle, error };
}

/* ---------- reusable bits ---------- */
function Button({ children, onClick, ghost }: { children: React.ReactNode; onClick: () => void; ghost?: boolean }) {
  return (
    <motion.button
      whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-base font-medium tracking-wide outline-none transition focus-visible:ring-2 focus-visible:ring-[#d4af6a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fff6ee] ${
        ghost ? "border border-[#7a1f3d]/30 text-[#7a1f3d] hover:bg-[#7a1f3d]/5"
              : "bg-[#7a1f3d] text-[#fff6ee] shadow-[0_10px_30px_-8px_rgba(122,31,61,.55)] hover:bg-[#8d2547]"
      }`}
    >
      {children}
    </motion.button>
  );
}

function QualityCard({ q, i }: { q: (typeof QUALITIES)[number]; i: number }) {
  const [open, setOpen] = useState(false);
  const Icon = q.icon;
  return (
    <motion.li
      initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: (i % 4) * 0.08, ease: "easeOut" }}
      style={{ rotate: i % 2 ? 0.6 : -0.6 }}
    >
      <button
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        className="group relative h-full w-full rounded-2xl border border-white/70 bg-white/55 p-5 text-left shadow-[0_8px_30px_-12px_rgba(122,31,61,.25)] backdrop-blur-md outline-none transition duration-300 hover:-translate-y-1 hover:bg-white/80 focus-visible:ring-2 focus-visible:ring-[#d4af6a]"
      >
        <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#f6d9de] text-[#7a1f3d] transition group-hover:bg-[#7a1f3d] group-hover:text-[#fff6ee]">
          <Icon size={20} strokeWidth={1.6} />
        </span>
        <h3 className="font-display text-xl leading-tight text-[#5c1530]">{q.title}</h3>
        <motion.p
          initial={false}
          animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0, marginTop: open ? 8 : 0 }}
          className="overflow-hidden text-sm leading-relaxed text-[#7a4a58]"
        >
          {q.text}
        </motion.p>
        {!open && <span className="mt-1 block text-xs text-[#b0707f]">tap to read</span>}
        <span aria-hidden className="absolute right-4 top-4 h-1.5 w-1.5 rounded-full bg-[#d4af6a]" />
      </button>
    </motion.li>
  );
}

const fade = {
  initial: { opacity: 0, y: 24, filter: "blur(6px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  exit: { opacity: 0, y: -24, filter: "blur(6px)" },
  transition: { duration: 0.7, ease: "easeInOut" as const },
};

/* ---------- main ---------- */
export default function BirthdaySurprise() {
  const [stage, setStage] = useState(0);
  const [lit, setLit] = useState(true);
  const [burst, setBurst] = useState(0);
  const music = useMusic();
  const top = useRef<HTMLDivElement>(null);

  const go = (n: number) => {
    setStage(n);
    if (n === 3) { setLit(true); setBurst((b) => b + 1); }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const blow = () => { setLit(false); setBurst((b) => b + 1); };
  const replay = () => { setLit(true); go(0); };

  return (
    <div ref={top} className="relative min-h-screen overflow-x-hidden bg-[radial-gradient(ellipse_at_top,#fff6ee_0%,#f9e3e4_55%,#f1c9d0_100%)] font-body text-[#5c1530]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Caveat:wght@600&family=DM+Sans:wght@400;500&display=swap');
        .font-display{font-family:'Cormorant Garamond',Georgia,serif}
        .font-body{font-family:'DM Sans',system-ui,sans-serif}
        .font-hand{font-family:'Caveat',cursive}
        @media (prefers-reduced-motion: reduce){*{animation-duration:.01ms!important;transition-duration:.01ms!important}}
      `}</style>

      <Floaters />
      <div aria-hidden className="pointer-events-none fixed -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#d4af6a]/20 blur-3xl" />

      <button
        onClick={music.toggle} aria-pressed={music.on} aria-label={music.on ? "Turn music off" : "Turn music on"}
        className="fixed right-4 top-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/60 text-[#7a1f3d] backdrop-blur-md outline-none transition hover:bg-white focus-visible:ring-2 focus-visible:ring-[#d4af6a]"
      >
        {music.on ? <Volume2 size={18} /> : <VolumeX size={18} />}
      </button>

      {music.error && (
        <p role="status" className="fixed right-4 top-16 z-40 max-w-[220px] rounded-lg bg-[#7a1f3d] p-3 text-xs leading-snug text-[#fff6ee]">
          Is video ka embed allowed nahi hai. Koi dusra upload ka VIDEO_ID try karo.
        </p>
      )}

      <main className="relative z-10 mx-auto max-w-5xl px-5 py-14 sm:px-8">
        <AnimatePresence mode="wait">
          {/* Screen 1 */}
          {stage === 0 && (
            <motion.section key="s0" {...fade} className="flex min-h-[85vh] flex-col items-center justify-center text-center">
              <p className="font-display text-xl italic text-[#8d2547] sm:text-2xl">
                Some people deserve more than just a birthday wish...
              </p>
              <p className="mt-5 font-hand text-3xl text-[#b8893a]">September 21</p>
              <h1 className="font-display mt-2 text-5xl font-semibold leading-[1.05] sm:text-7xl">
                Belated Happy Birthday,<br />{NAME}! ❤️
              </h1>
              <p className="mt-5 max-w-md text-base leading-relaxed text-[#7a4a58]">
                I know I'm a little late, but a little appreciation is never out of time.
              </p>
              <motion.div className="my-8" animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
                <Cake lit size={190} />
              </motion.div>
              <Button onClick={() => go(1)}>Open Your Surprise <Gift size={18} /></Button>
            </motion.section>
          )}

          {/* Screen 2 */}
          {stage === 1 && (
            <motion.section key="s1" {...fade}>
              <h2 className="font-display mx-auto max-w-xl text-center text-4xl font-semibold leading-tight sm:text-5xl">
                20 Little Things That Make You Special, {NAME} ✨
              </h2>
              <p className="mx-auto mt-3 max-w-md text-center text-sm text-[#7a4a58]">Hover or tap each note to read it.</p>
              <ul className="mt-10 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4">
                {QUALITIES.map((q, i) => <QualityCard key={q.title} q={q} i={i} />)}
              </ul>
              <div className="mt-12 text-center"><Button onClick={() => go(2)}>Read your letter 💌</Button></div>
            </motion.section>
          )}

          {/* Screen 3 */}
          {stage === 2 && (
            <motion.section key="s2" {...fade} className="flex flex-col items-center">
              <h2 className="font-display text-4xl font-semibold sm:text-5xl">A Little Message For You</h2>
              <motion.article
                initial={{ rotateX: -35, opacity: 0 }} animate={{ rotateX: 0, opacity: 1 }} transition={{ duration: 0.9, delay: 0.2 }}
                className="relative mt-9 w-full max-w-xl rounded-md border border-[#d4af6a]/40 bg-[#fffaf3] px-7 py-10 shadow-[0_30px_60px_-25px_rgba(122,31,61,.4)] sm:px-12"
                style={{ transformPerspective: 900, backgroundImage: "repeating-linear-gradient(transparent 0 33px, rgba(201,80,107,.09) 33px 34px)" }}
              >
                <p className="font-display mb-6 text-2xl italic text-[#8d2547]">Dear {NAME},</p>
                {LETTER.map((p, i) => (
                  <motion.p
                    key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 + i * 0.5 }}
                    className="font-display mb-5 text-xl leading-[34px] text-[#5c1530]"
                  >{p}</motion.p>
                ))}
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 + LETTER.length * 0.5 }}
                  className="font-display text-2xl font-semibold">Belated Happy Birthday! ❤️</motion.p>
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 + LETTER.length * 0.5 }}
                  className="font-hand mt-6 text-right text-3xl text-[#b8893a]">With appreciation ♡</motion.p>
              </motion.article>
              <div className="mt-10"><Button onClick={() => go(3)}>One last thing…</Button></div>
            </motion.section>
          )}

          {/* Screen 4 */}
          {stage === 3 && (
            <motion.section key="s3" {...fade} className="flex min-h-[85vh] flex-col items-center justify-center text-center">
              <p className="font-hand text-3xl text-[#b8893a]">One last thing...</p>
              <div className="my-6"><Cake lit={lit} size={230} onCandle={blow} /></div>
              <p className="font-display max-w-md text-2xl italic leading-snug text-[#8d2547]">
                May every candle you blow out bring you closer to a dream you wish to achieve.
              </p>
              <motion.h2
                animate={{ textShadow: ["0 0 12px rgba(212,175,106,.3)", "0 0 28px rgba(212,175,106,.9)", "0 0 12px rgba(212,175,106,.3)"] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="font-display mt-6 text-4xl font-semibold sm:text-6xl"
              >
                Belated Happy Birthday,<br />September Girl! ❤️
              </motion.h2>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                {lit ? <Button onClick={blow}>Blow the candles 🕯️</Button> : <Button onClick={() => setLit(true)} ghost>Light them again</Button>}
                <Button onClick={replay} ghost><RotateCcw size={16} /> Replay</Button>
              </div>
              <Confetti burst={burst} />
            </motion.section>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
