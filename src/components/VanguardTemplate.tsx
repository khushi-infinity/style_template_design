import React, { useState } from 'react';
import { ArrowUpRight, Award, Check, Crown } from 'lucide-react';
import heroRender from '../assets/images/vanguard_hero_3d_1796986879367.jpg';
import astraHouseImg from '../assets/images/vanguard_astra_house_1796986881747.jpg';
import neonDistrictImg from '../assets/images/vanguard_neon_district_1796986882910.jpg';
import form07Img from '../assets/images/vanguard_form_07_1796986881351.jpg';

interface VanguardTemplateProps {
  isFull: boolean;
  isMobile?: boolean;
}

interface CaseStudy {
  id: string;
  title: string;
  discipline: string;
  year: string;
  image: string;
  aspectClass: string;
  summary: string;
  deliverables: string;
  impact: string;
}

const SELECTED_PROJECTS: CaseStudy[] = [
  {
    id: 'astra-house',
    title: 'ASTRA HOUSE',
    discipline: 'HOSPITALITY / IDENTITY',
    year: '2026',
    image: astraHouseImg,
    aspectClass: 'aspect-[4/3]',
    summary:
      'Architectural rebrand and kinetic flagship web experience for a private brutalist members sanctuary.',
    deliverables: 'Brand architecture, spatial wayfinding, WebGL booking system',
    impact: '+210% direct suite reservations in opening quarter',
  },
  {
    id: 'neon-district',
    title: 'NEON DISTRICT',
    discipline: 'CULTURE / DIGITAL',
    year: '2025',
    image: neonDistrictImg,
    aspectClass: 'aspect-[4/3]',
    summary:
      'Interactive nocturnal sound-and-architecture festival platform spanning Tokyo, Seoul, and Berlin.',
    deliverables: 'Motion identity, live ticketing platform, 3D venue guide',
    impact: '48,000 passes sold out in 14 hours',
  },
  {
    id: 'form-no-07',
    title: 'FORM NO. 07',
    discipline: 'FASHION / CAMPAIGN',
    year: '2025',
    image: form07Img,
    aspectClass: 'aspect-[3/4]',
    summary:
      'Monochrome runway lookbook and sculptural e-commerce launch for an independent Milan tailoring house.',
    deliverables: 'Campaign direction, editorial film, headless commerce',
    impact: '3.4x editorial session depth across launch week',
  },
];

const HERO_METRICS = [
  { value: '250+', label: 'BRANDS TRANSFORMED' },
  { value: '95%', label: 'CLIENT RETENTION' },
  { value: '10+', label: 'YEARS IN THE GAME' },
];

const STUDIO_METRICS = [
  { value: '18+', label: 'MARKETS REACHED' },
  { value: '42', label: 'BRANDS LAUNCHED' },
  { value: '11', label: 'GLOBAL AWARDS' },
];

const PRINCIPLES = [
  {
    num: '01',
    title: 'RADICAL CLARITY',
    detail: 'Strip away committee compromises until only an unmistakable brand signal remains.',
  },
  {
    num: '02',
    title: 'CULTURAL INSTINCT',
    detail: 'Build worlds that earn attention organically instead of renting it with noise.',
  },
  {
    num: '03',
    title: 'RELENTLESS CRAFT',
    detail: 'Obsess over kinetic timing, typographic tension, and every single pixel on screen.',
  },
];

const OFFERINGS = [
  {
    num: '01',
    title: 'BRAND STRATEGY',
    description:
      'Positioning, naming, verbal identity, and a fearless plan for relevance.',
  },
  {
    num: '02',
    title: 'VISUAL IDENTITY',
    description:
      'Distinctive systems built to command attention in every environment.',
  },
  {
    num: '03',
    title: 'DIGITAL EXPERIENCES',
    description:
      'Websites and products where clarity, culture, and conversion move together.',
  },
  {
    num: '04',
    title: 'CAMPAIGN DIRECTION',
    description:
      'Ideas, art direction, and launch worlds that turn moments into momentum.',
  },
];

export const VanguardTemplate: React.FC<VanguardTemplateProps> = ({
  isFull,
  isMobile = false,
}) => {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [activePrinciple, setActivePrinciple] = useState<string>('01');
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [briefNote, setBriefNote] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleHeroMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!isFull || isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 16, y: ny * 10 });
  };

  const scrollToSection = (sectionId: string) => {
    if (!isFull) return;
    const target = document.getElementById(sectionId);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleBriefSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = senderEmail.trim();
    const cleanName = senderName.trim();
    if (!cleanName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setFormError('Enter your name and a valid work email.');
      return;
    }
    setFormError(null);
    setSubmitted(true);
  };

  return (
    <div
      id="vanguard-top"
      className="w-full overflow-x-hidden bg-[#050505] font-sans text-[#FFFFFF] antialiased selection:bg-[#C81927] selection:text-white"
    >
      {/* Full-Bleed Crimson 3D Hero Stage (Literal Recordmee Bold Studio / Vanguard) */}
      <section
        onMouseMove={handleHeroMove}
        onMouseLeave={() => setParallax({ x: 0, y: 0 })}
        className={`relative overflow-hidden bg-[#8D0F19] ${
          isFull
            ? isMobile
              ? 'min-h-[620px]'
              : 'min-h-[640px]'
            : 'min-h-[654px]'
        }`}
      >
        {/* Crimson Studio Backdrop & Full-Bleed 3D Guardians */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 64% 42%, #C91D2A 0%, #8E0F19 46%, #3A050A 84%, #1A0305 100%)',
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 transition-transform duration-300 ease-out"
          style={{
            transform: `translate3d(${parallax.x}px, ${parallax.y + 18}px, 0) scale(1.03)`,
          }}
        >
          <img
            src={heroRender}
            alt="Sculptural 3D armored vanguard guardians perched on a matte black obsidian plinth under crimson studio lighting"
            className={`h-full w-full object-cover ${
              isMobile ? 'object-[74%_top] opacity-70' : 'object-[68%_top]'
            }`}
          />
        </div>

        {/* Contrast Vignette on Left for Razor-Crisp Typography */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: isMobile
              ? 'linear-gradient(180deg, rgba(24,3,6,0.72) 0%, rgba(122,12,21,0.58) 55%, rgba(16,2,4,0.92) 100%)'
              : 'linear-gradient(90deg, rgba(46,5,10,0.86) 0%, rgba(126,14,24,0.46) 44%, rgba(126,14,24,0.06) 72%, rgba(18,2,4,0.34) 100%)',
          }}
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
          style={{
            background:
              'linear-gradient(to top, rgba(10,2,3,0.92) 0%, rgba(10,2,3,0.45) 55%, transparent 100%)',
          }}
        />

        {/* Top Navigation Bar */}
        <header
          className={`relative z-10 flex items-center justify-between ${
            isMobile ? 'px-5 pt-5' : 'px-10 pt-6'
          }`}
        >
          {isFull ? (
            <button
              type="button"
              onClick={() => scrollToSection('vanguard-top')}
              className="font-condensed text-[24px] tracking-[0.04em] text-white uppercase"
            >
              VANGUARD
            </button>
          ) : (
            <span className="font-condensed text-[24px] tracking-[0.04em] text-white uppercase">
              VANGUARD
            </span>
          )}

          {!isMobile && (
            <nav
              aria-label="Vanguard navigation"
              className="flex items-center gap-8 text-[11px] font-medium tracking-[0.2em] text-white/80 uppercase"
            >
              {(
                [
                  { label: 'PROJECTS', id: 'vanguard-projects' },
                  { label: 'STUDIO', id: 'vanguard-studio' },
                  { label: 'OFFERINGS', id: 'vanguard-offerings' },
                  { label: 'INQUIRE', id: 'vanguard-inquire' },
                ] as const
              ).map((navItem) =>
                isFull ? (
                  <button
                    key={navItem.id}
                    type="button"
                    onClick={() => scrollToSection(navItem.id)}
                    className="transition-colors hover:text-white"
                  >
                    {navItem.label}
                  </button>
                ) : (
                  <span key={navItem.id}>{navItem.label}</span>
                )
              )}
            </nav>
          )}

          {isFull ? (
            <button
              type="button"
              onClick={() => scrollToSection('vanguard-inquire')}
              className="inline-flex items-center gap-2 border border-white/35 bg-black/25 px-4 py-2 text-[10px] font-semibold tracking-[0.18em] text-white uppercase backdrop-blur-xs transition-colors hover:bg-white hover:text-[#050505]"
            >
              <span>GET IN TOUCH</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : (
            <span className="inline-flex items-center gap-2 border border-white/35 bg-black/25 px-4 py-2 text-[10px] font-semibold tracking-[0.18em] text-white uppercase">
              <span>GET IN TOUCH</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          )}
        </header>

        {/* Hero Left Editorial Stack */}
        <div
          className={`relative z-10 flex flex-col justify-between ${
            isMobile
              ? 'min-h-[540px] px-5 pt-10 pb-8'
              : 'min-h-[578px] px-10 pt-14 pb-9'
          }`}
        >
          <div className="max-w-[500px]">
            <p className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.24em] text-white/80 uppercase">
              <Crown className="h-3.5 w-3.5 text-white/90" aria-hidden="true" />
              <span>WORLD-CLASS DIGITAL COLLECTIVE</span>
            </p>

            <h1
              className={`mt-4 font-condensed uppercase text-white leading-[0.89] tracking-[0.005em] ${
                isMobile ? 'text-[66px]' : 'text-[92px]'
              }`}
            >
              <span className="block">DESIGN.</span>
              <span className="block">DISRUPT.</span>
              <span className="block">CONQUER.</span>
            </h1>

            <p className="mt-5 max-w-[330px] text-[14px] leading-relaxed text-white/78">
              We build fierce brand identities that don&apos;t just turn heads
              — <strong className="font-semibold text-white">they lead.</strong>
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              {isFull ? (
                <button
                  type="button"
                  onClick={() => scrollToSection('vanguard-projects')}
                  className="inline-flex h-10 items-center gap-2 bg-[#090909] px-5 text-[11px] font-semibold tracking-[0.18em] text-white uppercase transition-colors hover:bg-white hover:text-[#090909]"
                >
                  <span>SEE OUR WORK</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : (
                <span className="inline-flex h-10 items-center gap-2 bg-[#090909] px-5 text-[11px] font-semibold tracking-[0.18em] text-white uppercase">
                  <span>SEE OUR WORK</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              )}

              <div className="inline-flex items-center gap-2 text-[10px] font-medium tracking-[0.14em] text-white/75 uppercase">
                <Award className="h-4 w-4 text-white/85" aria-hidden="true" />
                <span className="leading-tight">
                  TOP RATED
                  <br />
                  DIGITAL STUDIO
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Metrics Bar (Literal Recordmee Bold Studio Lockup) */}
          <div
            className={`mt-10 flex flex-wrap items-end gap-x-10 gap-y-4 border-t border-white/15 pt-5 ${
              isMobile ? 'max-w-full' : 'max-w-[490px]'
            }`}
          >
            {HERO_METRICS.map((metric) => (
              <div key={metric.label}>
                <p className="font-condensed text-[28px] leading-none tracking-[0.02em] text-white tabular-nums">
                  {metric.value}
                </p>
                <p className="mt-1 text-[9px] font-medium tracking-[0.16em] text-white/65 uppercase">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Lookbook Sections (Visible Inside Interactive Preview Modal) */}
      {isFull && (
        <>
          {/* 01 / Selected Work */}
          <section
            id="vanguard-projects"
            className={`border-t border-white/10 bg-[#050505] ${
              isMobile ? 'px-5 py-14' : 'px-10 py-20'
            }`}
          >
            <div
              className={`grid gap-8 ${
                isMobile ? 'grid-cols-1' : 'grid-cols-12 items-start'
              }`}
            >
              <div className={isMobile ? '' : 'col-span-4'}>
                <p className="font-mono text-[11px] tracking-[0.18em] text-[#8E9092] uppercase">
                  01 / SELECTED WORK
                </p>
              </div>
              <div className={isMobile ? '' : 'col-span-8'}>
                <h2
                  className={`font-condensed uppercase text-white leading-[0.92] tracking-[0.01em] ${
                    isMobile ? 'text-[44px]' : 'text-[68px]'
                  }`}
                >
                  PROJECTS BUILT
                  <br />
                  TO MOVE CULTURE.
                </h2>
                <p className="mt-4 max-w-[440px] text-[14px] leading-relaxed text-[#A1A3A6]">
                  Identity, digital, and campaign worlds for ambitious brands
                  ready to become impossible to ignore.
                </p>
              </div>
            </div>

            {/* Staggered Monochrome Case Plates */}
            <div
              className={`mt-12 grid gap-8 ${
                isMobile ? 'grid-cols-1' : 'grid-cols-2'
              }`}
            >
              {SELECTED_PROJECTS.slice(0, 2).map((project) => {
                const isExpanded = activeProjectId === project.id;
                return (
                  <article key={project.id} className="group">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveProjectId(isExpanded ? null : project.id)
                      }
                      aria-expanded={isExpanded}
                      className="block w-full text-left"
                    >
                      <div
                        className={`relative overflow-hidden bg-[#121212] ${project.aspectClass}`}
                      >
                        <img
                          src={project.image}
                          alt={`${project.title} monochrome showcase`}
                          className="h-full w-full object-cover grayscale transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                        <span className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/35 bg-black/50 text-white backdrop-blur-xs transition-colors group-hover:border-[#C81927] group-hover:bg-[#C81927]">
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>

                      <div className="mt-4 flex items-end justify-between border-b border-white/15 pb-3.5">
                        <div>
                          <h3 className="font-condensed text-[28px] leading-none tracking-[0.02em] text-white uppercase">
                            {project.title}
                          </h3>
                          <p className="mt-1.5 font-mono text-[10px] tracking-[0.16em] text-[#8E9092] uppercase">
                            {project.discipline}
                          </p>
                        </div>
                        <span className="font-mono text-[11px] tabular-nums text-[#8E9092]">
                          {project.year}
                        </span>
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="mt-3 space-y-2 border-l-2 border-[#C81927] pl-4 text-xs text-[#C7C9CC]">
                        <p className="leading-relaxed">{project.summary}</p>
                        <p className="font-mono text-[11px] text-[#8E9092]">
                          Scope: {project.deliverables}
                        </p>
                        <p className="font-mono text-[11px] font-medium text-[#F05560]">
                          Outcome: {project.impact}
                        </p>
                      </div>
                    )}
                  </article>
                );
              })}

              {/* Third Staggered Right Editorial Plate (Form No. 07) */}
              {(() => {
                const project = SELECTED_PROJECTS[2];
                const isExpanded = activeProjectId === project.id;
                return (
                  <article
                    key={project.id}
                    className={`group ${isMobile ? '' : 'col-start-2'}`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setActiveProjectId(isExpanded ? null : project.id)
                      }
                      aria-expanded={isExpanded}
                      className="block w-full text-left"
                    >
                      <div
                        className={`relative overflow-hidden bg-[#121212] ${project.aspectClass}`}
                      >
                        <img
                          src={project.image}
                          alt={`${project.title} monochrome fashion campaign`}
                          className="h-full w-full object-cover grayscale transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                        <span className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/35 bg-black/50 text-white backdrop-blur-xs transition-colors group-hover:border-[#C81927] group-hover:bg-[#C81927]">
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>

                      <div className="mt-4 flex items-end justify-between border-b border-white/15 pb-3.5">
                        <div>
                          <h3 className="font-condensed text-[28px] leading-none tracking-[0.02em] text-white uppercase">
                            {project.title}
                          </h3>
                          <p className="mt-1.5 font-mono text-[10px] tracking-[0.16em] text-[#8E9092] uppercase">
                            {project.discipline}
                          </p>
                        </div>
                        <span className="font-mono text-[11px] tabular-nums text-[#8E9092]">
                          {project.year}
                        </span>
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="mt-3 space-y-2 border-l-2 border-[#C81927] pl-4 text-xs text-[#C7C9CC]">
                        <p className="leading-relaxed">{project.summary}</p>
                        <p className="font-mono text-[11px] text-[#8E9092]">
                          Scope: {project.deliverables}
                        </p>
                        <p className="font-mono text-[11px] font-medium text-[#F05560]">
                          Outcome: {project.impact}
                        </p>
                      </div>
                    )}
                  </article>
                );
              })()}
            </div>
          </section>

          {/* 02 / The Studio */}
          <section
            id="vanguard-studio"
            className={`border-t border-white/10 bg-[#0A0A0A] ${
              isMobile ? 'px-5 py-14' : 'px-10 py-20'
            }`}
          >
            <div
              className={`grid gap-8 ${
                isMobile ? 'grid-cols-1' : 'grid-cols-12 items-start'
              }`}
            >
              <div className={isMobile ? '' : 'col-span-4'}>
                <p className="font-mono text-[11px] tracking-[0.18em] text-[#8E9092] uppercase">
                  02 / THE STUDIO
                </p>
              </div>
              <div className={isMobile ? '' : 'col-span-8'}>
                <h2
                  className={`font-condensed uppercase text-white leading-[0.92] tracking-[0.01em] ${
                    isMobile ? 'text-[44px]' : 'text-[64px]'
                  }`}
                >
                  SMALL TEAM.
                  <br />
                  OUTSIZED IMPACT.
                </h2>
                <p className="mt-4 max-w-[520px] text-[14px] leading-relaxed text-[#A1A3A6]">
                  Vanguard is an independent creative studio for founders and
                  teams shaping what comes next. We combine sharp strategy with
                  expressive design to build brands with gravity.
                </p>

                <div className="mt-10 grid grid-cols-3 gap-6 border-y border-white/12 py-6">
                  {STUDIO_METRICS.map((item) => (
                    <div key={item.label}>
                      <p className="font-condensed text-[42px] leading-none text-white tabular-nums">
                        {item.value}
                      </p>
                      <p className="mt-1.5 font-mono text-[10px] tracking-[0.14em] text-[#8E9092] uppercase">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Manifesto Pillars */}
                <div className="mt-10">
                  <p className="font-condensed text-[24px] tracking-[0.02em] text-[#E62837] uppercase">
                    WE REJECT THE EXPECTED.
                  </p>
                  <div className="mt-4 divide-y divide-white/12 border-t border-white/12">
                    {PRINCIPLES.map((pillar) => {
                      const active = activePrinciple === pillar.num;
                      return (
                        <button
                          key={pillar.num}
                          type="button"
                          onClick={() => setActivePrinciple(pillar.num)}
                          aria-expanded={active}
                          className="block w-full py-4 text-left transition-colors hover:bg-white/[0.02]"
                        >
                          <div className="flex items-center justify-between gap-4">
                            <span
                              className={`font-condensed text-[22px] tracking-[0.02em] uppercase transition-colors ${
                                active ? 'text-white' : 'text-white/65'
                              }`}
                            >
                              {pillar.title}
                            </span>
                            <span className="font-mono text-xs text-[#E62837] tabular-nums">
                              {pillar.num}
                            </span>
                          </div>
                          {active && (
                            <p className="mt-2 max-w-[460px] text-xs leading-relaxed text-[#A1A3A6]">
                              {pillar.detail}
                            </p>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 03 / What We Do */}
          <section
            id="vanguard-offerings"
            className={`border-t border-white/10 bg-[#050505] ${
              isMobile ? 'px-5 py-14' : 'px-10 py-20'
            }`}
          >
            <div
              className={`grid gap-8 ${
                isMobile ? 'grid-cols-1' : 'grid-cols-12 items-start'
              }`}
            >
              <div className={isMobile ? '' : 'col-span-4'}>
                <p className="font-mono text-[11px] tracking-[0.18em] text-[#8E9092] uppercase">
                  03 / WHAT WE DO
                </p>
              </div>
              <div className={isMobile ? '' : 'col-span-8'}>
                <h2
                  className={`font-condensed uppercase text-white leading-[0.92] tracking-[0.01em] ${
                    isMobile ? 'text-[44px]' : 'text-[64px]'
                  }`}
                >
                  FROM FIRST THOUGHT
                  <br />
                  TO FULL FORCE.
                </h2>
                <p className="mt-4 max-w-[480px] text-[14px] leading-relaxed text-[#A1A3A6]">
                  One integrated studio. Every discipline needed to turn a bold
                  proposition into a living, breathing brand.
                </p>

                <div className="mt-10 divide-y divide-white/12 border-y border-white/12">
                  {OFFERINGS.map((offering) => (
                    <div
                      key={offering.num}
                      className="group grid grid-cols-12 items-baseline gap-4 py-5 transition-colors hover:bg-[#B41522]/12"
                    >
                      <span className="col-span-2 font-mono text-xs text-[#E62837] tabular-nums">
                        {offering.num}
                      </span>
                      <div className="col-span-10 sm:col-span-4">
                        <h3 className="font-condensed text-[24px] leading-none tracking-[0.02em] text-white uppercase">
                          {offering.title}
                        </h3>
                      </div>
                      <p className="col-span-10 col-start-3 text-xs leading-relaxed text-[#A1A3A6] sm:col-span-6 sm:col-start-auto">
                        {offering.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 04 / Start Something */}
          <footer
            id="vanguard-inquire"
            className={`border-t border-[#C81927]/40 bg-[#120406] ${
              isMobile ? 'px-5 pt-14 pb-10' : 'px-10 pt-20 pb-12'
            }`}
          >
            <div
              className={`grid gap-10 ${
                isMobile ? 'grid-cols-1' : 'grid-cols-12 items-start'
              }`}
            >
              <div className={isMobile ? '' : 'col-span-5'}>
                <p className="font-mono text-[11px] tracking-[0.18em] text-[#F05560] uppercase">
                  04 / START SOMETHING
                </p>
                <h2
                  className={`mt-3 font-condensed uppercase text-white leading-[0.9] ${
                    isMobile ? 'text-[50px]' : 'text-[72px]'
                  }`}
                >
                  READY TO LEAD?
                </h2>
                <p className="mt-4 max-w-[360px] text-[14px] leading-relaxed text-white/70">
                  Tell us what you are building, breaking, or becoming. We will
                  bring the strategy, energy, and craft to move it forward.
                </p>
                <p className="mt-6 font-mono text-xs tracking-[0.14em] text-white uppercase">
                  HELLO@VANGUARDSTUDIO.PRO
                </p>
              </div>

              <div className={isMobile ? '' : 'col-span-7'}>
                {submitted ? (
                  <div className="border border-[#C81927]/45 bg-[#1B0609] p-6">
                    <div className="inline-flex items-center gap-2 font-mono text-xs uppercase text-[#F05560]">
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Brief Received</span>
                    </div>
                    <p className="mt-2 text-sm text-white/85">
                      Thanks, {senderName.trim()}. Vanguard partners review new
                      inquiries within 24 hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setSenderName('');
                        setSenderEmail('');
                        setBriefNote('');
                      }}
                      className="mt-4 border border-white/25 px-4 py-2 text-[11px] font-semibold tracking-[0.16em] text-white uppercase hover:bg-white hover:text-[#050505]"
                    >
                      Send another brief
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleBriefSubmit}
                    noValidate
                    className="space-y-4 border border-white/12 bg-black/45 p-6"
                  >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="vanguard-name"
                          className="block font-mono text-[10px] tracking-[0.16em] text-white/60 uppercase"
                        >
                          Name
                        </label>
                        <input
                          id="vanguard-name"
                          type="text"
                          value={senderName}
                          onChange={(e) => setSenderName(e.target.value)}
                          placeholder="Alex Rivera"
                          className="mt-1.5 h-10 w-full border border-white/15 bg-black/50 px-3 text-xs text-white placeholder:text-white/35 focus:border-[#E62837] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="vanguard-email"
                          className="block font-mono text-[10px] tracking-[0.16em] text-white/60 uppercase"
                        >
                          Work Email
                        </label>
                        <input
                          id="vanguard-email"
                          type="email"
                          value={senderEmail}
                          onChange={(e) => setSenderEmail(e.target.value)}
                          placeholder="alex@company.com"
                          className="mt-1.5 h-10 w-full border border-white/15 bg-black/50 px-3 text-xs text-white placeholder:text-white/35 focus:border-[#E62837] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="vanguard-brief"
                        className="block font-mono text-[10px] tracking-[0.16em] text-white/60 uppercase"
                      >
                        Project Scope
                      </label>
                      <textarea
                        id="vanguard-brief"
                        rows={3}
                        value={briefNote}
                        onChange={(e) => setBriefNote(e.target.value)}
                        placeholder="Brand identity, launch campaign, or interactive 3D flagship..."
                        className="mt-1.5 w-full resize-none border border-white/15 bg-black/50 p-3 text-xs text-white placeholder:text-white/35 focus:border-[#E62837] focus:outline-none"
                      />
                    </div>

                    {formError && (
                      <p role="alert" className="text-xs text-[#FF6B74]">
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="inline-flex h-10 items-center gap-2 bg-[#C81927] px-6 text-[11px] font-semibold tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#E62837]"
                    >
                      <span>INITIATE BRIEF</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </form>
                )}
              </div>
            </div>

            <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6 font-mono text-[10px] tracking-[0.16em] text-white/55 uppercase">
              <span className="font-condensed text-[18px] tracking-[0.04em] text-white">
                VANGUARD
              </span>
              <div className="flex flex-wrap items-center gap-6">
                <span>PROJECTS</span>
                <span>STUDIO</span>
                <span>OFFERINGS</span>
                <span>INQUIRE</span>
              </div>
              <span>VANGUARDSTUDIO.PRO</span>
            </div>
          </footer>
        </>
      )}
    </div>
  );
};
