import React, { useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Check } from 'lucide-react';
import heroSculptureImg from '../assets/images/terrava_hero_sculpture_1796976688186.jpg';
import caseGlassImg from '../assets/images/terrava_case_glass_1796976689125.jpg';
import caseTravertineImg from '../assets/images/terrava_case_travertine_1796976690786.jpg';
import casePavilionImg from '../assets/images/terrava_case_pavilion_1796976690314.jpg';

interface TerravaTemplateProps {
  isFull: boolean;
  isMobile: boolean;
}

interface CaseStudy {
  id: string;
  index: string;
  title: string;
  discipline: string;
  location: string;
  year: string;
  image: string;
  imageAlt: string;
  summary: string;
  outcome: string;
  deliverables: string;
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'hydroform',
    index: '01',
    title: 'Hydroform Vessel',
    discipline: '3D Product Direction · Spatial Web',
    location: 'Copenhagen',
    year: '2026',
    image: caseGlassImg,
    imageAlt:
      'Sculptural hand-blown clear glass water vessel hovering above a dark wet basalt plinth',
    summary:
      'Interactive material study and digital launch flagship for a Danish closed-loop atmospheric water purification collective.',
    outcome: '+184% institutional pilot inquiries within 90 days of launch',
    deliverables: '3D Lookdev · WebGL Flagship · Editorial Design System',
  },
  {
    id: 'kronos-travertine',
    index: '02',
    title: 'Kronos Travertine',
    discipline: 'Architectural Film · Digital Monograph',
    location: 'Basel',
    year: '2026',
    image: caseTravertineImg,
    imageAlt:
      'Interlocking sculptural raw travertine stone arches suspending a brushed titanium ring in a limestone gallery',
    summary:
      'Exhibition identity and interactive spatial catalog documenting structural limestone and recycled titanium acoustic installations.',
    outcome: 'Featured at Kunsthalle Basel Digital Architecture Showcase',
    deliverables: 'Spatial Art Direction · Interactive Archive · Monograph Print',
  },
  {
    id: 'kengo-biosphere',
    index: '03',
    title: 'Kengo Biosphere',
    discipline: '3D Architectural Maquette · Identity',
    location: 'Kyoto',
    year: '2025',
    image: casePavilionImg,
    imageAlt:
      'Cantilevered charred-timber and concrete biosphere pavilion architectural model with living moss courtyard on dark slate',
    summary:
      'Carbon-negative charred cedar research pavilion visualized through hyper-tactile 3D maquette renders and calm narrative pacing.',
    outcome: 'Secured Series A architectural endowment across 4 partner foundations',
    deliverables: '3D Maquette Suite · Brand Positioning · Investor Portal',
  },
];

const CAPABILITIES = [
  {
    num: '01.',
    title: '3D Art Direction & Lookdev',
    detail:
      'Photorealistic Cinema 4D, Houdini, and Octane material studies built to anchor flagship product launches without visual noise.',
  },
  {
    num: '02.',
    title: 'Spatial Brand Architecture',
    detail:
      'Swiss typographic systems, restrained color hierarchies, and calm editorial rhythm tailored for climate, architecture, and hardware teams.',
  },
  {
    num: '03.',
    title: 'Interactive Web Engineering',
    detail:
      'Fluid motion choreography, lightweight shader depth, and accessible front-end systems engineered for sub-second first paint.',
  },
  {
    num: '04.',
    title: 'Material & Industrial Storytelling',
    detail:
      'Translating complex physical research and circular supply chains into clear visual narratives that persuade investors and buyers.',
  },
];

export const TerravaTemplate: React.FC<TerravaTemplateProps> = ({
  isFull,
  isMobile,
}) => {
  const heroRef = useRef<HTMLElement | null>(null);
  const workSectionRef = useRef<HTMLElement | null>(null);
  const practiceSectionRef = useRef<HTMLElement | null>(null);
  const contactSectionRef = useRef<HTMLElement | null>(null);

  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [expandedCaseId, setExpandedCaseId] = useState<string | null>(null);
  const [activeCapability, setActiveCapability] = useState<string>('01.');

  // Inquiry form state (functional validation + confirmation)
  const [email, setEmail] = useState('');
  const [brief, setBrief] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!isFull || e.pointerType === 'touch') return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx, y: ny });
  };

  const handleHeroPointerLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  const scrollToSection = (ref: React.RefObject<HTMLElement | null>) => {
    if (!isFull) return;
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid work email address.');
      return;
    }
    if (brief.trim().length < 8) {
      setFormError('Share a short sentence about your timeline or project.');
      return;
    }
    setFormError(null);
    setSubmitted(true);
  };

  return (
    <div className="w-full bg-[#111312] text-[#F4F3EF] antialiased selection:bg-[#6EA83C] selection:text-[#111312]">
      {/* =====================================================================
          1. FULL-BLEED SCULPTURAL 3D HERO (100% edge-to-edge Recordmee craft)
         ===================================================================== */}
      <section
        ref={heroRef}
        onPointerMove={handleHeroPointerMove}
        onPointerLeave={handleHeroPointerLeave}
        className={`relative w-full overflow-hidden bg-[#111312] ${
          isFull
            ? isMobile
              ? 'min-h-[640px]'
              : 'min-h-[600px]'
            : 'h-[654px]'
        } flex flex-col justify-between`}
      >
        {/* Seamless Photoreal 3D Floating Sculpture Backdrop with Subtle Parallax */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <img
            src={heroSculptureImg}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center transition-transform duration-300 ease-out will-change-transform"
            style={{
              transform: isFull
                ? `scale(1.06) translate3d(${(-parallax.x * 22).toFixed(1)}px, ${(-parallax.y * 16).toFixed(1)}px, 0)`
                : 'scale(1.04) translate3d(24px, 4px, 0)',
            }}
          />
          {/* Measured soft left-edge editorial gradient scrim for crisp legibility */}
          <div
            className="absolute inset-0"
            style={{
              background: isMobile
                ? 'linear-gradient(180deg, rgba(17,19,18,0.82) 0%, rgba(17,19,18,0.34) 46%, rgba(17,19,18,0.88) 100%)'
                : 'linear-gradient(96deg, rgba(17,19,18,0.92) 0%, rgba(17,19,18,0.58) 38%, rgba(17,19,18,0.08) 68%, rgba(17,19,18,0.28) 100%)',
            }}
          />
          {/* Subtle top & bottom atmospheric vignette */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(17,19,18,0.45) 0%, transparent 22%, transparent 76%, rgba(17,19,18,0.82) 100%)',
            }}
          />
        </div>

        {/* Whisper-Clean Three-Zone Top Bar */}
        <header
          className={`relative z-10 flex items-center justify-between gap-8 ${
            isMobile ? 'px-5 pt-5' : 'px-10 pt-8'
          }`}
        >
          <span className="text-[17px] font-medium tracking-[-0.03em] text-[#F4F3EF] whitespace-nowrap shrink-0">
            terrava
          </span>

          {!isMobile && (
            <nav
              aria-label="Terrava Studio sections"
              className="flex items-center gap-8 text-[13px] font-normal text-[#C6CAC4]"
            >
              {isFull ? (
                <>
                  <button
                    type="button"
                    onClick={() => scrollToSection(workSectionRef)}
                    className="transition-colors hover:text-[#F4F3EF] whitespace-nowrap shrink-0"
                  >
                    Work
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection(practiceSectionRef)}
                    className="transition-colors hover:text-[#F4F3EF] whitespace-nowrap shrink-0"
                  >
                    Practice
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection(contactSectionRef)}
                    className="transition-colors hover:text-[#F4F3EF] whitespace-nowrap shrink-0"
                  >
                    Contact
                  </button>
                </>
              ) : (
                <>
                  <span className="whitespace-nowrap shrink-0">Work</span>
                  <span className="whitespace-nowrap shrink-0">Practice</span>
                  <span className="whitespace-nowrap shrink-0">Contact</span>
                </>
              )}
            </nav>
          )}

          {isFull ? (
            <button
              type="button"
              onClick={() => scrollToSection(contactSectionRef)}
              className="inline-flex items-center gap-1.5 border-b border-[#F4F3EF]/40 pb-0.5 text-[13px] font-medium text-[#F4F3EF] transition-colors hover:border-[#6EA83C] hover:text-[#B8E68C] whitespace-nowrap shrink-0"
            >
              <span>Start a project</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 border-b border-[#F4F3EF]/40 pb-0.5 text-[13px] font-medium text-[#F4F3EF] whitespace-nowrap shrink-0">
              <span>Start a project</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          )}
        </header>

        {/* Hero Focal Typography — Open Negative Space, Zero Box Clutter */}
        <div
          className={`relative z-10 my-auto ${
            isMobile ? 'px-5 py-14' : 'px-10 py-10'
          }`}
        >
          <h1
            className={`max-w-[540px] font-light tracking-[-0.045em] text-[#F4F3EF] ${
              isMobile
                ? 'text-[42px] leading-[1.02]'
                : 'text-[64px] leading-[0.98]'
            }`}
            style={{ textWrap: 'balance' }}
          >
            Circular systems
            <br />
            for a cleaner
            <br />
            planet.
          </h1>
        </div>

        {/* Quiet Editorial Footer Anchor inside Hero */}
        <div
          className={`relative z-10 flex flex-wrap items-end justify-between gap-6 ${
            isMobile ? 'px-5 pb-6' : 'px-10 pb-8'
          }`}
        >
          <div className="max-w-[360px] space-y-3">
            <p className="text-[13.5px] leading-[1.55] text-[#C6CAC4]">
              Sculptural 3D systems and digital flagships for climate-hardware
              pioneers.
            </p>
            {isFull ? (
              <button
                type="button"
                onClick={() => scrollToSection(workSectionRef)}
                className="inline-flex items-center gap-2 text-[13px] font-medium text-[#F4F3EF] transition-colors hover:text-[#A3DB6E]"
              >
                <span>Selected Work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <span className="inline-flex items-center gap-2 text-[13px] font-medium text-[#F4F3EF]">
                <span>Selected Work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5 text-[12px] text-[#8B9189]">
            <span>Zurich</span>
            <span aria-hidden="true">·</span>
            <span>Copenhagen</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">2026</span>
          </div>
        </div>
      </section>

      {/* =====================================================================
          BELOW-THE-FOLD EDITORIAL WEBSITE (Interactive in Lookbook Full Mode)
         ===================================================================== */}
      {isFull && (
        <>
          {/* 2. SELECTED 3D WORK — Staggered Asymmetric Case Plates */}
          <section
            ref={workSectionRef}
            className={`border-t border-[#F4F3EF]/10 bg-[#111312] ${
              isMobile ? 'px-5 py-14' : 'px-10 py-20'
            }`}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-4 pb-10">
              <h2 className="text-[28px] font-light tracking-[-0.03em] text-[#F4F3EF]">
                Selected Works
              </h2>
            </div>

            <div className="space-y-10">
              {/* Lead Full-Width 3D Plate */}
              {(() => {
                const lead = CASE_STUDIES[0];
                const isOpen = expandedCaseId === lead.id;
                return (
                  <article className="group">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedCaseId(isOpen ? null : lead.id)
                      }
                      aria-expanded={isOpen}
                      className="block w-full text-left"
                    >
                      <div className="overflow-hidden rounded-[12px] bg-[#191B19]">
                        <img
                          src={lead.image}
                          alt={lead.imageAlt}
                          referrerPolicy="no-referrer"
                          className={`w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] ${
                            isMobile ? 'aspect-[4/3]' : 'aspect-[16/9]'
                          }`}
                        />
                      </div>
                      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3">
                        <div className="flex items-baseline gap-3">
                          <span className="font-mono text-[12px] text-[#8B9189] tabular-nums">
                            {lead.index}.
                          </span>
                          <h3 className="text-[18px] font-medium tracking-[-0.02em] text-[#F4F3EF] transition-colors group-hover:text-[#A3DB6E]">
                            {lead.title}
                          </h3>
                        </div>
                        <div className="flex items-center gap-2 text-[12px] text-[#8B9189]">
                          <span>{lead.discipline}</span>
                          <span aria-hidden="true">·</span>
                          <span>{lead.location}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {lead.year}
                          </span>
                        </div>
                      </div>
                    </button>

                    {isOpen && (
                      <div className="mt-4 grid grid-cols-1 gap-6 border-t border-[#F4F3EF]/10 pt-4 text-[13px] sm:grid-cols-3">
                        <p className="leading-relaxed text-[#C6CAC4]">
                          {lead.summary}
                        </p>
                        <div>
                          <p className="text-[11px] text-[#8B9189]">Outcome</p>
                          <p className="mt-1 font-medium text-[#A3DB6E]">
                            {lead.outcome}
                          </p>
                        </div>
                        <div>
                          <p className="text-[11px] text-[#8B9189]">
                            Deliverables
                          </p>
                          <p className="mt-1 text-[#F4F3EF]">
                            {lead.deliverables}
                          </p>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })()}

              {/* Secondary Asymmetric 7 / 5 Split Plates */}
              <div
                className={`grid gap-8 ${
                  isMobile ? 'grid-cols-1' : 'grid-cols-12 items-start'
                }`}
              >
                {CASE_STUDIES.slice(1).map((study, idx) => {
                  const isOpen = expandedCaseId === study.id;
                  const spanClass = isMobile
                    ? ''
                    : idx === 0
                      ? 'col-span-7'
                      : 'col-span-5 pt-10';
                  return (
                    <article key={study.id} className={`group ${spanClass}`}>
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedCaseId(isOpen ? null : study.id)
                        }
                        aria-expanded={isOpen}
                        className="block w-full text-left"
                      >
                        <div className="overflow-hidden rounded-[12px] bg-[#191B19]">
                          <img
                            src={study.image}
                            alt={study.imageAlt}
                            referrerPolicy="no-referrer"
                            className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          />
                        </div>
                        <div className="mt-4 space-y-1">
                          <div className="flex items-baseline justify-between gap-2">
                            <div className="flex items-baseline gap-2.5">
                              <span className="font-mono text-[12px] text-[#8B9189] tabular-nums">
                                {study.index}.
                              </span>
                              <h3 className="text-[17px] font-medium tracking-[-0.02em] text-[#F4F3EF] transition-colors group-hover:text-[#A3DB6E]">
                                {study.title}
                              </h3>
                            </div>
                            <span className="font-mono text-[12px] text-[#8B9189] tabular-nums">
                              {study.year}
                            </span>
                          </div>
                          <p className="text-[12.5px] text-[#8B9189]">
                            {study.discipline} · {study.location}
                          </p>
                        </div>
                      </button>

                      {isOpen && (
                        <div className="mt-4 space-y-3 border-t border-[#F4F3EF]/10 pt-4 text-[13px]">
                          <p className="leading-relaxed text-[#C6CAC4]">
                            {study.summary}
                          </p>
                          <p className="font-medium text-[#A3DB6E]">
                            {study.outcome}
                          </p>
                          <p className="text-[12px] text-[#8B9189]">
                            {study.deliverables}
                          </p>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 3. PRACTICE & CAPABILITIES — Pure Hairline Editorial Rows */}
          <section
            ref={practiceSectionRef}
            className={`border-t border-[#F4F3EF]/10 bg-[#151715] ${
              isMobile ? 'px-5 py-14' : 'px-10 py-20'
            }`}
          >
            <div
              className={`grid gap-10 ${
                isMobile ? 'grid-cols-1' : 'grid-cols-12'
              }`}
            >
              <div className={isMobile ? '' : 'col-span-4'}>
                <h2 className="text-[28px] font-light tracking-[-0.03em] text-[#F4F3EF]">
                  Practice
                </h2>
                <p className="mt-3 text-[14px] leading-[1.6] text-[#8B9189]">
                  Turning physical research into calm 3D digital flagships.
                </p>
              </div>

              <div
                className={`divide-y divide-[#F4F3EF]/10 border-t border-b border-[#F4F3EF]/10 ${
                  isMobile ? '' : 'col-span-8'
                }`}
              >
                {CAPABILITIES.map((cap) => {
                  const active = activeCapability === cap.num;
                  return (
                    <button
                      key={cap.num}
                      type="button"
                      onClick={() => setActiveCapability(cap.num)}
                      className="flex w-full flex-col gap-2 py-5 text-left transition-colors hover:bg-[#F4F3EF]/[0.02]"
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <div className="flex items-baseline gap-4">
                          <span className="font-mono text-[12px] text-[#6EA83C] tabular-nums">
                            {cap.num}
                          </span>
                          <span className="text-[16px] font-medium tracking-[-0.015em] text-[#F4F3EF]">
                            {cap.title}
                          </span>
                        </div>
                        <ArrowUpRight
                          className={`h-4 w-4 shrink-0 transition-transform ${
                            active
                              ? 'rotate-45 text-[#A3DB6E]'
                              : 'text-[#8B9189]'
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                      {active && (
                        <p className="pl-9 text-[13.5px] leading-[1.6] text-[#C6CAC4]">
                          {cap.detail}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 4. MINIMALIST VALIDATED STUDIO INQUIRY FOOTER */}
          <footer
            ref={contactSectionRef}
            className={`border-t border-[#F4F3EF]/10 bg-[#111312] ${
              isMobile ? 'px-5 py-14' : 'px-10 py-16'
            }`}
          >
            <div
              className={`grid gap-10 ${
                isMobile ? 'grid-cols-1' : 'grid-cols-12 items-start'
              }`}
            >
              <div className={isMobile ? '' : 'col-span-5'}>
                <h2 className="text-[28px] font-light tracking-[-0.03em] text-[#F4F3EF]">
                  Commission a flagship.
                </h2>
                <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#8B9189]">
                  Two partner openings for Autumn 2026.
                </p>
              </div>

              <div className={isMobile ? '' : 'col-span-7'}>
                {submitted ? (
                  <div className="flex items-start gap-3 border border-[#6EA83C]/40 bg-[#191D18] p-5 rounded-[10px]">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#A3DB6E]"
                      aria-hidden="true"
                    />
                    <div className="space-y-1 text-[13px]">
                      <p className="font-medium text-[#F4F3EF]">
                        Inquiry received
                      </p>
                      <p className="text-[#C6CAC4]">
                        Thank you. Our partners in Zurich will reply to{' '}
                        <span className="text-[#F4F3EF]">{email}</span> within
                        two business days.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setEmail('');
                          setBrief('');
                        }}
                        className="mt-2 inline-block text-[12px] text-[#A3DB6E] underline underline-offset-4"
                      >
                        Send another inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmitInquiry}
                    noValidate
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="terrava-email"
                          className="block text-[12px] text-[#8B9189]"
                        >
                          Work email
                        </label>
                        <input
                          id="terrava-email"
                          type="email"
                          maxLength={120}
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@company.com"
                          className="mt-1.5 h-10 w-full border-b border-[#F4F3EF]/25 bg-transparent text-[13.5px] text-[#F4F3EF] placeholder:text-[#636862] focus:border-[#A3DB6E] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="terrava-brief"
                          className="block text-[12px] text-[#8B9189]"
                        >
                          Project scope
                        </label>
                        <input
                          id="terrava-brief"
                          type="text"
                          maxLength={240}
                          value={brief}
                          onChange={(e) => setBrief(e.target.value)}
                          placeholder="3D product launch, autumn timeline"
                          className="mt-1.5 h-10 w-full border-b border-[#F4F3EF]/25 bg-transparent text-[13.5px] text-[#F4F3EF] placeholder:text-[#636862] focus:border-[#A3DB6E] focus:outline-none"
                        />
                      </div>
                    </div>

                    {formError && (
                      <p
                        role="alert"
                        className="text-[12px] text-[#F87171]"
                      >
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="inline-flex h-10 items-center gap-2 rounded-full bg-[#F4F3EF] px-5 text-[13px] font-medium text-[#111312] transition-colors hover:bg-[#A3DB6E]"
                    >
                      <span>Send Inquiry</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </form>
                )}
              </div>
            </div>

            <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#F4F3EF]/10 pt-6 text-[12px] text-[#8B9189]">
              <span>terrava studio</span>
              <span>Zurich · Copenhagen</span>
              <span>© 2026</span>
            </div>
          </footer>
        </>
      )}
    </div>
  );
};
