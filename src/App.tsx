import { useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";

import bubbleGold from "./assets/bubble-gold";
import collierAmazonia from "./assets/collier-amazonia";
import collierLarmesEtoiles from "./assets/collier-larmes-etoiles";
import collierOnyxMajeste from "./assets/collier-onyx-majeste";
import chokerOnyxNoir from "./assets/choker-onyx-noir";
import djellabaSoussdi from "./assets/djellaba-soussdi";
import kimonoTrace from "./assets/kimono-trace-heritage";
import sautoirSahara from "./assets/sautoir-sahara";
import bubbleSilver from "./assets/bubble-silver";
import chokerSultana from "./assets/choker-sultana";
import coeurAndalous from "./assets/coeur-andalous";
import maharani from "./assets/maharani";
import orionBox from "./assets/orion-box";
import orionPerle from "./assets/orion-perle";
import sautoirOasis from "./assets/sautoir-oasis";
import sautoirOasisFlat from "./assets/sautoir-oasis-flat";
import sautoirSultana from "./assets/sautoir-sultana";
import souiriBlanc from "./assets/souiri-blanc";
import souiriRose from "./assets/souiri-rose";

const WHATSAPP_NUMBER = "212666372816";
const WHATSAPP_DISPLAY = "+212 6 66 37 28 16";
const INSTAGRAM = "https://www.instagram.com/noualis.officiel/";

function waLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function pieceMessage(name: string) {
  return `Bonjour Maison Nouali's, je suis intéressée par : ${name}. Pouvez-vous me confirmer la disponibilité et le prix, s'il vous plaît ?`;
}

const GENERIC_MESSAGE =
  "Bonjour Maison Nouali's, je souhaite des informations sur vos pièces récentes et le showroom de Rabat, s'il vous plaît.";

type Category = "Colliers" | "Sautoirs" | "Manchette & bague" | "Boucles";
type Filter = "Tout" | Category;

type Piece = {
  id: string;
  name: string;
  category: Category;
  detail: string;
  img: string;
  alt: string;
};

/* 11 pièces récentes, dans l'ordre de la maison.
   Photos réelles ÏRTHY / maison, identiques à la version espace. */
const PIECES: Piece[] = [
  { id: "souiri-blanc", name: "Collier Perles Souiri — Blanc", category: "Colliers", detail: "Perles blanches et pendentif ajouré façon dentelle d'or, porté près du cou.", img: souiriBlanc, alt: "Collier de perles blanches Souiri avec pendentif ajouré" },
  { id: "souiri-rose", name: "Collier Perles Souiri — Rose", category: "Colliers", detail: "Perles rosées et dentelle d'or, une lumière douce qui adoucit l'allure.", img: souiriRose, alt: "Collier de perles roses Souiri avec pendentif doré ajouré" },
  { id: "larmes-etoiles", name: "Collier Larmes d'étoiles", category: "Colliers", detail: "Une pluie d'éclats lumineux qui dessine le décolleté en douceur.", img: collierLarmesEtoiles, alt: "Collier Larmes d'étoiles Nouali's" },
  { id: "choker-onyx-noir", name: "Choker Onyx Noir Impérial", category: "Colliers", detail: "Onyx noir en rangs serrés, présence nette et impériale près du cou.", img: chokerOnyxNoir, alt: "Choker Onyx Noir Impérial Nouali's porté" },
  { id: "onyx-majeste", name: "Collier Onyx Majesté", category: "Colliers", detail: "Onyx profond et éclat doré, une pièce qui tient toute l'allure.", img: collierOnyxMajeste, alt: "Collier Onyx Majesté Nouali's porté" },
  { id: "amazonia", name: "Collier Amazonia", category: "Colliers", detail: "Inspiration végétale et pierres aux tons profonds, jungle précieuse.", img: collierAmazonia, alt: "Collier Amazonia Nouali's" },
  { id: "sautoir-oasis", name: "Sautoir Oasis — Jaspe & Turquoise", category: "Sautoirs", detail: "Pierres naturelles et long pompon doré, la couleur en mouvement.", img: sautoirOasis, alt: "Sautoir Oasis en jaspe et turquoise avec pompon doré porté" },
  { id: "sautoir-sahara", name: "Sautoir Sahara — Jaspe paysage", category: "Sautoirs", detail: "Jaspe paysage aux nuances de sable, tombé fluide et pompon.", img: sautoirSahara, alt: "Sautoir Sahara en jaspe paysage Nouali's" },
  { id: "sautoir-sultana", name: "Sautoir Sultana — Sodalite", category: "Sautoirs", detail: "Bleu impérial, hématite et pompon de soie nuit, sur tailleur crème.", img: sautoirSultana, alt: "Sautoir Sultana sodalite bleu avec pompon de soie porté" },
  { id: "bubble-argent", name: "Manchette & bague Bubble — Argent", category: "Manchette & bague", detail: "Sphères argentées sculpturales, manchette et bague portées en duo.", img: bubbleSilver, alt: "Manchette et bague Bubble argentées portées en duo" },
  { id: "orion-perle-grise", name: "Boucles Orion — Perle grise", category: "Boucles", detail: "Ovale pavé et perle grise en goutte, éclat délicat à l'oreille.", img: orionPerle, alt: "Boucle d'oreille Orion, ovale pavé et perle grise, portée" },
];

const FILTERS: { label: Filter; count: number }[] = [
  { label: "Tout", count: 11 },
  { label: "Colliers", count: 6 },
  { label: "Sautoirs", count: 3 },
  { label: "Manchette & bague", count: 1 },
  { label: "Boucles", count: 1 },
];

const UNIVERS: {
  name: string;
  sub: string;
  img: string;
  alt: string;
  filter?: Category;
}[] = [
  { name: "Colliers", sub: "6 pièces récentes", img: souiriBlanc, alt: "Collier Perles Souiri blanc", filter: "Colliers" },
  { name: "Sautoirs", sub: "3 pièces récentes", img: sautoirOasis, alt: "Sautoir Oasis jaspe et turquoise", filter: "Sautoirs" },
  { name: "Manchette & bague", sub: "1 pièce récente", img: bubbleSilver, alt: "Manchette et bague Bubble argent", filter: "Manchette & bague" },
  { name: "Boucles", sub: "1 pièce récente", img: orionPerle, alt: "Boucles Orion perle grise", filter: "Boucles" },
  { name: "Kimono", sub: "STYLISME", img: kimonoTrace, alt: "Kimono Trace Héritage Nouali's" },
  { name: "Djellaba", sub: "STYLISME", img: djellabaSoussdi, alt: "Djellaba Soussdi noire Nouali's" },
];

const OCCASIONS = ["Pour moi", "Un cadeau", "Une cérémonie", "Essayage au showroom"] as const;
const MOMENTS = ["Matin", "Après-midi", "Fin de journée"] as const;

const INSTAGRAM_EMBEDS = [
  { label: "01 · En reel", src: "https://www.instagram.com/reel/Dd7XLUUI6C1/embed", title: "Reel Instagram Nouali's" },
  { label: "02 · Publication", src: "https://www.instagram.com/p/DfFpqPckUbO/embed", title: "Publication Instagram Nouali's" },
  { label: "03 · Publication", src: "https://www.instagram.com/p/DffwjVkkcOT/embed", title: "Publication Instagram Nouali's" },
  { label: "04 · Publication", src: "https://www.instagram.com/p/DdxATI2EfgW/embed", title: "Publication Instagram Nouali's" },
];

const pad = (n: number) => String(n).padStart(2, "0");

/* The gold sun-medallion from the maison logo, redrawn as geometry. */
function Medallion({ className = "", stroke = "var(--accent)" }: { className?: string; stroke?: string }) {
  const arcs = Array.from({ length: 8 }, (_, i) => (i * Math.PI) / 4);
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" fill="none" stroke={stroke} strokeWidth="1.1">
      <circle cx="50" cy="50" r="47" />
      <circle cx="50" cy="50" r="34" opacity="0.55" />
      {arcs.map((a, i) => (
        <path key={i} d={`M ${50 + 47 * Math.cos(a)} ${50 + 47 * Math.sin(a)} Q 50 50 ${50 + 47 * Math.cos(a + Math.PI / 2)} ${50 + 47 * Math.sin(a + Math.PI / 2)}`} opacity="0.8" />
      ))}
      <circle cx="50" cy="50" r="7" fill={stroke} stroke="none" />
    </svg>
  );
}

function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.4A8.5 8.5 0 1 1 21 11.5Z" />
      <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5 2.5 1c-.3 1.4-1.4 2-2.8 1.9C10.6 15.9 8.1 13.4 7.6 8.8 7.5 7.4 8.1 6.3 9.5 6L10.5 8.5 9 9.5Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

function PlayIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M8 5.5v13l11-6.5-11-6.5Z" />
    </svg>
  );
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal:not(.in)");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.1 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
}

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* Circular piece thumbnails, shared by Showroom and Demande. */
function PieceThumbs({
  selectedId,
  onSelect,
  label,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
  label: string;
}) {
  return (
    <div className="flex flex-wrap gap-2.5" role="group" aria-label={label}>
      {PIECES.map((p, i) => {
        const active = p.id === selectedId;
        return (
          <button
            key={p.id}
            type="button"
            aria-pressed={active}
            aria-label={`${pad(i + 1)} · ${p.name}`}
            title={p.name}
            onClick={() => onSelect(p.id)}
            className={`relative h-14 w-14 shrink-0 rounded-full p-[2.5px] transition sm:h-16 sm:w-16 ${
              active
                ? "bg-[conic-gradient(from_210deg,#b08a3c,#e7cf9a,#8a6425,#e7cf9a,#b08a3c)] shadow-[0_8px_22px_rgba(176,138,60,0.4)]"
                : "bg-[var(--border)] hover:bg-[var(--accent)]/60"
            }`}
          >
            <img src={p.img} alt="" loading="lazy" className="h-full w-full rounded-full border-2 border-[var(--bg)] object-cover" />
            <span
              className={`absolute -bottom-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[9px] font-semibold tracking-wide ${
                active ? "bg-[var(--noir)] text-[var(--bg)]" : "bg-[var(--surface)] text-[var(--dim)] ring-1 ring-[var(--border)]"
              }`}
              aria-hidden="true"
            >
              {pad(i + 1)}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* ── Story player : plein écran, 11 slides, 4,5 s par pièce ── */
function StoryPlayer({
  index,
  onIndex,
  onClose,
  onCompose,
}: {
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
  onCompose: (piece: Piece) => void;
}) {
  const piece = PIECES[index]!;
  const [paused, setPaused] = useState(false);
  const [showPause, setShowPause] = useState(false);
  const pauseTimer = useRef<number | undefined>(undefined);
  const [reduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const press = useRef<{ x: number; y: number; t: number } | null>(null);

  const next = () => (index >= PIECES.length - 1 ? onClose() : onIndex(index + 1));
  const prev = () => onIndex(Math.max(0, index - 1));

  useEffect(() => {
    setPaused(false);
    setShowPause(false);
    press.current = null;
    window.clearTimeout(pauseTimer.current);
  }, [index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const stop = (e: ReactPointerEvent) => e.stopPropagation();

  return (
    <div
      className="fixed inset-0 z-[70] flex items-stretch justify-center bg-black/92 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Story Nouali's — pièce ${pad(index + 1)} sur ${PIECES.length} : ${piece.name}`}
      onClick={onClose}
    >
      <div
        className="fade-swap relative h-full w-full max-w-[430px] touch-none select-none overflow-hidden bg-[var(--noir)] text-white shadow-[0_30px_90px_rgba(0,0,0,0.6)] sm:h-[min(92dvh,760px)] sm:rounded-[30px]"
        onClick={(e) => e.stopPropagation()}
        onContextMenu={(e) => e.preventDefault()}
        onPointerDown={(e) => {
          press.current = { x: e.clientX, y: e.clientY, t: Date.now() };
          setPaused(true);
          window.clearTimeout(pauseTimer.current);
          pauseTimer.current = window.setTimeout(() => setShowPause(true), 300);
        }}
        onPointerUp={(e) => {
          const start = press.current;
          press.current = null;
          setPaused(false);
          setShowPause(false);
          window.clearTimeout(pauseTimer.current);
          if (!start) return;
          const dx = e.clientX - start.x;
          const held = Date.now() - start.t;
          if (Math.abs(dx) > 42) {
            if (dx < 0) next();
            else prev();
          } else if (held < 280) {
            const rect = e.currentTarget.getBoundingClientRect();
            if (e.clientX - rect.left < rect.width * 0.32) prev();
            else next();
          }
          /* Long press : pause pendant le maintien, reprise du temps restant. */
        }}
        onPointerCancel={() => { press.current = null; setPaused(false); setShowPause(false); window.clearTimeout(pauseTimer.current); }}
        onPointerLeave={() => { if (press.current) { press.current = null; setPaused(false); setShowPause(false); window.clearTimeout(pauseTimer.current); } }}
      >
        <img
          key={piece.id}
          src={piece.img}
          alt={piece.alt}
          draggable={false}
          className="story-kenburns absolute inset-0 h-full w-full object-cover"
          style={{ animationPlayState: paused ? "paused" : "running" }}
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/65 to-transparent" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-black/85 via-black/45 to-transparent" aria-hidden="true" />

        {/* Segments */}
        <div className="absolute inset-x-3 top-3 flex gap-1.5 pt-[env(safe-area-inset-top)]" aria-hidden="true">
          {PIECES.map((p, i) => (
            <span key={p.id} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/30">
              {i < index && <span className="block h-full w-full bg-white" />}
              {i === index &&
                (reduced ? (
                  <span className="block h-full w-full bg-[#e7cf9a]" />
                ) : (
                  <span
                    key={index}
                    className="story-progress block h-full bg-white"
                    style={{ animationPlayState: paused ? "paused" : "running" }}
                    onAnimationEnd={next}
                  />
                ))}
            </span>
          ))}
        </div>

        {/* En-tête story */}
        <div className="absolute inset-x-0 top-0 flex items-center gap-3 px-4 pb-2 pt-[calc(env(safe-area-inset-top)+1.4rem)]">
          <span className="rounded-full bg-[conic-gradient(from_210deg,#b08a3c,#e7cf9a,#8a6425,#e7cf9a,#b08a3c)] p-[2px]">
            <img src={souiriBlanc} alt="" className="h-9 w-9 rounded-full border border-black/40 object-cover" />
          </span>
          <span className="leading-tight">
            <span className="font-serif-d block text-lg font-semibold tracking-[0.14em]">NOUALI'S</span>
            <span className="block text-[10px] tracking-[0.28em] text-white/70">PIÈCES RÉCENTES · RABAT</span>
          </span>
          <span className="ml-auto text-sm font-light tracking-[0.2em] text-white/85" aria-hidden="true">
            {pad(index + 1)}/{pad(PIECES.length)}
          </span>
          <button
            type="button"
            aria-label="Fermer la story"
            onPointerDown={stop}
            onPointerUp={stop}
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-black/35 text-xl leading-none backdrop-blur transition hover:bg-black/60"
          >
            ×
          </button>
        </div>

        {/* Flèches */}
        <button
          type="button"
          aria-label="Pièce précédente"
          disabled={index === 0}
          onPointerDown={stop}
          onPointerUp={stop}
          onClick={prev}
          className="absolute left-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-lg backdrop-blur transition hover:bg-black/55 disabled:opacity-30"
        >
          ‹
        </button>
        <button
          type="button"
          aria-label={index === PIECES.length - 1 ? "Terminer la story" : "Pièce suivante"}
          onPointerDown={stop}
          onPointerUp={stop}
          onClick={next}
          className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-lg backdrop-blur transition hover:bg-black/55"
        >
          ›
        </button>

        {showPause && (
          <span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/45 px-4 py-2 text-[11px] tracking-[0.3em] backdrop-blur" aria-hidden="true">
            PAUSE
          </span>
        )}

        {/* Bas de story */}
        <div className="absolute inset-x-0 bottom-0 px-5 pb-[calc(env(safe-area-inset-bottom)+1.25rem)] pt-10">
          <p className="text-[11px] tracking-[0.34em] text-[#e7cf9a]">{piece.category.toUpperCase()}</p>
          <h3 className="font-serif-d mt-1.5 text-[30px] font-semibold leading-[1.08]">{piece.name}</h3>
          <p className="mt-1.5 max-w-[330px] text-sm font-light leading-relaxed text-white/85">{piece.detail}</p>
          <div
            className="mt-4 flex flex-wrap gap-2.5"
            onPointerDown={stop}
            onPointerUp={stop}
          >
            <a
              href={waLink(pieceMessage(piece.name))}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#1faa55] px-5 py-3 text-[13px] font-semibold tracking-[0.1em] text-white transition hover:bg-white hover:text-[var(--noir)]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WHATSAPP · DEMANDER
            </a>
            <button
              type="button"
              onClick={() => onCompose(piece)}
              className="rounded-full border border-white/55 px-5 py-3 text-[13px] font-medium tracking-[0.1em] text-white backdrop-blur transition hover:border-[#e7cf9a] hover:text-[#e7cf9a]"
            >
              COMPOSER
            </button>
          </div>
          <p className="mt-3 text-[11px] font-light tracking-[0.14em] text-white/55">
            Touchez pour avancer · maintenez pour mettre en pause
          </p>
        </div>
      </div>
    </div>
  );
}

/* ── Fiche pièce (modale) ── */
function PieceModal({
  index,
  onIndex,
  onClose,
  onStory,
  onCompose,
}: {
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
  onStory: (i: number) => void;
  onCompose: (piece: Piece) => void;
}) {
  const piece = PIECES[index]!;
  const prev = () => onIndex((index - 1 + PIECES.length) % PIECES.length);
  const next = () => onIndex((index + 1) % PIECES.length);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label={`Fiche pièce : ${piece.name}`}
      onClick={onClose}
    >
      <div
        className="fade-swap relative max-h-[94dvh] w-full max-w-4xl overflow-y-auto rounded-t-[30px] bg-[var(--bg)] shadow-[0_30px_90px_rgba(0,0,0,0.45)] sm:rounded-[30px]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Fermer la fiche"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--noir)]/85 text-xl leading-none text-[var(--bg)] backdrop-blur transition hover:bg-[var(--accent)]"
        >
          ×
        </button>
        <div className="grid md:grid-cols-2">
          <div className="relative">
            <img
              key={piece.id}
              src={piece.img}
              alt={piece.alt}
              className="fade-swap aspect-[4/3] w-full object-cover md:aspect-auto md:h-full md:min-h-[560px]"
            />
            <span className="absolute left-4 top-4 rounded-full bg-[var(--noir)]/85 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.24em] text-[var(--bg)] backdrop-blur">
              {pad(index + 1)}/{pad(PIECES.length)}
            </span>
            <div className="absolute bottom-4 left-4 flex gap-2">
              <button type="button" aria-label="Pièce précédente" onClick={prev}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--bg)]/90 text-lg text-[var(--noir)] backdrop-blur transition hover:bg-[var(--bg)]">
                ‹
              </button>
              <button type="button" aria-label="Pièce suivante" onClick={next}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--bg)]/90 text-lg text-[var(--noir)] backdrop-blur transition hover:bg-[var(--bg)]">
                ›
              </button>
            </div>
          </div>
          <div className="flex flex-col justify-center px-6 py-8 sm:px-9">
            <p className="text-[11px] tracking-[0.38em] text-[var(--accent)]">
              {piece.category.toUpperCase()} · {pad(index + 1)}/{pad(PIECES.length)}
            </p>
            <h3 className="font-serif-d mt-3 text-[clamp(30px,6vw,42px)] font-semibold leading-[1.08]">{piece.name}</h3>
            <p className="mt-3 font-light leading-relaxed text-[var(--dim)]">{piece.detail}</p>
            <p className="mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs tracking-[0.14em] text-[var(--dim)]">
              <Medallion className="h-4 w-4" />
              SHOWROOM À RABAT · SUR RENDEZ-VOUS
            </p>
            <div className="mt-7 grid gap-2.5">
              <a
                href={waLink(pieceMessage(piece.name))}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1faa55] px-6 py-3.5 text-sm font-semibold tracking-[0.1em] text-white transition hover:bg-[var(--noir)]"
              >
                <WhatsAppIcon />
                DEMANDER SUR WHATSAPP
              </a>
              <div className="grid grid-cols-2 gap-2.5">
                <button type="button" onClick={() => onStory(index)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--noir)] px-4 py-3.5 text-[13px] font-medium tracking-[0.1em] text-[var(--bg)] transition hover:bg-[var(--accent)]">
                  <PlayIcon className="h-3.5 w-3.5" />
                  VOIR EN STORY
                </button>
                <button type="button" onClick={() => onCompose(piece)}
                  className="rounded-full border border-[var(--text)]/25 px-4 py-3.5 text-[13px] font-medium tracking-[0.1em] transition hover:border-[var(--accent)] hover:text-[var(--accent)]">
                  COMPOSER MA DEMANDE
                </button>
              </div>
              <p className="text-center text-xs font-light text-[var(--dim)]">
                WhatsApp de la maison : {WHATSAPP_DISPLAY}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function App() {
  useReveal();

  const [filter, setFilter] = useState<Filter>("Tout");
  const [souiri, setSouiri] = useState<"blanc" | "rose">("blanc");
  const [demandeId, setDemandeId] = useState(PIECES[0]!.id);
  const [showroomId, setShowroomId] = useState(PIECES[0]!.id);
  const [occasion, setOccasion] = useState<(typeof OCCASIONS)[number]>("Pour moi");
  const [moment, setMoment] = useState<(typeof MOMENTS)[number]>("Après-midi");
  const [dayIndex, setDayIndex] = useState(0);
  const [prenom, setPrenom] = useState("");
  const [ville, setVille] = useState("");
  const [copied, setCopied] = useState(false);
  const [showPill, setShowPill] = useState(false);
  const [modalIndex, setModalIndex] = useState<number | null>(null);
  const [storyIndex, setStoryIndex] = useState<number | null>(null);
  const heroImgRef = useRef<HTMLDivElement>(null);

  /* Hero parallax + floating pill, rAF-throttled, transform only. */
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (heroImgRef.current && y < window.innerHeight) {
          heroImgRef.current.style.transform = `translateY(${y * 0.14}px) scale(1.12)`;
        }
        setShowPill(y > window.innerHeight * 0.85);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  /* Verrouillage du défilement quand story ou fiche est ouverte. */
  const overlayOpen = storyIndex !== null || modalIndex !== null;
  useEffect(() => {
    if (!overlayOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [overlayOpen]);

  const visible = useMemo(
    () => (filter === "Tout" ? PIECES : PIECES.filter((p) => p.category === filter)),
    [filter],
  );
  const demandePiece = PIECES.find((p) => p.id === demandeId) ?? PIECES[0]!;
  const showroomPiece = PIECES.find((p) => p.id === showroomId) ?? PIECES[0]!;

  const days = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const weekday = new Intl.DateTimeFormat("fr-FR", { weekday: "short" });
    const month = new Intl.DateTimeFormat("fr-FR", { month: "short" });
    const long = new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long" });
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      return {
        weekday: weekday.format(d).replace(".", ""),
        day: d.getDate(),
        month: month.format(d).replace(".", ""),
        long: long.format(d),
        isToday: i === 0,
      };
    });
  }, []);
  const chosenDay = days[dayIndex] ?? days[0]!;

  const demandeMessage = useMemo(() => {
    const lines = [
      "Bonjour Maison Nouali's,",
      `Je suis intéressée par : ${demandePiece.name}.`,
      `Occasion : ${occasion.toLowerCase()}.`,
      "Pouvez-vous me confirmer la disponibilité et le prix, s'il vous plaît ?",
    ];
    if (ville.trim()) lines.push(`Je suis à ${ville.trim()}.`);
    if (prenom.trim()) lines.push(`Merci, ${prenom.trim()}`);
    return lines.join("\n");
  }, [demandePiece, occasion, prenom, ville]);

  const showroomMessage =
    `Bonjour Maison Nouali's, je souhaite prendre rendez-vous au showroom de Rabat pour essayer : ${showroomPiece.name}, ` +
    `le ${chosenDay.long}, ${moment.toLowerCase()}. Pouvez-vous me confirmer la disponibilité, s'il vous plaît ?`;

  const compose = (piece: Piece) => {
    setDemandeId(piece.id);
    setStoryIndex(null);
    setModalIndex(null);
    window.setTimeout(() => scrollToId("demande"), 60);
  };

  const pickUnivers = (tile: (typeof UNIVERS)[number]) => {
    if (!tile.filter) {
      scrollToId("stylisme");
      return;
    }
    setFilter((current) => (current === tile.filter ? "Tout" : tile.filter!));
    window.setTimeout(() => scrollToId("pieces"), 60);
  };

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(demandeMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch { setCopied(false); }
  };

  const navItems: { label: string; action: () => void }[] = [
    { label: "STORY", action: () => setStoryIndex(0) },
    { label: "UNIVERS", action: () => scrollToId("univers") },
    { label: "PIÈCES", action: () => scrollToId("pieces") },
    { label: "MAISON", action: () => scrollToId("maison") },
    { label: "SHOWROOM", action: () => scrollToId("showroom") },
  ];

  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--bg)] text-[var(--text)]">
      {/* ── Barre maison ─────────────────────────────── */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-[var(--border)]/70 bg-[var(--bg)]/90 pt-[env(safe-area-inset-top)] backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-3 gap-y-1 px-4 py-2.5 sm:px-6 lg:flex-nowrap">
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Nouali's — retour en haut" className="flex min-w-0 items-center gap-2.5">
            <Medallion className="spin-slower h-9 w-9 shrink-0" />
            <span className="text-left leading-none">
              <span className="font-serif-d block text-[19px] font-semibold tracking-[0.22em]">NOUALI'S</span>
              <span className="block text-[9px] tracking-[0.34em] text-[var(--dim)]">MAISON DE STYLE · RABAT</span>
            </span>
          </button>
          <nav aria-label="Sections" className="no-scrollbar order-3 flex w-full items-center gap-6 overflow-x-auto whitespace-nowrap py-1.5 text-[12px] tracking-[0.18em] lg:order-none lg:w-auto lg:justify-center lg:py-0 lg:text-[13px]">
            {navItems.slice(0, 3).map((item) => (
              <button key={item.label} type="button" className="shrink-0 transition hover:text-[var(--accent)]" onClick={item.action}>{item.label}</button>
            ))}
            <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="shrink-0 transition hover:text-[var(--accent)]">INSTAGRAM</a>
            {navItems.slice(3).map((item) => (
              <button key={item.label} type="button" className="shrink-0 transition hover:text-[var(--accent)]" onClick={item.action}>{item.label}</button>
            ))}
          </nav>
          <a
            href={waLink(GENERIC_MESSAGE)}
            target="_blank"
            rel="noreferrer"
            aria-label={`WhatsApp Nouali's : ${WHATSAPP_DISPLAY}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#1faa55] px-4 py-2.5 text-[13px] font-medium tracking-[0.12em] text-white transition hover:bg-[var(--noir)] sm:px-5"
          >
            <WhatsAppIcon />
            WHATSAPP
          </a>
        </div>
      </header>

      {/* ── Hero ─────────────────────────────────────── */}
      <section className="relative px-4 pt-48 sm:px-6 md:pt-44 lg:pt-36">
        <Medallion className="spin-slow pointer-events-none absolute left-1/2 top-32 h-[min(88vw,560px)] w-[min(88vw,560px)] -translate-x-1/2 opacity-25 lg:top-28" />
        <div className="relative mx-auto max-w-6xl text-center">
          <p className="overflow-hidden text-[11px] tracking-[0.42em] text-[var(--accent)]">
            <span className="hero-line">JOAILLERIE · STYLISME · RABAT</span>
          </p>
          <h1 className="font-serif-d relative z-10 mt-3 overflow-hidden text-[clamp(58px,15vw,168px)] font-medium leading-[0.95] tracking-[0.06em]">
            <span className="hero-line hero-line-2">NOUALI'S</span>
          </h1>

          <div className="arch-in relative z-0 mx-auto -mt-[clamp(18px,5vw,54px)] w-[min(78vw,400px)]">
            <div className="overflow-hidden rounded-t-[999px] rounded-b-[28px] border border-[var(--accent)]/50 p-2">
              <div className="overflow-hidden rounded-t-[999px] rounded-b-[22px]">
                <div ref={heroImgRef} className="will-change-transform" style={{ transform: "scale(1.12)" }}>
                  <img src={souiriBlanc} alt="Collier Perles Souiri blanc, pièce signature Nouali's" className="aspect-[3/4] w-full object-cover" />
                </div>
              </div>
            </div>
            <p className="mt-3 text-[11px] tracking-[0.3em] text-[var(--dim)]">COLLIER PERLES SOUIRI — BLANC</p>
          </div>

          <h2 className="font-serif-d mx-auto mt-8 max-w-2xl text-[clamp(30px,6.4vw,54px)] font-medium italic leading-[1.12]">
            <span className="block overflow-hidden"><span className="hero-line hero-line-3">« Le détail qui habille</span></span>
            <span className="block overflow-hidden"><span className="hero-line hero-line-3">toute une allure. »</span></span>
          </h2>
          <p className="reveal mx-auto mt-5 max-w-xl text-[15px] font-light leading-relaxed text-[var(--dim)] sm:text-base">
            Onze pièces récentes pensées à Rabat — perles, onyx, pierres naturelles, dentelle d'or —
            à porter, à garder, à transmettre. Chaque demande reçoit une réponse de la maison.
          </p>
          <div className="reveal reveal-d1 mt-8 flex flex-wrap items-center justify-center gap-3">
            <button type="button" onClick={() => setStoryIndex(0)} className="inline-flex items-center gap-2.5 rounded-full bg-[var(--noir)] px-7 py-3.5 text-sm font-medium tracking-[0.12em] text-[var(--bg)] transition hover:bg-[var(--accent)]">
              <PlayIcon className="h-3.5 w-3.5" />
              LES PIÈCES EN STORY
            </button>
            <a href={waLink(pieceMessage(PIECES[0]!.name))} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-[var(--text)]/30 px-7 py-3.5 text-sm font-medium tracking-[0.12em] transition hover:border-[#1faa55] hover:text-[#128c46]">
              <WhatsAppIcon />
              WHATSAPP
            </a>
          </div>
          <button type="button" onClick={() => scrollToId("showroom")}
            className="reveal reveal-d2 mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/50 bg-[var(--surface)] px-5 py-2.5 text-xs tracking-[0.18em] text-[var(--dim)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]">
            <Medallion className="h-4 w-4" />
            SHOWROOM À RABAT · SUR RENDEZ-VOUS
          </button>

          {/* Anneaux story */}
          <div className="reveal reveal-d2 mt-10">
            <div className="flex flex-wrap items-start justify-center gap-x-3 gap-y-4 sm:gap-x-4" role="group" aria-label="Ouvrir la story à une pièce">
              {PIECES.map((p, i) => (
                <button key={p.id} type="button" onClick={() => setStoryIndex(i)}
                  aria-label={`Story ${pad(i + 1)} : ${p.name}`} title={p.name}
                  className="group flex w-14 flex-col items-center gap-1.5 sm:w-16">
                  <span className="block rounded-full bg-[conic-gradient(from_210deg,#b08a3c,#e7cf9a,#8a6425,#e7cf9a,#b08a3c)] p-[2.5px] transition duration-500 group-hover:scale-105">
                    <img src={p.img} alt="" loading="lazy" className="h-12 w-12 rounded-full border-2 border-[var(--bg)] object-cover sm:h-14 sm:w-14" />
                  </span>
                  <span className="text-[10px] font-medium tracking-[0.2em] text-[var(--dim)] transition group-hover:text-[var(--accent)]">{pad(i + 1)}</span>
                </button>
              ))}
            </div>
            <p className="mt-3 text-xs font-light tracking-[0.16em] text-[var(--dim)]">
              11 PIÈCES RÉCENTES · TOUCHEZ UN ANNEAU POUR OUVRIR LA STORY
            </p>
          </div>
        </div>
      </section>

      {/* ── Bandeau ──────────────────────────────────── */}
      <div className="mt-16 overflow-hidden bg-[var(--noir)] py-3.5 text-[var(--bg)]" aria-hidden="true">
        <div className="marquee-track flex w-max whitespace-nowrap">
          {[0, 1].map((n) => (
            <span key={n} className="font-serif-d text-lg italic tracking-[0.14em]">
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i} className="mx-6">Perles de culture <span className="not-italic text-[var(--accent)]">✦</span> Sautoirs de soie <span className="not-italic text-[var(--accent)]">✦</span> Dentelle d'or <span className="not-italic text-[var(--accent)]">✦</span> Fait main au Maroc <span className="not-italic text-[var(--accent)]">✦</span></span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ── Univers ──────────────────────────────────── */}
      <section id="univers" className="mx-auto max-w-6xl scroll-mt-32 px-4 py-16 sm:px-6 md:py-24 lg:scroll-mt-24">
        <div className="reveal text-center">
          <p className="text-[11px] tracking-[0.42em] text-[var(--accent)]">UNIVERS</p>
          <h2 className="font-serif-d mt-3 text-[clamp(34px,7vw,58px)] font-medium leading-tight">Six univers, l'essentiel</h2>
          <p className="mx-auto mt-3 max-w-lg font-light text-[var(--dim)]">
            Quatre univers de pièces récentes, deux univers de stylisme.
            Touchez un univers pour filtrer la collection.
          </p>
        </div>
        <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-5 lg:grid-cols-6">
          {UNIVERS.map((tile, i) => {
            const active = tile.filter !== undefined && filter === tile.filter;
            return (
              <button
                key={tile.name}
                type="button"
                aria-pressed={tile.filter ? active : undefined}
                aria-label={tile.filter ? `Filtrer : ${tile.name}, ${tile.sub}` : `${tile.name} — voir le stylisme`}
                onClick={() => pickUnivers(tile)}
                className={`piece-card reveal group text-center ${i % 3 === 1 ? "reveal-d1" : i % 3 === 2 ? "reveal-d2" : ""}`}
              >
                <span className={`relative block overflow-hidden rounded-t-[999px] rounded-b-[20px] border transition ${active ? "border-[var(--accent)] ring-2 ring-[var(--accent)]/50" : "border-[var(--border)] group-hover:border-[var(--accent)]/70"}`}>
                  <img src={tile.img} alt={tile.alt} loading="lazy" className="piece-img aspect-[3/4] w-full object-cover" />
                  {active && (
                    <span className="absolute inset-x-0 bottom-2 mx-auto w-fit rounded-full bg-[var(--noir)] px-2.5 py-1 text-[9px] font-medium tracking-[0.2em] text-[var(--bg)]">
                      SÉLECTIONNÉ
                    </span>
                  )}
                </span>
                <span className="font-serif-d mt-3 block text-[17px] font-semibold leading-tight sm:text-xl">{tile.name}</span>
                <span className="mt-0.5 block text-[10px] tracking-[0.22em] text-[var(--accent)]">{tile.sub.toUpperCase()}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ── Pièces ───────────────────────────────────── */}
      <section id="pieces" className="mx-auto max-w-6xl scroll-mt-32 px-4 pb-16 sm:px-6 md:pb-24 lg:scroll-mt-24">
        <div className="reveal text-center">
          <p className="text-[11px] tracking-[0.42em] text-[var(--accent)]">LA COLLECTION</p>
          <h2 className="font-serif-d mt-3 text-[clamp(34px,7vw,58px)] font-medium leading-tight">Pièces récentes</h2>
          <p className="mx-auto mt-3 max-w-lg font-light text-[var(--dim)]">
            Photographiées telles qu'elles se portent. Le prix se demande à la maison —
            chaque pièce mérite sa conversation.
          </p>
        </div>

        <div className="reveal mt-9 flex flex-wrap justify-center gap-2" role="group" aria-label="Filtrer les pièces">
          {FILTERS.map((f) => (
            <button key={f.label} type="button" aria-pressed={filter === f.label} onClick={() => setFilter(f.label)}
              className={`rounded-full px-4 py-2.5 text-[12px] tracking-[0.12em] transition sm:px-5 sm:text-[13px] ${filter === f.label ? "bg-[var(--noir)] text-[var(--bg)]" : "border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]"}`}>
              {f.label.toUpperCase()} <span className={filter === f.label ? "text-[#e7cf9a]" : "text-[var(--accent)]"}>{f.count}</span>
            </button>
          ))}
        </div>
        <p className="mt-4 text-center text-sm font-light tracking-[0.14em] text-[var(--dim)]" role="status">
          {visible.length} {visible.length > 1 ? "pièces récentes" : "pièce récente"} · {filter}
        </p>

        <div key={filter} className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => {
            const index = PIECES.indexOf(p);
            return (
              <article key={p.id} className="piece-card reveal group" style={{ transitionDelay: `${(index % 3) * 0.08}s` }}>
                <div className="relative">
                  <button type="button" onClick={() => setModalIndex(index)} aria-label={`Voir la pièce : ${p.name}`} className="block w-full">
                    <span className="block overflow-hidden rounded-t-[999px] rounded-b-[24px] border border-[var(--border)]">
                      <img src={p.img} alt={p.alt} loading="lazy" className="piece-img aspect-[3/4] w-full object-cover" />
                    </span>
                  </button>
                  <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-[var(--noir)]/85 px-3 py-1 text-[11px] font-medium tracking-[0.22em] text-[var(--bg)] backdrop-blur" aria-hidden="true">
                    {pad(index + 1)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setStoryIndex(index)}
                    aria-label={`Voir ${p.name} en story`}
                    className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--bg)]/90 text-[var(--noir)] shadow-[0_8px_22px_rgba(23,19,16,0.25)] backdrop-blur transition hover:bg-[var(--accent)] hover:text-white"
                  >
                    <PlayIcon className="ml-0.5 h-4 w-4" />
                  </button>
                </div>
                <p className="mt-4 text-[10px] tracking-[0.28em] text-[var(--accent)]">{p.category.toUpperCase()}</p>
                <h3 className="font-serif-d mt-1 text-[24px] font-semibold leading-tight">{p.name}</h3>
                <p className="mt-1.5 text-sm font-light leading-relaxed text-[var(--dim)]">{p.detail}</p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <button type="button" onClick={() => setModalIndex(index)}
                    className="rounded-full bg-[var(--noir)] px-5 py-2.5 text-[12px] font-medium tracking-[0.14em] text-[var(--bg)] transition hover:bg-[var(--accent)]">
                    VOIR LA PIÈCE
                  </button>
                  <a href={waLink(pieceMessage(p.name))} target="_blank" rel="noreferrer"
                    aria-label={`Demander ${p.name} sur WhatsApp`}
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--text)]/25 px-5 py-2.5 text-[12px] font-medium tracking-[0.14em] transition hover:border-[#1faa55] hover:text-[#128c46]">
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                    WHATSAPP
                  </a>
                </div>
              </article>
            );
          })}

          {/* Tuile de fin */}
          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noreferrer"
            className="reveal group flex min-h-[320px] flex-col items-center justify-center rounded-t-[999px] rounded-b-[24px] border border-dashed border-[var(--accent)]/60 bg-[var(--surface)]/60 px-6 py-12 text-center transition hover:border-[var(--accent)] hover:bg-[var(--surface)]"
          >
            <Medallion className="spin-slow h-14 w-14" />
            <span className="font-serif-d mt-5 text-[28px] font-medium italic leading-tight">La suite vit en story.</span>
            <span className="mt-2 max-w-[240px] text-sm font-light leading-relaxed text-[var(--dim)]">
              Nouvelles pièces, essayages et coulisses, chaque semaine sur Instagram.
            </span>
            <span className="mt-5 inline-flex items-center gap-2 text-[12px] font-medium tracking-[0.16em] text-[var(--accent)] transition group-hover:text-[var(--noir)]">
              <InstagramIcon className="h-4 w-4" />
              @NOUALIS.OFFICIEL
            </span>
          </a>
        </div>
      </section>

      {/* ── Spotlight Souiri ─────────────────────────── */}
      <section className="border-y border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
          <div className="reveal relative mx-auto w-[min(80vw,380px)]">
            <Medallion className="spin-slow absolute -left-10 -top-10 h-32 w-32 opacity-30" />
            <div className="overflow-hidden rounded-t-[999px] rounded-b-[28px] border border-[var(--accent)]/50 p-2">
              <img key={souiri} src={souiri === "blanc" ? souiriBlanc : souiriRose}
                alt={souiri === "blanc" ? "Collier Perles Souiri blanc porté sur soie noire" : "Collier Perles Souiri rose porté sur soie noire"}
                className="fade-swap aspect-[3/4] w-full rounded-t-[999px] rounded-b-[22px] object-cover" />
            </div>
          </div>
          <div className="reveal reveal-d1 text-center md:text-left">
            <p className="text-[11px] tracking-[0.42em] text-[var(--accent)]">PIÈCE EN LUMIÈRE</p>
            <h2 className="font-serif-d mt-3 text-[clamp(32px,6vw,50px)] font-medium leading-[1.1]">
              Perles Souiri,<br /><em>dentelle d'or.</em>
            </h2>
            <p className="mx-auto mt-4 max-w-md font-light leading-relaxed text-[var(--dim)] md:mx-0">
              Un pendentif ajouré comme une broderie, suspendu à des perles choisies une à une.
              Blanc pur ou rose poudré — touchez, comparez, choisissez votre lumière.
            </p>
            <div className="mt-7 flex items-center justify-center gap-3 md:justify-start" role="group" aria-label="Choisir la couleur des perles Souiri">
              {(["blanc", "rose"] as const).map((c) => (
                <button key={c} type="button" aria-pressed={souiri === c} onClick={() => setSouiri(c)}
                  className={`flex items-center gap-2.5 rounded-full px-5 py-2.5 text-[13px] tracking-[0.12em] transition ${souiri === c ? "bg-[var(--noir)] text-[var(--bg)]" : "border border-[var(--border)] hover:border-[var(--accent)]"}`}>
                  <span className="h-3.5 w-3.5 rounded-full border border-black/10" style={{ background: c === "blanc" ? "#fdfaf2" : "#e8c4cf" }} aria-hidden="true" />
                  {c === "blanc" ? "BLANC" : "ROSE"}
                </button>
              ))}
            </div>
            <a
              href={waLink(pieceMessage(souiri === "blanc" ? PIECES[0]!.name : PIECES[1]!.name))}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-[#1faa55] px-7 py-3.5 text-sm font-medium tracking-[0.12em] text-white transition hover:bg-[var(--noir)]"
            >
              <WhatsAppIcon />
              DEMANDER LE SOUIRI {souiri === "blanc" ? "BLANC" : "ROSE"} SUR WHATSAPP
            </a>
            <div className="mt-10 hidden items-center gap-4 md:flex">
              <img src={orionBox} alt="Boucles Orion perlé dans leur écrin" loading="lazy" className="h-24 w-[72px] rounded-t-[999px] rounded-b-xl object-cover" />
              <p className="max-w-[240px] text-left text-sm font-light text-[var(--dim)]">
                Chaque pièce part dans son écrin, prête à offrir — ou à garder pour soi.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Instagram ────────────────────────────────── */}
      <section id="instagram" className="mx-auto max-w-6xl scroll-mt-32 px-4 py-16 sm:px-6 md:py-24 lg:scroll-mt-24">
        <div className="reveal text-center">
          <p className="text-[11px] tracking-[0.42em] text-[var(--accent)]">INSTAGRAM</p>
          <h2 className="font-serif-d mt-3 text-[clamp(34px,7vw,58px)] font-medium leading-tight">La maison, en direct</h2>
          <p className="mx-auto mt-3 max-w-lg font-light text-[var(--dim)]">
            Les pièces se vivent d'abord en story et en reel — @noualis.officiel,
            le journal de la maison.
          </p>
        </div>
        <div className="mt-10 grid min-w-0 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {INSTAGRAM_EMBEDS.map((embed, i) => (
            <figure key={embed.src} className={`reveal min-w-0 ${i % 2 === 1 ? "reveal-d1" : ""}`}>
              <div className="overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)] shadow-[0_16px_40px_rgba(23,19,16,0.07)]">
                <iframe
                  src={embed.src}
                  title={embed.title}
                  loading="lazy"
                  allow="encrypted-media; picture-in-picture"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="block h-[540px] w-full max-w-full border-0"
                />
              </div>
              <figcaption className="mt-3 text-center text-[11px] tracking-[0.28em] text-[var(--dim)]">
                {embed.label.toUpperCase()} · @NOUALIS.OFFICIEL
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="reveal mt-10 flex flex-wrap items-center justify-center gap-3">
          <a href={INSTAGRAM} target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full bg-[var(--noir)] px-7 py-3.5 text-sm font-medium tracking-[0.12em] text-[var(--bg)] transition hover:bg-[var(--accent)]">
            <InstagramIcon />
            SUIVRE SUR INSTAGRAM
          </a>
          <a href={waLink(GENERIC_MESSAGE)} target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full border border-[var(--text)]/30 px-7 py-3.5 text-sm font-medium tracking-[0.12em] transition hover:border-[#1faa55] hover:text-[#128c46]">
            <WhatsAppIcon />
            WHATSAPP · {WHATSAPP_DISPLAY}
          </a>
        </div>
      </section>

      {/* ── Stylisme ─────────────────────────────────── */}
      <section id="stylisme" className="relative scroll-mt-16 overflow-hidden bg-[var(--noir)] text-[var(--bg)]">
        <Medallion className="spin-slower pointer-events-none absolute -right-24 top-1/2 h-[420px] w-[420px] -translate-y-1/2 opacity-[0.13]" stroke="#c9a45c" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <div className="grid items-center gap-12 md:grid-cols-[1.15fr_1fr]">
            <div className="reveal">
              <p className="text-[11px] tracking-[0.42em] text-[#c9a45c]">STYLISME · KIMONO & DJELLABA</p>
              <h2 className="font-serif-d mt-3 text-[clamp(34px,7vw,58px)] font-medium leading-[1.08]">
                Le bijou devient<br /><em>la tenue.</em>
              </h2>
              <p className="mt-5 max-w-lg font-light leading-relaxed text-[var(--bg)]/70">
                Nouali's habille autant qu'elle pare : kimonos et djellabas travaillés en fine
                randa, soies choisies, finitions artisanales. La pièce de joaillerie et la tenue
                se répondent — c'est le regard de styliste de la maison.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <span className="rounded-full border border-[#c9a45c]/50 px-5 py-2.5 text-[12px] tracking-[0.22em] text-[#e7cf9a]">KIMONO</span>
                <span className="rounded-full border border-[#c9a45c]/50 px-5 py-2.5 text-[12px] tracking-[0.22em] text-[#e7cf9a]">DJELLABA</span>
                <span className="rounded-full border border-white/25 px-5 py-2.5 text-[12px] tracking-[0.22em] text-[var(--bg)]/80">ESSAYAGE SUR RENDEZ-VOUS</span>
              </div>
              <button type="button" onClick={() => scrollToId("showroom")}
                className="mt-8 rounded-full bg-[var(--bg)] px-7 py-3.5 text-sm font-medium tracking-[0.12em] text-[var(--noir)] transition hover:bg-[#c9a45c] hover:text-white">
                DEMANDER UN ESSAYAGE
              </button>
            </div>
            <div className="reveal reveal-d1 grid grid-cols-2 gap-4">
              <figure>
                <img src={kimonoTrace} alt="Kimono Trace Héritage Nouali's" loading="lazy"
                  className="aspect-[3/4] w-full rounded-t-[999px] rounded-b-[28px] border border-[#c9a45c]/40 object-cover" />
                <figcaption className="mt-3 text-center text-[11px] tracking-[0.3em] text-[var(--bg)]/50">KIMONO TRACE HÉRITAGE</figcaption>
              </figure>
              <figure className="mt-8">
                <img src={djellabaSoussdi} alt="Djellaba Soussdi noire Nouali's" loading="lazy"
                  className="aspect-[3/4] w-full rounded-t-[999px] rounded-b-[28px] border border-[#c9a45c]/40 object-cover" />
                <figcaption className="mt-3 text-center text-[11px] tracking-[0.3em] text-[var(--bg)]/50">DJELLABA SOUSSDI</figcaption>
              </figure>
            </div>
          </div>
          <div className="reveal mt-14 grid gap-8 border-t border-white/10 pt-10 text-center sm:grid-cols-3">
            {([
              ["01", "Choisir", "Une pièce, un kimono, une djellaba — ou l'ensemble, composé par la maison."],
              ["02", "Essayer", "Au showroom de Rabat, sur rendez-vous demandé en un message WhatsApp."],
              ["03", "Recevoir", "Votre pièce dans son écrin, prête à porter ou à offrir."],
            ] as const).map(([n, t, d]) => (
              <div key={n}>
                <p className="font-serif-d text-3xl italic text-[#c9a45c]">{n}</p>
                <h3 className="mt-2 text-sm font-medium tracking-[0.24em]">{t.toUpperCase()}</h3>
                <p className="mx-auto mt-2 max-w-[260px] text-sm font-light text-[var(--bg)]/65">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Maison ───────────────────────────────────── */}
      <section id="maison" className="mx-auto max-w-6xl scroll-mt-32 px-4 py-16 sm:px-6 md:py-24 lg:scroll-mt-24">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="reveal order-2 md:order-1">
            <img src={bubbleGold} alt="Manchette et bagues Bubble dorées Nouali's" loading="lazy"
              className="mx-auto aspect-[3/4] w-[min(80vw,380px)] rounded-t-[999px] rounded-b-[28px] object-cover" />
          </div>
          <div className="reveal reveal-d1 order-1 text-center md:order-2 md:text-left">
            <Medallion className="spin-slow mx-auto h-16 w-16 md:mx-0" />
            <p className="mt-5 text-[11px] tracking-[0.42em] text-[var(--accent)]">LA MAISON · SANAA NOUALI</p>
            <h2 className="font-serif-d mt-3 text-[clamp(32px,6vw,50px)] font-medium leading-[1.1]">
              Quinze ans d'œil,<br /><em>une signature.</em>
            </h2>
            <p className="mx-auto mt-5 max-w-md font-light leading-relaxed text-[var(--dim)] md:mx-0">
              Fondée par Sanaa Nouali, la maison fait dialoguer l'artisanat marocain et le design
              contemporain : pierres véritables, métaux précieux, tissus choisis, gestes transmis
              de génération en génération. Des pièces statement, faites pour être portées,
              gardées — et un jour transmises.
            </p>
            <div className="mt-9 flex items-start justify-center gap-8 sm:gap-10 md:justify-start">
              <div>
                <p className="font-serif-d text-4xl font-semibold">2011</p>
                <p className="mt-1 text-[10px] tracking-[0.26em] text-[var(--dim)]">MAISON FONDÉE</p>
              </div>
              <div>
                <p className="font-serif-d text-4xl font-semibold">33K</p>
                <p className="mt-1 text-[10px] tracking-[0.26em] text-[var(--dim)]">ABONNÉES INSTAGRAM</p>
              </div>
              <div>
                <p className="font-serif-d text-4xl font-semibold">Sur RDV</p>
                <p className="mt-1 text-[10px] tracking-[0.26em] text-[var(--dim)]">SHOWROOM RABAT</p>
              </div>
            </div>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 md:justify-start">
              <a href={INSTAGRAM} target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium tracking-[0.14em] text-[var(--accent)] transition hover:text-[var(--noir)]">
                <InstagramIcon />
                @NOUALIS.OFFICIEL
              </a>
              <a href={waLink(GENERIC_MESSAGE)} target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium tracking-[0.14em] text-[var(--accent)] transition hover:text-[#128c46]">
                <WhatsAppIcon />
                {WHATSAPP_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Showroom ─────────────────────────────────── */}
      <section id="showroom" className="scroll-mt-28 border-t border-[var(--border)] lg:scroll-mt-20">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <div className="reveal text-center">
            <p className="text-[11px] tracking-[0.42em] text-[var(--accent)]">SHOWROOM · RABAT</p>
            <h2 className="font-serif-d mt-3 text-[clamp(34px,7vw,58px)] font-medium leading-tight">Essayez la pièce, en vrai</h2>
            <p className="mx-auto mt-3 max-w-lg font-light text-[var(--dim)]">
              Le showroom de Rabat reçoit sur rendez-vous. Choisissez la pièce, le jour
              et le moment — la maison confirme sur WhatsApp.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-3xl">
            <div className="reveal">
              <h3 className="text-[11px] font-medium tracking-[0.3em] text-[var(--dim)]">1 · LA PIÈCE À ESSAYER</h3>
              <div className="mt-3">
                <PieceThumbs selectedId={showroomId} onSelect={setShowroomId} label="Choisir la pièce à essayer au showroom" />
              </div>
              <p className="font-serif-d mt-3 text-xl font-semibold">{showroomPiece.name}</p>
            </div>

            <div className="reveal mt-9">
              <h3 className="text-[11px] font-medium tracking-[0.3em] text-[var(--dim)]">2 · LE JOUR</h3>
              <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-7" role="group" aria-label="Choisir le jour du rendez-vous">
                {days.map((d, i) => (
                  <button key={d.long} type="button" aria-pressed={dayIndex === i} onClick={() => setDayIndex(i)}
                    aria-label={`${d.long}${d.isToday ? " (aujourd'hui)" : ""}`}
                    className={`rounded-2xl px-2 py-3 text-center transition ${dayIndex === i ? "bg-[var(--noir)] text-[var(--bg)]" : "border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]"}`}>
                    <span className={`block text-[10px] tracking-[0.2em] ${dayIndex === i ? "text-[#e7cf9a]" : "text-[var(--accent)]"}`}>
                      {d.isToday ? "AUJ." : d.weekday.toUpperCase()}
                    </span>
                    <span className="font-serif-d block text-2xl font-semibold leading-tight">{d.day}</span>
                    <span className={`block text-[10px] tracking-[0.2em] ${dayIndex === i ? "text-[var(--bg)]/70" : "text-[var(--dim)]"}`}>{d.month.toUpperCase()}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="reveal mt-9">
              <h3 className="text-[11px] font-medium tracking-[0.3em] text-[var(--dim)]">3 · LE MOMENT</h3>
              <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Choisir le moment du rendez-vous">
                {MOMENTS.map((m) => (
                  <button key={m} type="button" aria-pressed={moment === m} onClick={() => setMoment(m)}
                    className={`rounded-full px-5 py-2.5 text-[13px] tracking-[0.08em] transition ${moment === m ? "bg-[var(--accent)] text-white" : "border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]"}`}>
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <div className="reveal mt-9 rounded-[28px] border border-[var(--border)] bg-[var(--surface)] px-6 py-6 text-center">
              <p className="font-light leading-relaxed text-[var(--dim)]">
                Rendez-vous souhaité : <span className="font-medium text-[var(--text)]">{showroomPiece.name}</span>,
                le <span className="font-medium text-[var(--text)]">{chosenDay.long}</span>, {moment.toLowerCase()},
                au showroom de Rabat (sur rendez-vous).
              </p>
              <a href={waLink(showroomMessage)} target="_blank" rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2.5 rounded-full bg-[#1faa55] px-8 py-3.5 text-sm font-semibold tracking-[0.12em] text-white transition hover:bg-[var(--noir)]">
                <WhatsAppIcon />
                PRENDRE RENDEZ-VOUS
              </a>
              <p className="mt-3 text-xs font-light text-[var(--dim)]">
                WhatsApp de la maison : {WHATSAPP_DISPLAY}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Demande ──────────────────────────────────── */}
      <section id="demande" className="scroll-mt-28 border-t border-[var(--border)] bg-[var(--surface)] lg:scroll-mt-20">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <div className="reveal text-center">
            <p className="text-[11px] tracking-[0.42em] text-[var(--accent)]">DEMANDE</p>
            <h2 className="font-serif-d mt-3 text-[clamp(34px,7vw,58px)] font-medium leading-tight">Une pièce vous appelle ?</h2>
            <p className="mx-auto mt-3 max-w-lg font-light text-[var(--dim)]">
              Composez votre demande en quelques touches — le message part prêt, la maison répond
              avec la disponibilité et le prix.
            </p>
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-[1.2fr_1fr]">
            <div className="reveal min-w-0">
              <h3 className="text-[11px] font-medium tracking-[0.3em] text-[var(--dim)]">1 · LA PIÈCE</h3>
              <div className="mt-3">
                <PieceThumbs selectedId={demandeId} onSelect={setDemandeId} label="Choisir la pièce demandée" />
              </div>
              <p className="font-serif-d mt-3 text-xl font-semibold">{demandePiece.name}</p>

              <h3 className="mt-8 text-[11px] font-medium tracking-[0.3em] text-[var(--dim)]">2 · L'OCCASION</h3>
              <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Choisir l'occasion">
                {OCCASIONS.map((o) => (
                  <button key={o} type="button" aria-pressed={occasion === o} onClick={() => setOccasion(o)}
                    className={`rounded-full px-4 py-2.5 text-[13px] transition ${occasion === o ? "bg-[var(--accent)] text-white" : "border border-[var(--border)] hover:border-[var(--accent)]"}`}>
                    {o}
                  </button>
                ))}
              </div>

              <h3 className="mt-8 text-[11px] font-medium tracking-[0.3em] text-[var(--dim)]">3 · VOS COORDONNÉES (OPTIONNEL)</h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <label className="block min-w-0">
                  <span className="sr-only">Votre prénom</span>
                  <input value={prenom} onChange={(e) => setPrenom(e.target.value)} placeholder="Votre prénom" autoComplete="given-name"
                    className="w-full min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--bg)] px-5 py-3.5 outline-none placeholder:text-[var(--dim)]/70 focus:border-[var(--accent)]" />
                </label>
                <label className="block min-w-0">
                  <span className="sr-only">Votre ville</span>
                  <input value={ville} onChange={(e) => setVille(e.target.value)} placeholder="Votre ville" autoComplete="address-level2"
                    className="w-full min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--bg)] px-5 py-3.5 outline-none placeholder:text-[var(--dim)]/70 focus:border-[var(--accent)]" />
                </label>
              </div>
            </div>

            <div className="reveal reveal-d1 min-w-0">
              <div className="overflow-hidden rounded-[28px] border border-[var(--border)] bg-[var(--bg)]">
                <div className="flex items-center gap-3 border-b border-[var(--border)] px-5 py-3.5">
                  <img key={demandePiece.id} src={demandePiece.img} alt="" className="fade-swap h-11 w-11 shrink-0 rounded-full object-cover" />
                  <div className="min-w-0 leading-tight">
                    <p className="font-serif-d truncate text-lg font-semibold">{demandePiece.name}</p>
                    <p className="text-[10px] tracking-[0.26em] text-[var(--dim)]">MAISON NOUALI'S · RABAT</p>
                  </div>
                </div>
                <div className="px-5 py-5">
                  <div className="rounded-2xl rounded-tl-md bg-[var(--surface)] p-4 shadow-[0_1px_0_var(--border)]">
                    <p className="whitespace-pre-line text-[15px] font-light leading-relaxed">{demandeMessage}</p>
                  </div>
                  <div className="mt-5 grid gap-2.5">
                    <a href={waLink(demandeMessage)} target="_blank" rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1faa55] px-6 py-3.5 text-center text-sm font-semibold tracking-[0.1em] text-white transition hover:bg-[var(--noir)]">
                      <WhatsAppIcon />
                      ENVOYER SUR WHATSAPP
                    </a>
                    <a href={INSTAGRAM} target="_blank" rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--noir)] px-6 py-3.5 text-center text-sm font-medium tracking-[0.1em] text-[var(--bg)] transition hover:bg-[var(--accent)]">
                      <InstagramIcon />
                      INSTAGRAM · @NOUALIS.OFFICIEL
                    </a>
                    <button type="button" onClick={copyMessage}
                      className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-6 py-3.5 text-sm font-medium tracking-[0.1em] transition hover:border-[var(--accent)]">
                      {copied ? "MESSAGE COPIÉ ✓" : "COPIER LE MESSAGE"}
                    </button>
                    <p className="text-center text-xs font-light text-[var(--dim)]" role="status">
                      {copied ? "Collez-le dans WhatsApp ou Instagram — il est prêt." : `Le message se met à jour pendant que vous composez. WhatsApp : ${WHATSAPP_DISPLAY}`}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Pied ─────────────────────────────────────── */}
      <footer className="bg-[var(--noir)] text-[var(--bg)]">
        <div className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-6">
          <Medallion className="spin-slow mx-auto h-14 w-14" stroke="#c9a45c" />
          <p className="font-serif-d mt-4 text-3xl font-medium tracking-[0.18em]">NOUALI'S</p>
          <p className="mt-1 text-[10px] tracking-[0.38em] text-[var(--bg)]/55">MAISON DE STYLE · RABAT · DEPUIS 2011</p>
          <nav aria-label="Pied de page" className="mt-7 flex flex-wrap justify-center gap-x-7 gap-y-3 text-[13px] tracking-[0.16em]">
            <button type="button" onClick={() => setStoryIndex(0)} className="transition hover:text-[#c9a45c]">STORY</button>
            <button type="button" onClick={() => scrollToId("univers")} className="transition hover:text-[#c9a45c]">UNIVERS</button>
            <button type="button" onClick={() => scrollToId("pieces")} className="transition hover:text-[#c9a45c]">PIÈCES</button>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="transition hover:text-[#c9a45c]">INSTAGRAM</a>
            <button type="button" onClick={() => scrollToId("maison")} className="transition hover:text-[#c9a45c]">MAISON</button>
            <button type="button" onClick={() => scrollToId("showroom")} className="transition hover:text-[#c9a45c]">SHOWROOM</button>
            <button type="button" onClick={() => scrollToId("demande")} className="transition hover:text-[#c9a45c]">DEMANDE</button>
          </nav>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm">
            <a href={waLink(GENERIC_MESSAGE)} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 tracking-[0.12em] text-[var(--bg)]/85 transition hover:text-[#7ee2a8]">
              <WhatsAppIcon />
              WHATSAPP · {WHATSAPP_DISPLAY}
            </a>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 tracking-[0.12em] text-[var(--bg)]/85 transition hover:text-[#c9a45c]">
              <InstagramIcon />
              @NOUALIS.OFFICIEL
            </a>
          </div>
          <p className="mt-9 text-xs font-light text-[var(--bg)]/45">
            Showroom à Rabat, sur rendez-vous — demandez la disponibilité et le prix à la maison.
          </p>
        </div>
        <div className="pb-[env(safe-area-inset-bottom)]" />
      </footer>

      {/* ── Pill WhatsApp flottante ──────────────────── */}
      {showPill && !overlayOpen && (
        <div className="fixed inset-x-0 bottom-0 z-40 flex justify-center px-4 pb-[env(safe-area-inset-bottom)]">
          <a
            href={waLink(GENERIC_MESSAGE)}
            target="_blank"
            rel="noreferrer"
            aria-label={`WhatsApp Nouali's : ${WHATSAPP_DISPLAY}`}
            className="fade-swap mb-4 inline-flex max-w-full items-center gap-2.5 rounded-full bg-[#1faa55] py-3 pl-4 pr-6 text-sm font-medium tracking-[0.1em] text-white shadow-[0_14px_36px_rgba(23,19,16,0.35)] transition hover:bg-[var(--noir)]"
          >
            <WhatsAppIcon className="h-5 w-5 shrink-0" />
            <span className="whitespace-nowrap">WHATSAPP<span className="hidden sm:inline"> · {WHATSAPP_DISPLAY}</span></span>
          </a>
        </div>
      )}

      {modalIndex !== null && (
        <PieceModal
          index={modalIndex}
          onIndex={setModalIndex}
          onClose={() => setModalIndex(null)}
          onStory={(i) => { setModalIndex(null); setStoryIndex(i); }}
          onCompose={compose}
        />
      )}
      {storyIndex !== null && (
        <StoryPlayer
          index={storyIndex}
          onIndex={setStoryIndex}
          onClose={() => setStoryIndex(null)}
          onCompose={compose}
        />
      )}
    </div>
  );
}
