import { useEffect, useMemo, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "./api";


import chokerSultana from "./assets/choker-sultana";
import orionPerle from "./assets/orion-perle";
import orionBox from "./assets/orion-box";
import souiriBlanc from "./assets/souiri-blanc";
import souiriRose from "./assets/souiri-rose";
import maharani from "./assets/maharani";
import coeurAndalous from "./assets/coeur-andalous";
import sautoirOasis from "./assets/sautoir-oasis";
import sautoirOasisFlat from "./assets/sautoir-oasis-flat";
import sautoirSultana from "./assets/sautoir-sultana";
import bubbleGold from "./assets/bubble-gold";
import bubbleSilver from "./assets/bubble-silver";

const INSTAGRAM = "https://www.instagram.com/noualis.officiel/";

type Piece = {
  id: string;
  name: string;
  family: "Perles" | "Sautoirs" | "Bagues & manchettes";
  detail: string;
  img: string;
  alt: string;
};

const PIECES: Piece[] = [
  { id: "choker-sultana", name: "Choker Sultana", family: "Perles", detail: "Perles de culture en rangs serrés, fermoir doré — la pièce signature portée près du cou.", img: chokerSultana, alt: "Choker Sultana en perles de culture porté" },
  { id: "souiri-blanc", name: "Collier Perles Souiri — Blanc", family: "Perles", detail: "Perles blanches et pendentif ajouré façon dentelle, sur soie noire.", img: souiriBlanc, alt: "Collier de perles blanches Souiri avec pendentif ajouré" },
  { id: "souiri-rose", name: "Collier Perles Souiri — Rose", family: "Perles", detail: "La même dentelle d'or, sur perles rosées. Deux lumières, une allure.", img: souiriRose, alt: "Collier de perles roses Souiri avec pendentif doré ajouré" },
  { id: "orion", name: "Boucles Orion perlé", family: "Perles", detail: "Ovale pavé et perle goutte — le détail qui habille toute une allure.", img: orionPerle, alt: "Boucle d'oreille Orion, ovale pavé et perle goutte, portée" },
  { id: "maharani", name: "Collier Maharani Bordeaux", family: "Sautoirs", detail: "Rangs bordeaux, médaillon central et pompons de soie. Quand le bijou devient la tenue.", img: maharani, alt: "Collier Maharani bordeaux à rangs multiples porté sur noir" },
  { id: "coeur-andalous", name: "Collier Cœur andalous", family: "Sautoirs", detail: "Cordon bordeaux plissé, cœur doré filigrané — l'Andalousie au creux du cou.", img: coeurAndalous, alt: "Collier Cœur andalous doré sur cordon bordeaux" },
  { id: "sautoir-oasis", name: "Sautoir Oasis — Jaspe & Turquoise", family: "Sautoirs", detail: "Pierres naturelles et long pompon doré, l'élégance des pierres, la force de la couleur.", img: sautoirOasis, alt: "Sautoir Oasis en jaspe et turquoise avec pompon doré porté" },
  { id: "sautoir-sultana", name: "Sautoir Sultana — Sodalite", family: "Sautoirs", detail: "Bleu impérial, hématite et pompon de soie nuit, sur tailleur crème.", img: sautoirSultana, alt: "Sautoir Sultana sodalite bleu avec pompon de soie porté" },
  { id: "bubble-or", name: "Bague & manchette Bubble — Or", family: "Bagues & manchettes", detail: "Sphères dorées empilées, manchette tissée — l'éclat dans sa forme la plus juste.", img: bubbleGold, alt: "Bagues Bubble dorées et manchette dorée sur main noire" },
  { id: "bubble-argent", name: "Bague Bubble — Argent", family: "Bagues & manchettes", detail: "La Bubble en argent, portée en duo. Sculpturale, lumineuse, intemporelle.", img: bubbleSilver, alt: "Bagues Bubble argentées portées en duo" },
];

const FAMILIES = ["Toutes", "Perles", "Sautoirs", "Bagues & manchettes"] as const;
const OCCASIONS = ["Pour moi", "Un cadeau", "Une cérémonie", "Essayage au showroom"] as const;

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

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal:not(.in)");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
}

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function App() {
  useReveal();
  const queryClient = useQueryClient();
  const settings = useQuery({ queryKey: ["settings"], queryFn: () => api.getSettings({}) });
  const whatsapp = settings.data?.whatsapp ?? "";

  const [family, setFamily] = useState<(typeof FAMILIES)[number]>("Toutes");
  const [souiri, setSouiri] = useState<"blanc" | "rose">("blanc");
  const [pieceId, setPieceId] = useState("choker-sultana");
  const [occasion, setOccasion] = useState<(typeof OCCASIONS)[number]>("Pour moi");
  const [prenom, setPrenom] = useState("");
  const [ville, setVille] = useState("");
  const [copied, setCopied] = useState(false);
  const [showOwner, setShowOwner] = useState(false);
  const [waInput, setWaInput] = useState("");
  const [waError, setWaError] = useState("");
  const [showPill, setShowPill] = useState(false);
  const heroImgRef = useRef<HTMLDivElement>(null);

  const saveWa = useMutation({
    mutationFn: (value: string) => api.setWhatsapp({ whatsapp: value }),
    onSuccess: () => { setWaError(""); setShowOwner(false); queryClient.invalidateQueries({ queryKey: ["settings"] }); },
    onError: (e) => setWaError(e instanceof Error && e.message ? e.message : "Numéro invalide — chiffres uniquement, avec l'indicatif (ex. 2126…)."),
  });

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
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  const visible = useMemo(
    () => (family === "Toutes" ? PIECES : PIECES.filter((p) => p.family === family)),
    [family],
  );
  const piece = PIECES.find((p) => p.id === pieceId) ?? PIECES[0]!;

  const message = useMemo(() => {
    const lines = [
      "Bonjour Maison Nouali's,",
      `Je suis intéressée par : ${piece.name}.`,
      `Occasion : ${occasion.toLowerCase()}.`,
      "Pouvez-vous me confirmer la disponibilité et le prix, s'il vous plaît ?",
    ];
    if (ville.trim()) lines.push(`Je suis à ${ville.trim()}.`);
    if (prenom.trim()) lines.push(`Merci, ${prenom.trim()}`);
    return lines.join("\n");
  }, [piece, occasion, prenom, ville]);

  const askPiece = (id: string) => { setPieceId(id); scrollToId("demande"); };

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch { setCopied(false); }
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--bg)] text-[var(--text)]">
      {/* ── Barre maison ─────────────────────────────── */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-[var(--border)]/70 bg-[var(--bg)]/88 backdrop-blur-md pt-[env(safe-area-inset-top)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Nouali's — retour en haut" className="flex items-center gap-2.5">
            <Medallion className="spin-slower h-9 w-9 shrink-0" />
            <span className="text-left leading-none">
              <span className="font-serif-d block text-[19px] font-semibold tracking-[0.22em]">NOUALI'S</span>
              <span className="block text-[9px] tracking-[0.34em] text-[var(--dim)]">MAISON DE STYLE · RABAT</span>
            </span>
          </button>
          <nav aria-label="Sections" className="hidden items-center gap-7 text-[13px] tracking-[0.18em] md:flex">
            <button type="button" className="hover:text-[var(--accent)]" onClick={() => scrollToId("pieces")}>PIÈCES</button>
            <button type="button" className="hover:text-[var(--accent)]" onClick={() => scrollToId("stylisme")}>STYLISME</button>
            <button type="button" className="hover:text-[var(--accent)]" onClick={() => scrollToId("maison")}>MAISON</button>
          </nav>
          <button type="button" onClick={() => scrollToId("demande")} className="rounded-full bg-[var(--noir)] px-5 py-2.5 text-[13px] font-medium tracking-[0.14em] text-[var(--bg)] transition hover:bg-[var(--accent)]">
            DEMANDER
          </button>
        </div>
      </header>

      {/* ── Hero : même composition téléphone / desktop ── */}
      <section className="relative px-4 pt-28 sm:px-6 md:pt-36">
        <Medallion className="spin-slow pointer-events-none absolute left-1/2 top-24 h-[min(88vw,560px)] w-[min(88vw,560px)] -translate-x-1/2 opacity-25 md:top-28" />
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
                  <img src={chokerSultana} alt="Choker Sultana en perles de culture, pièce signature Nouali's" className="aspect-[3/4] w-full object-cover" />
                </div>
              </div>
            </div>
            <p className="mt-3 text-[11px] tracking-[0.3em] text-[var(--dim)]">CHOKER SULTANA — PERLES DE CULTURE</p>
          </div>

          <h2 className="font-serif-d mx-auto mt-8 max-w-2xl text-[clamp(30px,6.4vw,54px)] font-medium italic leading-[1.12]">
            <span className="block overflow-hidden"><span className="hero-line hero-line-3">« Le détail qui habille</span></span>
            <span className="block overflow-hidden"><span className="hero-line hero-line-3">toute une allure. »</span></span>
          </h2>
          <p className="reveal mx-auto mt-5 max-w-xl text-[15px] font-light leading-relaxed text-[var(--dim)] sm:text-base">
            Pièces artisanales pensées à Rabat — perles, pierres naturelles, dentelle d'or —
            à porter, à garder, à transmettre. Chaque demande reçoit une réponse de la maison.
          </p>
          <div className="reveal reveal-d1 mt-8 flex flex-wrap items-center justify-center gap-3">
            <button type="button" onClick={() => scrollToId("pieces")} className="rounded-full bg-[var(--noir)] px-7 py-3.5 text-sm font-medium tracking-[0.12em] text-[var(--bg)] transition hover:bg-[var(--accent)]">
              DÉCOUVRIR LES PIÈCES
            </button>
            <button type="button" onClick={() => askPiece("choker-sultana")} className="rounded-full border border-[var(--text)]/30 px-7 py-3.5 text-sm font-medium tracking-[0.12em] transition hover:border-[var(--accent)] hover:text-[var(--accent)]">
              DEMANDER LE CHOKER
            </button>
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

      {/* ── Pièces ───────────────────────────────────── */}
      <section id="pieces" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 md:py-24">
        <div className="reveal text-center">
          <p className="text-[11px] tracking-[0.42em] text-[var(--accent)]">LA COLLECTION</p>
          <h2 className="font-serif-d mt-3 text-[clamp(34px,7vw,58px)] font-medium leading-tight">Pièces signature</h2>
          <p className="mx-auto mt-3 max-w-lg font-light text-[var(--dim)]">
            Photographiées telles qu'elles se portent. Le prix se demande à la maison —
            chaque pièce mérite sa conversation.
          </p>
        </div>

        <div className="reveal mt-9 flex flex-wrap justify-center gap-2" role="group" aria-label="Filtrer les pièces">
          {FAMILIES.map((f) => (
            <button key={f} type="button" aria-pressed={family === f} onClick={() => setFamily(f)}
              className={`rounded-full px-5 py-2.5 text-[13px] tracking-[0.12em] transition ${family === f ? "bg-[var(--noir)] text-[var(--bg)]" : "border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]"}`}>
              {f.toUpperCase()}
            </button>
          ))}
        </div>

        <div key={family} className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, i) => (
            <article key={p.id} className="piece-card reveal group" style={{ transitionDelay: `${(i % 3) * 0.1}s` }}>
              <button type="button" onClick={() => askPiece(p.id)} aria-label={`Demander ${p.name}`} className="block w-full text-left">
                <span className="block overflow-hidden rounded-t-[999px] rounded-b-[24px] border border-[var(--border)]">
                  <img src={p.img} alt={p.alt} loading="lazy" className="piece-img aspect-[3/4] w-full object-cover" />
                </span>
                <span className="mt-4 flex items-baseline justify-between gap-3">
                  <span className="font-serif-d text-[22px] font-semibold leading-tight">{p.name}</span>
                  <span className="shrink-0 text-[10px] tracking-[0.26em] text-[var(--accent)]">{p.family.toUpperCase()}</span>
                </span>
                <span className="mt-1.5 block text-sm font-light leading-relaxed text-[var(--dim)]">{p.detail}</span>
                <span className="mt-3 inline-flex items-center gap-2 text-[13px] font-medium tracking-[0.14em] text-[var(--text)]">
                  DEMANDER CETTE PIÈCE
                  <svg width="18" height="10" viewBox="0 0 18 10" aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1.5"><path d="M0 5h16M12 1l4 4-4 4" stroke="var(--accent)" strokeWidth="1.4" fill="none" /></svg>
                </span>
              </button>
            </article>
          ))}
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
            <button type="button" onClick={() => askPiece(souiri === "blanc" ? "souiri-blanc" : "souiri-rose")}
              className="mt-7 rounded-full bg-[var(--accent)] px-7 py-3.5 text-sm font-medium tracking-[0.12em] text-white transition hover:bg-[var(--noir)]">
              DEMANDER LE SOUIRI {souiri === "blanc" ? "BLANC" : "ROSE"}
            </button>
            <div className="mt-10 hidden items-center gap-4 md:flex">
              <img src={orionBox} alt="Boucles Orion perlé dans leur écrin" loading="lazy" className="h-24 w-[72px] rounded-t-[999px] rounded-b-xl object-cover" />
              <p className="max-w-[240px] text-left text-sm font-light text-[var(--dim)]">
                Chaque pièce part dans son écrin, prête à offrir — ou à garder pour soi.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stylisme ─────────────────────────────────── */}
      <section id="stylisme" className="relative scroll-mt-16 overflow-hidden bg-[var(--noir)] text-[var(--bg)]">
        <Medallion className="spin-slower pointer-events-none absolute -right-24 top-1/2 h-[420px] w-[420px] -translate-y-1/2 opacity-[0.13]" stroke="#c9a45c" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <div className="grid items-center gap-12 md:grid-cols-[1.15fr_1fr]">
            <div className="reveal">
              <p className="text-[11px] tracking-[0.42em] text-[#c9a45c]">STYLISME</p>
              <h2 className="font-serif-d mt-3 text-[clamp(34px,7vw,58px)] font-medium leading-[1.08]">
                Le bijou devient<br /><em>la tenue.</em>
              </h2>
              <p className="mt-5 max-w-lg font-light leading-relaxed text-[var(--bg)]/70">
                Nouali's habille autant qu'elle pare : djellabas et caftans travaillés en fine
                randa, soies choisies, finitions artisanales. La pièce de joaillerie et la tenue
                se répondent — c'est le regard de styliste de la maison.
              </p>
              <button type="button" onClick={() => { setOccasion("Essayage au showroom"); scrollToId("demande"); }}
                className="mt-8 rounded-full bg-[var(--bg)] px-7 py-3.5 text-sm font-medium tracking-[0.12em] text-[var(--noir)] transition hover:bg-[#c9a45c] hover:text-white">
                DEMANDER UN ESSAYAGE
              </button>
            </div>
            <div className="reveal reveal-d1">
              <img src={sautoirOasisFlat} alt="Sautoir Oasis jaspe et turquoise posé sur pierre, pompon doré" loading="lazy"
                className="mx-auto aspect-[3/4] w-[min(80vw,360px)] rounded-t-[999px] rounded-b-[28px] border border-[#c9a45c]/40 object-cover p-0" />
              <p className="mt-3 text-center text-[11px] tracking-[0.3em] text-[var(--bg)]/50">SAUTOIR OASIS — JASPE & TURQUOISE</p>
            </div>
          </div>
          <div className="reveal mt-14 grid gap-8 border-t border-white/10 pt-10 text-center sm:grid-cols-3">
            {([
              ["01", "Choisir", "Une pièce, une tenue, ou les deux — la maison compose l'ensemble."],
              ["02", "Essayer", "Au showroom de Rabat, sur rendez-vous demandé en un message."],
              ["03", "Recevoir", "Livraison partout au Maroc, écrin prêt à offrir."],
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
      <section id="maison" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 md:py-24">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="reveal order-2 md:order-1">
            <img src={bubbleGold} alt="Manchette et bagues Bubble dorées Nouali's" loading="lazy"
              className="mx-auto aspect-[3/4] w-[min(80vw,380px)] rounded-t-[999px] rounded-b-[28px] object-cover" />
          </div>
          <div className="reveal reveal-d1 order-1 text-center md:order-2 md:text-left">
            <Medallion className="spin-slow mx-auto h-16 w-16 md:mx-0" />
            <p className="mt-5 text-[11px] tracking-[0.42em] text-[var(--accent)]">LA MAISON</p>
            <h2 className="font-serif-d mt-3 text-[clamp(32px,6vw,50px)] font-medium leading-[1.1]">
              Quinze ans d'œil,<br /><em>une signature.</em>
            </h2>
            <p className="mx-auto mt-5 max-w-md font-light leading-relaxed text-[var(--dim)] md:mx-0">
              Fondée par Sanaa Nouali, la maison fait dialoguer l'artisanat marocain et le design
              contemporain : pierres véritables, métaux précieux, tissus choisis, gestes transmis
              de génération en génération. Des pièces statement, faites pour être portées,
              gardées — et un jour transmises.
            </p>
            <div className="mt-9 flex items-start justify-center gap-10 md:justify-start">
              <div>
                <p className="font-serif-d text-4xl font-semibold">2011</p>
                <p className="mt-1 text-[10px] tracking-[0.26em] text-[var(--dim)]">MAISON FONDÉE</p>
              </div>
              <div>
                <p className="font-serif-d text-4xl font-semibold">34K</p>
                <p className="mt-1 text-[10px] tracking-[0.26em] text-[var(--dim)]">ABONNÉES INSTAGRAM</p>
              </div>
              <div>
                <p className="font-serif-d text-4xl font-semibold">Rabat</p>
                <p className="mt-1 text-[10px] tracking-[0.26em] text-[var(--dim)]">SHOWROOM</p>
              </div>
            </div>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer"
              className="mt-9 inline-flex items-center gap-2 text-sm font-medium tracking-[0.14em] text-[var(--accent)] hover:text-[var(--noir)]">
              @NOUALIS.OFFICIEL
              <svg width="18" height="10" viewBox="0 0 18 10" aria-hidden="true"><path d="M0 5h16M12 1l4 4-4 4" stroke="currentColor" strokeWidth="1.4" fill="none" /></svg>
            </a>
          </div>
        </div>
      </section>

      {/* ── Demande ──────────────────────────────────── */}
      <section id="demande" className="scroll-mt-16 border-t border-[var(--border)] bg-[var(--surface)]">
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
            <div className="reveal">
              <h3 className="text-[11px] font-medium tracking-[0.3em] text-[var(--dim)]">1 · LA PIÈCE</h3>
              <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Choisir la pièce demandée">
                {PIECES.map((p) => (
                  <button key={p.id} type="button" aria-pressed={pieceId === p.id} onClick={() => setPieceId(p.id)}
                    className={`rounded-full px-4 py-2.5 text-[13px] transition ${pieceId === p.id ? "bg-[var(--noir)] text-[var(--bg)]" : "border border-[var(--border)] hover:border-[var(--accent)]"}`}>
                    {p.name}
                  </button>
                ))}
              </div>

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
                <label className="block">
                  <span className="sr-only">Votre prénom</span>
                  <input value={prenom} onChange={(e) => setPrenom(e.target.value)} placeholder="Votre prénom" autoComplete="given-name"
                    className="w-full rounded-2xl border border-[var(--border)] bg-[var(--bg)] px-5 py-3.5 outline-none placeholder:text-[var(--dim)]/70 focus:border-[var(--accent)]" />
                </label>
                <label className="block">
                  <span className="sr-only">Votre ville</span>
                  <input value={ville} onChange={(e) => setVille(e.target.value)} placeholder="Votre ville" autoComplete="address-level2"
                    className="w-full rounded-2xl border border-[var(--border)] bg-[var(--bg)] px-5 py-3.5 outline-none placeholder:text-[var(--dim)]/70 focus:border-[var(--accent)]" />
                </label>
              </div>
            </div>

            <div className="reveal reveal-d1">
              <div className="overflow-hidden rounded-[28px] border border-[var(--border)] bg-[var(--bg)]">
                <div className="flex items-center gap-3 border-b border-[var(--border)] px-5 py-3.5">
                  <img key={piece.id} src={piece.img} alt="" className="fade-swap h-11 w-11 rounded-full object-cover" />
                  <div className="leading-tight">
                    <p className="font-serif-d text-lg font-semibold">{piece.name}</p>
                    <p className="text-[10px] tracking-[0.26em] text-[var(--dim)]">MAISON NOUALI'S · RABAT</p>
                  </div>
                </div>
                <div className="px-5 py-5">
                  <div className="rounded-2xl rounded-tl-md bg-[var(--surface)] p-4 shadow-[0_1px_0_var(--border)]">
                    <p className="whitespace-pre-line text-[15px] font-light leading-relaxed">{message}</p>
                  </div>
                  <div className="mt-5 grid gap-2.5">
                    {whatsapp ? (
                      <a href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer"
                        className="rounded-full bg-[#1faa55] px-6 py-3.5 text-center text-sm font-semibold tracking-[0.1em] text-white transition hover:bg-[var(--noir)]">
                        ENVOYER SUR WHATSAPP
                      </a>
                    ) : (
                      <a href={INSTAGRAM} target="_blank" rel="noreferrer"
                        className="rounded-full bg-[var(--noir)] px-6 py-3.5 text-center text-sm font-semibold tracking-[0.1em] text-[var(--bg)] transition hover:bg-[var(--accent)]">
                        ENVOYER EN MESSAGE INSTAGRAM
                      </a>
                    )}
                    <button type="button" onClick={copyMessage}
                      className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-6 py-3.5 text-sm font-medium tracking-[0.1em] transition hover:border-[var(--accent)]">
                      {copied ? "MESSAGE COPIÉ ✓" : "COPIER LE MESSAGE"}
                    </button>
                    <p className="text-center text-xs font-light text-[var(--dim)]" role="status">
                      {copied ? "Collez-le dans WhatsApp ou Instagram — il est prêt." : "Le message se met à jour pendant que vous composez."}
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
          <div className="mt-7 flex flex-wrap justify-center gap-x-8 gap-y-3 text-[13px] tracking-[0.16em]">
            <button type="button" onClick={() => scrollToId("pieces")} className="hover:text-[#c9a45c]">PIÈCES</button>
            <button type="button" onClick={() => scrollToId("stylisme")} className="hover:text-[#c9a45c]">STYLISME</button>
            <button type="button" onClick={() => scrollToId("demande")} className="hover:text-[#c9a45c]">DEMANDE</button>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="hover:text-[#c9a45c]">INSTAGRAM</a>
          </div>
          <p className="mt-9 text-xs font-light text-[var(--bg)]/45">
            Aperçu préparé pour la Maison Nouali's — photos des pièces réelles de la maison.
          </p>
          <button type="button" onClick={() => { setShowOwner((v) => !v); setWaInput(whatsapp); }}
            aria-expanded={showOwner}
            className="mt-4 text-[11px] tracking-[0.22em] text-[var(--bg)]/40 underline-offset-4 hover:text-[#c9a45c] hover:underline">
            ESPACE MAISON
          </button>
          {showOwner && (
            <form className="mx-auto mt-5 max-w-sm rounded-3xl border border-white/12 bg-white/5 p-5 text-left"
              onSubmit={(e) => { e.preventDefault(); saveWa.mutate(waInput); }}>
              <label htmlFor="wa-number" className="text-[11px] font-medium tracking-[0.26em] text-[var(--bg)]/70">
                WHATSAPP DE LA MAISON
              </label>
              <p className="mt-1.5 text-xs font-light text-[var(--bg)]/55">
                Une fois renseigné, chaque demande s'ouvre dans WhatsApp, message déjà écrit.
                Format international, ex. 2126XXXXXXXX.
              </p>
              <input id="wa-number" value={waInput} onChange={(e) => setWaInput(e.target.value)} inputMode="tel"
                placeholder="2126…" autoComplete="tel"
                className="mt-3 w-full rounded-2xl border border-white/15 bg-[var(--noir)] px-4 py-3 text-[var(--bg)] outline-none placeholder:text-[var(--bg)]/35 focus:border-[#c9a45c]" />
              {waError && <p className="mt-2 text-xs text-[#e8a0a0]" role="alert">{waError}</p>}
              {whatsapp && !waError && <p className="mt-2 text-xs text-[#9fd8ae]">Actif : +{whatsapp}</p>}
              <button type="submit" disabled={saveWa.isPending}
                className="mt-4 w-full rounded-full bg-[#c9a45c] px-6 py-3 text-sm font-semibold tracking-[0.1em] text-[var(--noir)] transition hover:bg-[var(--bg)] disabled:opacity-50">
                {saveWa.isPending ? "ENREGISTREMENT…" : "ACTIVER WHATSAPP"}
              </button>
            </form>
          )}
        </div>
        <div className="pb-[env(safe-area-inset-bottom)]" />
      </footer>

      {/* ── Pill flottante ───────────────────────────── */}
      {showPill && (
        <div className="fixed inset-x-0 bottom-0 z-40 flex justify-center px-4 pb-[env(safe-area-inset-bottom)]">
          <button type="button" onClick={() => scrollToId("demande")} aria-label="Faire une demande à la maison"
            className="fade-swap mb-4 flex items-center gap-2.5 rounded-full bg-[var(--noir)] py-3 pl-4 pr-6 text-sm font-medium tracking-[0.1em] text-[var(--bg)] shadow-[0_14px_36px_rgba(23,19,16,0.35)]">
            <Medallion className="h-6 w-6" stroke="#c9a45c" />
            DEMANDER UNE PIÈCE
          </button>
        </div>
      )}
    </div>
  );
}
