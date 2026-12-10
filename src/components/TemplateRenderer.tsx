import React, { useEffect, useRef, useState } from 'react';
import { WebsiteTemplate } from '../types/template';

interface TemplateRendererProps {
  variant: WebsiteTemplate['templateVariant'];
  mode: 'thumbnail' | 'full';
  viewport?: 'desktop' | 'mobile';
}

export const TemplateRenderer: React.FC<TemplateRendererProps> = ({
  variant,
  mode,
  viewport = 'desktop',
}) => {
  const isFull = mode === 'full';
  const isMobile = isFull && viewport === 'mobile';
  const thumbRef = useRef<HTMLDivElement | null>(null);
  const [thumbScale, setThumbScale] = useState<number>(0.34);

  useEffect(() => {
    if (mode !== 'thumbnail') return;
    const node = thumbRef.current;
    if (!node) return;
    const updateScale = () => {
      const width = node.getBoundingClientRect().width;
      if (width > 0) {
        setThumbScale(width / 1040);
      }
    };
    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(node);
    return () => observer.disconnect();
  }, [mode]);

  // Interactive states used in full preview mode
  const [billing, setBilling] = useState<'monthly' | 'annual'>('annual');
  const [expandedWork, setExpandedWork] = useState<number>(0);
  const [bagCount, setBagCount] = useState<number>(1);
  const [lastAdded, setLastAdded] = useState<string>('');
  const [scopeTab, setScopeTab] = useState<'brand' | 'web' | 'system'>('web');
  const [savedEssays, setSavedEssays] = useState<string[]>(['restraint']);
  const [menuTab, setMenuTab] = useState<'tasting' | 'pairing'>('tasting');
  const [guestCount, setGuestCount] = useState<number>(2);
  const [seatingTime, setSeatingTime] = useState<string>('20:30');
  const [reservationConfirmed, setReservationConfirmed] = useState<boolean>(false);
  const [motionTrack, setMotionTrack] = useState<'motion' | 'webgl' | 'brand'>('motion');
  const [solsticeCase, setSolsticeCase] = useState<number>(0);
  // Experimental template interactive states
  const [activeOsApp, setActiveOsApp] = useState<'readme' | 'synth' | 'credits'>('readme');
  const [beatSteps, setBeatSteps] = useState<boolean[]>([
    true, false, true, false, true, true, false, true,
  ]);
  const [synthPatch, setSynthPatch] = useState<'sub' | 'acid' | 'glitch'>('acid');
  const [orbitPhase, setOrbitPhase] = useState<'ascent' | 'leo' | 'lunar'>('leo');
  const [capsuleIdx, setCapsuleIdx] = useState<number>(0);

  const toggleBeatStep = (idx: number) => {
    setBeatSteps((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const toggleEssay = (id: string) => {
    setSavedEssays((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const renderContent = () => {
    if (variant === 'vespera-saas') {
      const prices =
        billing === 'annual'
          ? { starter: '$29', team: '$99', enterprise: 'Custom' }
          : { starter: '$39', team: '$129', enterprise: 'Custom' };

      return (
        <div
          className="min-h-full w-full text-[#F4F5F7]"
          style={{
            background:
              'radial-gradient(circle at 50% 0%, rgba(56, 189, 248, 0.1) 0%, transparent 45%), #0B0C0F',
            fontFamily: '"Plus Jakarta Sans", sans-serif',
          }}
        >
          {/* Top Navigation */}
          <div className="flex items-center justify-between border-b border-[#262934] px-6 py-4">
            <span className="text-sm font-semibold tracking-tight text-[#F4F5F7]">
              Vespera
            </span>
            {!isMobile && (
              <div className="flex items-center gap-6 text-xs text-[#94A3B8]">
                <span>Platform</span>
                <span>Benchmarks</span>
                <span>Pricing</span>
                <span>Docs</span>
              </div>
            )}
            <span className="rounded-lg bg-[#F4F5F7] px-3.5 py-1.5 text-xs font-semibold text-[#0B0C0F]">
              Start Building
            </span>
          </div>

          {/* Launch Hero */}
          <div className="mx-auto max-w-4xl px-6 py-10 text-center">
            <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#38BDF8]">
              Edge Inference Engine · v3.2
            </p>
            <h1
              className={`mx-auto mt-3 max-w-2xl font-semibold tracking-[-0.035em] leading-[1.05] text-[#F4F5F7] ${
                isMobile ? 'text-3xl' : 'text-5xl'
              }`}
            >
              Ship deterministic inference at edge speed.
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#94A3B8]">
              Zero-cold-start GPU clusters across 42 global regions with sub-15ms
              routing and predictable per-token billing.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <span className="rounded-lg bg-[#F4F5F7] px-5 py-2.5 text-xs font-semibold text-[#0B0C0F]">
                Deploy First Endpoint
              </span>
              <span className="rounded-lg border border-[#262934] bg-[#14161C] px-4 py-2.5 font-mono text-xs text-[#CBD5E1]">
                $ npx vespera init --edge
              </span>
            </div>

            {/* 3-Metric Proof Strip */}
            <div
              className={`mt-9 grid gap-4 border-y border-[#262934] py-5 text-left ${
                isMobile ? 'grid-cols-1' : 'grid-cols-3'
              }`}
            >
              <div>
                <p className="font-mono text-xl font-semibold tabular-nums text-[#F4F5F7]">
                  14.2 ms
                </p>
                <p className="mt-0.5 text-xs text-[#94A3B8]">
                  Global p95 time-to-first-token
                </p>
              </div>
              <div>
                <p className="font-mono text-xl font-semibold tabular-nums text-[#38BDF8]">
                  99.99%
                </p>
                <p className="mt-0.5 text-xs text-[#94A3B8]">
                  Multi-region failover SLA
                </p>
              </div>
              <div>
                <p className="font-mono text-xl font-semibold tabular-nums text-[#F4F5F7]">
                  42 Pops
                </p>
                <p className="mt-0.5 text-xs text-[#94A3B8]">
                  Hardware-isolated edge nodes
                </p>
              </div>
            </div>
          </div>

          {/* Bento Capabilities */}
          <div className="mx-auto max-w-4xl px-6 pb-10">
            <div
              className={`grid gap-4 ${
                isMobile ? 'grid-cols-1' : 'grid-cols-12'
              }`}
            >
              <div
                className={`rounded-xl border border-[#262934] bg-[#14161C] p-5 ${
                  isMobile ? '' : 'col-span-7'
                }`}
                style={{
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)',
                }}
              >
                <p className="text-xs font-semibold text-[#F4F5F7]">
                  Regional Latency Distribution
                </p>
                <p className="mt-1 text-xs text-[#94A3B8]">
                  Automatic nearest-POP routing without manual load balancers.
                </p>
                <div className="mt-4 space-y-2.5 font-mono text-[11px]">
                  {[
                    { region: 'fra-eu-01', ms: '11 ms', pct: '88%' },
                    { region: 'iad-us-04', ms: '14 ms', pct: '76%' },
                    { region: 'sin-ap-02', ms: '18 ms', pct: '64%' },
                  ].map((row) => (
                    <div key={row.region} className="space-y-1">
                      <div className="flex justify-between text-[#CBD5E1]">
                        <span>{row.region}</span>
                        <span className="tabular-nums text-[#38BDF8]">{row.ms}</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-[#0B0C0F]">
                        <div
                          className="h-full rounded-full bg-[#38BDF8]"
                          style={{ width: row.pct }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className={`flex flex-col justify-between rounded-xl border border-[#262934] bg-[#14161C] p-5 ${
                  isMobile ? '' : 'col-span-5'
                }`}
                style={{
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)',
                }}
              >
                <div>
                  <p className="text-xs font-semibold text-[#F4F5F7]">
                    Zero-Retention Security
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
                    SOC 2 Type II, HIPAA BAA, and encrypted memory enclaves
                    enabled by default on every route.
                  </p>
                </div>
                <div className="mt-5 rounded-lg border border-[#262934] bg-[#0B0C0F] p-3 font-mono text-[11px] text-[#94A3B8]">
                  enclave: <span className="text-[#F4F5F7]">verified_sha256</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Pricing */}
          <div className="mx-auto max-w-4xl border-t border-[#262934] px-6 py-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold tracking-tight text-[#F4F5F7]">
                  Predictable infrastructure pricing
                </h2>
                <p className="mt-1 text-xs text-[#94A3B8]">
                  Scale from prototype to millions of requests without egress surprises.
                </p>
              </div>
              <div className="inline-flex rounded-lg border border-[#262934] bg-[#14161C] p-1 text-xs">
                {isFull ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setBilling('monthly')}
                      aria-pressed={billing === 'monthly'}
                      className={`rounded-md px-3 py-1 font-medium transition-colors ${
                        billing === 'monthly'
                          ? 'bg-[#F4F5F7] text-[#0B0C0F]'
                          : 'text-[#94A3B8] hover:text-[#F4F5F7]'
                      }`}
                    >
                      Monthly
                    </button>
                    <button
                      type="button"
                      onClick={() => setBilling('annual')}
                      aria-pressed={billing === 'annual'}
                      className={`rounded-md px-3 py-1 font-medium transition-colors ${
                        billing === 'annual'
                          ? 'bg-[#F4F5F7] text-[#0B0C0F]'
                          : 'text-[#94A3B8] hover:text-[#F4F5F7]'
                      }`}
                    >
                      Annual (-20%)
                    </button>
                  </>
                ) : (
                  <>
                    <span className="px-3 py-1 text-[#94A3B8]">Monthly</span>
                    <span className="rounded-md bg-[#F4F5F7] px-3 py-1 font-medium text-[#0B0C0F]">
                      Annual (-20%)
                    </span>
                  </>
                )}
              </div>
            </div>

            <div
              className={`mt-6 grid gap-4 ${
                isMobile ? 'grid-cols-1' : 'grid-cols-3'
              }`}
            >
              {[
                {
                  name: 'Starter',
                  price: prices.starter,
                  desc: '1M edge tokens / mo, 12 regions, CLI deploy.',
                  featured: false,
                },
                {
                  name: 'Team',
                  price: prices.team,
                  desc: '20M edge tokens / mo, all 42 regions, SOC 2 logs.',
                  featured: true,
                },
                {
                  name: 'Enterprise',
                  price: prices.enterprise,
                  desc: 'Dedicated GPU pools, custom SLA & VPC peering.',
                  featured: false,
                },
              ].map((tier) => (
                <div
                  key={tier.name}
                  className="flex flex-col justify-between rounded-xl border p-5"
                  style={{
                    backgroundColor: '#14161C',
                    borderColor: tier.featured ? '#38BDF8' : '#262934',
                  }}
                >
                  <div>
                    <p className="text-xs font-semibold text-[#F4F5F7]">
                      {tier.name}
                    </p>
                    <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-[#F4F5F7]">
                      {tier.price}
                      {tier.price !== 'Custom' && (
                        <span className="text-xs font-normal text-[#94A3B8]">
                          /mo
                        </span>
                      )}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                      {tier.desc}
                    </p>
                  </div>
                  <span
                    className={`mt-5 inline-block rounded-lg px-3 py-2 text-center text-xs font-semibold ${
                      tier.featured
                        ? 'bg-[#38BDF8] text-[#082F49]'
                        : 'border border-[#262934] bg-[#0B0C0F] text-[#F4F5F7]'
                    }`}
                  >
                    {tier.price === 'Custom' ? 'Contact Sales' : 'Choose Plan'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#262934] px-6 py-5 text-xs text-[#94A3B8]">
            <span className="font-semibold text-[#F4F5F7]">Vespera Cloud Inc.</span>
            <span>Status · Security · Documentation · MIT Template</span>
          </div>
        </div>
      );
    }

    if (variant === 'klara-folio') {
      const works = [
        {
          index: '01',
          client: 'Kunsthalle Zurich',
          discipline: 'Exhibition Web & Archive',
          year: '2026',
          brief:
            'Rebuilt the digital monograph and seasonal exhibition catalogue for 420k annual visitors with strict typographic clarity.',
          deliverables: 'Design System · Web Architecture · Print Spec',
        },
        {
          index: '02',
          client: 'Nordic Acoustic Lab',
          discipline: 'Brand Identity & Commerce',
          year: '2025',
          brief:
            'Minimal product storytelling platform for studio reference monitors built around stark orthographic schematics.',
          deliverables: 'Identity · Flagship Store · Art Direction',
        },
        {
          index: '03',
          client: 'Atelier Baukunst',
          discipline: 'Architectural Monograph',
          year: '2025',
          brief:
            'Chronological 18-year building archive organized by site coordinates, structural material, and daylight drawings.',
          deliverables: 'Editorial Direction · Interactive Index',
        },
        {
          index: '04',
          client: 'Veritas Press',
          discipline: 'Digital Publication',
          year: '2024',
          brief:
            'Long-form reading platform pairing Swiss grid discipline with distraction-free margin annotations.',
          deliverables: 'Typography · Editorial CMS Templates',
        },
      ];

      return (
        <div
          className="min-h-full w-full bg-[#FFFFFF] text-[#0A0A0A]"
          style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
        >
          {/* Minimal Nav */}
          <div className="flex items-center justify-between border-b border-[#E5E5E0] px-7 py-5">
            <span className="text-sm font-semibold tracking-tight">Klara Vogt</span>
            {!isMobile && (
              <div className="flex items-center gap-6 text-xs text-[#6E6E6A]">
                <span>Selected Index</span>
                <span>Practice</span>
                <span>Contact</span>
              </div>
            )}
            <span className="font-mono text-[11px] tabular-nums text-[#6E6E6A]">
              ZURICH · 2026
            </span>
          </div>

          {/* Monumental Hero */}
          <div className="mx-auto max-w-4xl px-7 py-10">
            <h1
              className={`font-semibold tracking-[-0.04em] leading-[0.98] text-[#0A0A0A] ${
                isMobile ? 'text-3xl' : 'text-[44px]'
              }`}
            >
              Independent director shaping brand systems &amp; digital
              architecture.
            </h1>
            <div
              className={`mt-7 grid gap-6 border-t border-[#E5E5E0] pt-5 ${
                isMobile ? 'grid-cols-1' : 'grid-cols-12'
              }`}
            >
              <p
                className={`text-sm leading-relaxed text-[#6E6E6A] ${
                  isMobile ? '' : 'col-span-7'
                }`}
              >
                Partnering with cultural institutions, architectural practices,
                and product teams across Europe to craft enduring interfaces.
              </p>
              <div
                className={`flex flex-col justify-between text-xs ${
                  isMobile ? '' : 'col-span-5 items-end text-right'
                }`}
              >
                <span className="font-mono text-[#0A0A0A]">
                  Booking Q2 2026 Commissions
                </span>
                <span className="mt-3 inline-block rounded bg-[#0A0A0A] px-4 py-2 font-medium text-white">
                  Request Dossier
                </span>
              </div>
            </div>
          </div>

          {/* Interactive Selected Works Index */}
          <div className="mx-auto max-w-4xl px-7 pb-10">
            <div className="flex items-center justify-between border-b border-[#0A0A0A] pb-2 text-[11px] font-mono uppercase tracking-wider text-[#6E6E6A]">
              <span>Selected Works (04)</span>
              <span>Click row to inspect brief</span>
            </div>

            <div className="divide-y divide-[#E5E5E0] border-b border-[#E5E5E0]">
              {works.map((work, idx) => {
                const open = expandedWork === idx;
                const rowHeader = (
                  <div className="flex w-full items-center justify-between gap-4 py-4 text-left">
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-xs tabular-nums text-[#6E6E6A]">
                        {work.index}
                      </span>
                      <span className="text-base font-semibold tracking-tight text-[#0A0A0A]">
                        {work.client}
                      </span>
                    </div>
                    <div className="flex items-center gap-6 text-xs text-[#6E6E6A]">
                      {!isMobile && <span>{work.discipline}</span>}
                      <span className="font-mono tabular-nums text-[#0A0A0A]">
                        {work.year}
                      </span>
                    </div>
                  </div>
                );

                return (
                  <div key={work.index}>
                    {isFull ? (
                      <button
                        type="button"
                        onClick={() => setExpandedWork(idx)}
                        aria-expanded={open}
                        className="w-full transition-colors hover:bg-[#F7F7F5] px-2 -mx-2"
                      >
                        {rowHeader}
                      </button>
                    ) : (
                      rowHeader
                    )}

                    {open && (
                      <div className="mb-4 grid gap-4 rounded bg-[#F7F7F5] p-4 sm:grid-cols-12">
                        <div className="sm:col-span-8">
                          <p className="text-xs leading-relaxed text-[#0A0A0A]">
                            {work.brief}
                          </p>
                          <p className="mt-2 font-mono text-[11px] text-[#6E6E6A]">
                            {work.deliverables}
                          </p>
                        </div>
                        <div className="flex items-center justify-center rounded border border-[#E5E5E0] bg-[#FFFFFF] p-3 sm:col-span-4">
                          <svg
                            viewBox="0 0 120 60"
                            className="h-12 w-full text-[#0A0A0A]"
                            aria-hidden="true"
                          >
                            <rect
                              x="4"
                              y="6"
                              width="44"
                              height="48"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.2"
                            />
                            <line
                              x1="58"
                              y1="14"
                              x2="114"
                              y2="14"
                              stroke="currentColor"
                              strokeWidth="1.5"
                            />
                            <line
                              x1="58"
                              y1="26"
                              x2="100"
                              y2="26"
                              stroke="#6E6E6A"
                              strokeWidth="1"
                            />
                            <line
                              x1="58"
                              y1="36"
                              x2="92"
                              y2="36"
                              stroke="#6E6E6A"
                              strokeWidth="1"
                            />
                          </svg>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Practice & Footer */}
          <div className="border-t border-[#E5E5E0] bg-[#F7F7F5] px-7 py-8">
            <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 text-xs">
              <div>
                <p className="font-semibold text-[#0A0A0A]">
                  hello@klaravogt.studio
                </p>
                <p className="mt-0.5 text-[#6E6E6A]">
                  Limmatquai 94, 8001 Zurich, Switzerland
                </p>
              </div>
              <span className="font-mono text-[#6E6E6A]">
                © 2026 Klara Vogt · CC-BY-4.0 Template
              </span>
            </div>
          </div>
        </div>
      );
    }

    if (variant === 'forma-commerce') {
      const products = [
        {
          id: 'stool',
          name: 'Plinth Stool 01',
          material: 'Honed Roman Travertine',
          dim: '36 × 36 × 44 cm',
          price: '€680',
        },
        {
          id: 'lamp',
          name: 'Arco Table Lamp',
          material: 'Brushed Bronze & Linen',
          dim: '28 × 28 × 41 cm',
          price: '€540',
        },
        {
          id: 'table',
          name: 'Monolith Side Table',
          material: 'Pietra Serena Stone',
          dim: '48 × 48 × 52 cm',
          price: '€1,120',
        },
      ];

      return (
        <div
          className="min-h-full w-full bg-[#F3EFE8] text-[#2A241E]"
          style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
        >
          {/* Showroom Nav */}
          <div className="flex items-center justify-between border-b border-[#DDD6C9] px-7 py-4">
            <span className="font-display text-lg font-medium tracking-tight">
              Forma Objects
            </span>
            {!isMobile && (
              <div className="flex items-center gap-6 text-xs text-[#73685B]">
                <span>Seating</span>
                <span>Lighting</span>
                <span>Stone Archive</span>
              </div>
            )}
            <span
              data-testid="forma-bag-counter"
              className="rounded-md border border-[#DDD6C9] bg-[#FCFBF8] px-3 py-1.5 font-mono text-xs font-medium tabular-nums text-[#2A241E]"
            >
              Bag ({bagCount})
            </span>
          </div>

          {/* Editorial Hero */}
          <div className="mx-auto max-w-4xl px-7 py-9">
            <div
              className={`grid items-stretch gap-6 ${
                isMobile ? 'grid-cols-1' : 'grid-cols-12'
              }`}
            >
              <div
                className={`flex flex-col justify-between py-2 ${
                  isMobile ? '' : 'col-span-7'
                }`}
              >
                <div>
                  <p className="text-[11px] tracking-[0.12em] uppercase text-[#8C5A3C]">
                    Edition IV · Milan Atelier
                  </p>
                  <h1
                    className={`mt-2.5 font-display font-medium leading-[1.06] tracking-tight text-[#2A241E] ${
                      isMobile ? 'text-3xl' : 'text-[42px]'
                    }`}
                  >
                    Sculpted in honed Roman travertine.
                  </h1>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-[#73685B]">
                    Small-batch architectural furniture cut from single quarry
                    blocks and hand-finished in our Lombardy workshop.
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-4">
                  <span className="rounded-md bg-[#2A241E] px-5 py-2.5 text-xs font-medium text-[#FCFBF8]">
                    Explore Edition IV
                  </span>
                  <span className="text-xs text-[#73685B]">
                    Lead time: 3–4 weeks
                  </span>
                </div>
              </div>

              <div
                className={`flex items-center justify-center rounded-md border border-[#DDD6C9] bg-[#FCFBF8] p-6 ${
                  isMobile ? 'h-40' : 'col-span-5'
                }`}
              >
                {/* Bespoke Architectural Travertine Arch & Plinth SVG */}
                <svg
                  viewBox="0 0 180 150"
                  className="h-36 w-full"
                  aria-hidden="true"
                >
                  <rect x="28" y="96" width="124" height="36" fill="#E6DFD3" stroke="#2A241E" strokeWidth="1.2" />
                  <path
                    d="M52 96 V58 C52 34 128 34 128 58 V96"
                    fill="#EFE9DF"
                    stroke="#2A241E"
                    strokeWidth="1.2"
                  />
                  <circle cx="90" cy="66" r="14" fill="#8C5A3C" opacity="0.88" />
                  <line x1="20" y1="132" x2="160" y2="132" stroke="#2A241E" strokeWidth="1" />
                </svg>
              </div>
            </div>
          </div>

          {/* Curated Collection Grid */}
          <div className="mx-auto max-w-4xl border-t border-[#DDD6C9] px-7 py-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-xl font-medium">
                Curated Collection
              </h2>
              {lastAdded ? (
                <span className="text-xs font-medium text-[#8C5A3C]">
                  Added {lastAdded} to bag
                </span>
              ) : (
                <span className="text-xs text-[#73685B]">
                  Numbered editions · Worldwide freight
                </span>
              )}
            </div>

            <div
              className={`mt-5 grid gap-4 ${
                isMobile ? 'grid-cols-1' : 'grid-cols-3'
              }`}
            >
              {products.map((item, idx) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-md border border-[#DDD6C9] bg-[#FCFBF8] p-4"
                >
                  <div>
                    <div className="flex h-24 items-center justify-center rounded border border-[#EAE4D9] bg-[#F3EFE8]">
                      <svg
                        viewBox="0 0 100 64"
                        className="h-16 w-24 text-[#2A241E]"
                        aria-hidden="true"
                      >
                        {idx === 0 && (
                          <>
                            <rect x="24" y="14" width="52" height="10" fill="#DDD6C9" stroke="currentColor" strokeWidth="1.2" />
                            <rect x="32" y="24" width="36" height="30" fill="#EAE4D9" stroke="currentColor" strokeWidth="1.2" />
                          </>
                        )}
                        {idx === 1 && (
                          <>
                            <path d="M26 32 C26 14 74 14 74 32 Z" fill="#8C5A3C" opacity="0.82" stroke="currentColor" strokeWidth="1.2" />
                            <rect x="46" y="32" width="8" height="22" fill="#DDD6C9" stroke="currentColor" strokeWidth="1.2" />
                            <line x1="34" y1="54" x2="66" y2="54" stroke="currentColor" strokeWidth="1.5" />
                          </>
                        )}
                        {idx === 2 && (
                          <>
                            <rect x="18" y="16" width="64" height="8" fill="#DDD6C9" stroke="currentColor" strokeWidth="1.2" />
                            <rect x="26" y="24" width="12" height="30" fill="#EAE4D9" stroke="currentColor" strokeWidth="1.2" />
                            <rect x="62" y="24" width="12" height="30" fill="#EAE4D9" stroke="currentColor" strokeWidth="1.2" />
                          </>
                        )}
                      </svg>
                    </div>
                    <div className="mt-3 flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-base font-medium">
                        {item.name}
                      </h3>
                      <span className="font-mono text-xs font-semibold tabular-nums">
                        {item.price}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#73685B]">
                      {item.material}
                    </p>
                    <p className="font-mono text-[10px] text-[#73685B]">
                      {item.dim}
                    </p>
                  </div>

                  {isFull ? (
                    <button
                      type="button"
                      onClick={() => {
                        setBagCount((c) => c + 1);
                        setLastAdded(item.name);
                      }}
                      className="mt-4 w-full rounded-md bg-[#2A241E] py-2 text-xs font-medium text-[#FCFBF8] transition-colors hover:bg-[#3F362E]"
                    >
                      Add to Bag
                    </button>
                  ) : (
                    <span className="mt-4 block w-full rounded-md bg-[#2A241E] py-2 text-center text-xs font-medium text-[#FCFBF8]">
                      Add to Bag
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Provenance Footer */}
          <div className="border-t border-[#DDD6C9] px-7 py-5 text-xs text-[#73685B]">
            <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-2">
              <span>Via Solferino 18, Milan · Private showroom by appointment</span>
              <span className="font-mono">Forma Objects · CC-BY-4.0</span>
            </div>
          </div>
        </div>
      );
    }

    if (variant === 'kinetik-agency') {
      const scopes = {
        brand: {
          title: 'Brand Identity Sprint',
          duration: '2 Weeks',
          price: '$14,000',
          summary:
            'Visual identity, bespoke typography scale, color system, and launch deck built for Series A/B founders.',
        },
        web: {
          title: 'Flagship Web Launch',
          duration: '3 Weeks',
          price: '$22,000',
          summary:
            'End-to-end marketing architecture, interactive product demos, custom motion, and production React/Tailwind code.',
        },
        system: {
          title: 'Design System & Tokens',
          duration: '4 Weeks',
          price: '$28,000',
          summary:
            'Complete component kit, Figma-to-code token bridge, and agent-ready SKILL.md guidelines for engineering teams.',
        },
      }[scopeTab];

      return (
        <div
          className="min-h-full w-full bg-[#F5F4EF] text-[#141413]"
          style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
        >
          {/* Studio Top Bar */}
          <div className="flex items-center justify-between px-7 py-5">
            <span className="text-base font-bold tracking-tight">Kinetik®</span>
            {!isMobile && (
              <div className="flex items-center gap-6 text-xs font-medium text-[#66635B]">
                <span>Selected Work</span>
                <span>Sprints</span>
                <span>Scope</span>
              </div>
            )}
            <span className="rounded-full bg-[#FF4D1C] px-4 py-2 text-xs font-semibold text-white">
              Book Sprint
            </span>
          </div>

          {/* Kinetic Split Hero */}
          <div className="mx-auto max-w-4xl px-7 pb-8 pt-4">
            <div
              className={`grid gap-5 ${
                isMobile ? 'grid-cols-1' : 'grid-cols-12'
              }`}
            >
              <div
                className={`rounded-[20px] border border-[#E5E3DB] bg-[#FFFFFF] p-7 ${
                  isMobile ? '' : 'col-span-8'
                }`}
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#FF4D1C]">
                  Design &amp; Engineering Studio
                </p>
                <h1
                  className={`mt-3 font-bold tracking-[-0.04em] leading-[1.02] text-[#141413] ${
                    isMobile ? 'text-3xl' : 'text-[42px]'
                  }`}
                >
                  We design &amp; ship sharp web products in 14 days.
                </h1>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-[#FF4D1C] px-5 py-2.5 text-xs font-semibold text-white">
                    Start a Sprint
                  </span>
                  <span className="rounded-full border border-[#E5E3DB] bg-[#F5F4EF] px-4 py-2.5 text-xs font-semibold text-[#141413]">
                    See 2026 Releases
                  </span>
                </div>
              </div>

              <div
                className={`flex flex-col justify-between rounded-[20px] bg-[#141413] p-6 text-white ${
                  isMobile ? '' : 'col-span-4'
                }`}
              >
                <p className="font-mono text-[11px] uppercase text-white/60">
                  Live Capacity
                </p>
                <div className="my-4">
                  <p className="font-mono text-3xl font-bold tabular-nums text-[#FF4D1C]">
                    2 Slots
                  </p>
                  <p className="mt-1 text-xs text-white/75">
                    Open for May product &amp; brand launches.
                  </p>
                </div>
                <p className="border-t border-white/15 pt-3 text-[11px] text-white/60">
                  48 launches shipped · 100% senior team
                </p>
              </div>
            </div>

            {/* 3-Step Sprint Strip */}
            <div
              className={`mt-5 grid gap-4 ${
                isMobile ? 'grid-cols-1' : 'grid-cols-3'
              }`}
            >
              {[
                { num: '01.', title: 'Position & Direction', note: 'Days 1–3' },
                { num: '02.', title: 'Interface & Motion', note: 'Days 4–9' },
                { num: '03.', title: 'Production Launch', note: 'Days 10–14' },
              ].map((step) => (
                <div
                  key={step.num}
                  className="rounded-[20px] border border-[#E5E3DB] bg-[#FFFFFF] p-5"
                >
                  <span className="font-mono text-xs font-bold text-[#FF4D1C]">
                    {step.num}
                  </span>
                  <p className="mt-2 text-sm font-bold tracking-tight">
                    {step.title}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[#66635B]">
                    {step.note}
                  </p>
                </div>
              ))}
            </div>

            {/* Interactive Scope Switcher */}
            <div className="mt-5 rounded-[20px] border border-[#E5E3DB] bg-[#FFFFFF] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-base font-bold tracking-tight">
                  Choose Your Sprint Scope
                </h2>
                <div className="inline-flex rounded-full bg-[#F5F4EF] p-1 text-xs">
                  {(
                    [
                      { id: 'brand', label: 'Brand Sprint' },
                      { id: 'web', label: 'Web Launch' },
                      { id: 'system', label: 'Design System' },
                    ] as const
                  ).map((item) =>
                    isFull ? (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setScopeTab(item.id)}
                        aria-pressed={scopeTab === item.id}
                        className={`rounded-full px-3 py-1 font-semibold transition-colors ${
                          scopeTab === item.id
                            ? 'bg-[#141413] text-white'
                            : 'text-[#66635B] hover:text-[#141413]'
                        }`}
                      >
                        {item.label}
                      </button>
                    ) : (
                      <span
                        key={item.id}
                        className={`rounded-full px-3 py-1 font-semibold ${
                          scopeTab === item.id
                            ? 'bg-[#141413] text-white'
                            : 'text-[#66635B]'
                        }`}
                      >
                        {item.label}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-[#E5E3DB] pt-4">
                <div className="max-w-lg">
                  <p className="text-sm font-bold">{scopes.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#66635B]">
                    {scopes.summary}
                  </p>
                </div>
                <div className="text-right font-mono">
                  <p className="text-xl font-bold tabular-nums text-[#141413]">
                    {scopes.price}
                  </p>
                  <p className="text-[11px] text-[#66635B]">{scopes.duration}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (variant === 'folio-editorial') {
      const dispatches = [
        {
          id: 'grids',
          kicker: 'Typography',
          title: 'Why Broadsheet Proportions Still Outperform Modern Cards',
          meta: '7 min read · E. Mercer',
        },
        {
          id: 'craft',
          kicker: 'Craft',
          title: 'Notes on Washi Grain, Margin Rhythm & Quiet Software',
          meta: '5 min read · H. Sato',
        },
      ];

      return (
        <div
          className="min-h-full w-full bg-[#F6F2EA] text-[#161514]"
          style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
        >
          {/* Broadsheet Masthead */}
          <div className="mx-auto max-w-4xl px-7 pt-6">
            <div className="border-t-2 border-b border-[#161514] py-2">
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#5F5B53]">
                <span>Vol. XIV · Issue 42</span>
                <span className="font-semibold text-[#B8291E]">
                  Autumn Broadsheet
                </span>
                <span>Saved ({savedEssays.length})</span>
              </div>
            </div>
            <div className="border-b border-[#C9C2B6] py-5 text-center">
              <h1
                className={`font-display font-medium tracking-tight text-[#161514] ${
                  isMobile ? 'text-3xl' : 'text-5xl'
                }`}
              >
                The Folio Review
              </h1>
              <p className="mt-1 text-xs text-[#5F5B53]">
                Essays on architecture, digital craft, and visual restraint
              </p>
            </div>
          </div>

          {/* 3-Tier Front Page Split */}
          <div className="mx-auto max-w-4xl px-7 py-7">
            <div
              className={`grid gap-7 ${
                isMobile ? 'grid-cols-1' : 'grid-cols-12'
              }`}
            >
              {/* Tier 1: Lead Story */}
              <div
                className={`${
                  isMobile ? '' : 'col-span-7 border-r border-[#C9C2B6] pr-7'
                }`}
              >
                <p className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#B8291E]">
                  Lead Essay · Architecture
                </p>
                <h2 className="mt-2 font-display text-3xl font-medium leading-[1.1] text-[#161514]">
                  The Quiet Dignity of Hairline Rules in Digital Space
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#5F5B53]">
                  When interfaces abandon gratuitous elevation shadows in favor
                  of typographic hierarchy and honest 1px rules, reading becomes
                  calm again. Across libraries, monographs, and modern web
                  tools, restraint is returning as the highest mark of craft.
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-[#C9C2B6] pt-3 text-xs">
                  <span className="text-[#5F5B53]">
                    By Editorial Desk · 9 min essay
                  </span>
                  {isFull ? (
                    <button
                      type="button"
                      onClick={() => toggleEssay('restraint')}
                      className="border border-[#161514] bg-[#FCFBF7] px-3 py-1 font-medium text-[#161514] transition-colors hover:bg-[#161514] hover:text-[#FCFBF7]"
                    >
                      {savedEssays.includes('restraint') ? 'Saved ✓' : 'Save Essay'}
                    </button>
                  ) : (
                    <span className="border border-[#161514] bg-[#FCFBF7] px-3 py-1 font-medium">
                      Read Essay
                    </span>
                  )}
                </div>
              </div>

              {/* Tier 2: Secondary Dispatches */}
              <div
                className={`flex flex-col divide-y divide-[#C9C2B6] ${
                  isMobile ? '' : 'col-span-5'
                }`}
              >
                {dispatches.map((item, idx) => {
                  const saved = savedEssays.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      className={idx === 0 ? 'pb-5' : 'pt-5'}
                    >
                      <p className="text-[10px] font-semibold tracking-[0.12em] uppercase text-[#B8291E]">
                        {item.kicker}
                      </p>
                      <h3 className="mt-1.5 font-display text-lg font-medium leading-snug text-[#161514]">
                        {item.title}
                      </h3>
                      <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#5F5B53]">
                        <span>{item.meta}</span>
                        {isFull && (
                          <button
                            type="button"
                            onClick={() => toggleEssay(item.id)}
                            className="font-medium text-[#161514] underline underline-offset-2"
                          >
                            {saved ? 'Saved' : 'Bookmark'}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Pull Quote Band */}
            <div className="mt-8 border-y border-[#C9C2B6] py-6 text-center">
              <p className="mx-auto max-w-xl font-display text-xl italic leading-relaxed text-[#161514]">
                “Good layout disappears into the rhythm of thought; only
                indecision shouts through chrome.”
              </p>
            </div>
          </div>

          {/* Colophon Footer */}
          <div className="mx-auto max-w-4xl px-7 pb-6 text-[11px] text-[#5F5B53]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span>Published quarterly from Edinburgh · ISSN 2049-881X</span>
              <span className="font-mono">The Folio Review · CC-BY-4.0</span>
            </div>
          </div>
        </div>
      );
    }

    if (variant === 'obsidian-motion') {
        const trackDetails = {
          motion: {
            title: 'Kinetic Motion Systems',
            lead: 'Choreographed interaction languages, 60fps product demos, and launch films engineered as reusable code primitives.',
            turnaround: '4–6 weeks',
            deliverables: ['Interactive Hero Motion', 'Component Physics Spec', 'Launch Film Cut'],
          },
          webgl: {
            title: 'Real-Time WebGL & 3D',
            lead: 'Hardware-calibrated shaders, interactive product stages, and lightweight spatial scenes tuned for desktop and mobile.',
            turnaround: '6–8 weeks',
            deliverables: ['Custom GLSL Shaders', 'Asset Pipeline', '60fps Fallback Layer'],
          },
          brand: {
            title: 'Flagship Brand Platforms',
            lead: 'Complete marketing architecture, design token engineering, and production frontend builds for high-growth teams.',
            turnaround: '5–7 weeks',
            deliverables: ['Visual Direction', 'Design System Tokens', 'Production Web App'],
          },
        }[motionTrack];

        return (
          <div
            className="min-h-full w-full text-[#FAFAFA]"
            style={{
              backgroundColor: '#0A0A0B',
              fontFamily: '"Plus Jakarta Sans", sans-serif',
            }}
          >
            {/* Studio Navigation */}
            <div className="flex items-center justify-between border-b border-[#26262A] px-7 py-4">
              <span className="font-mono text-xs font-semibold tracking-[0.22em] text-[#FAFAFA]">
                OBSIDIAN
              </span>
              {!isMobile && (
                <div className="flex items-center gap-7 text-xs text-[#9CA3AF]">
                  <span>Work</span>
                  <span>Systems</span>
                  <span>Studio</span>
                </div>
              )}
              <span className="rounded-full bg-[#FAFAFA] px-4 py-1.5 text-xs font-semibold text-[#0A0A0B]">
                Start Project
              </span>
            </div>

            {/* Aperture Light Hero */}
            <div
              className="relative overflow-hidden px-7 py-12"
              style={{
                background:
                  'radial-gradient(circle at 60% 48%, rgba(234, 88, 12, 0.34) 0%, rgba(154, 52, 18, 0.14) 26%, rgba(10, 10, 11, 0) 58%)',
              }}
            >
              <div
                className={`mx-auto grid max-w-4xl items-center gap-8 ${
                  isMobile ? 'grid-cols-1' : 'grid-cols-12'
                }`}
              >
                <div className={isMobile ? '' : 'col-span-6'}>
                  <h1
                    className={`font-medium tracking-[-0.04em] leading-[1.03] text-[#FAFAFA] ${
                      isMobile ? 'text-3xl' : 'text-[44px]'
                    }`}
                  >
                    Dedicated
                    <br />
                    engineering
                    <br />
                    crew.
                  </h1>
                  <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#9CA3AF]">
                    We design and ship high-craft motion interfaces, spatial
                    product launches, and bespoke frontends for ambitious teams.
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    <span className="rounded-full bg-[#EA580C] px-4 py-2 text-xs font-semibold text-[#0A0A0B]">
                      Explore Reel
                    </span>
                    <span className="font-mono text-[11px] text-[#9CA3AF]">
                      2026 · ZURICH / NYC
                    </span>
                  </div>
                </div>

                {/* Concentric Studio Aperture Visual */}
                <div className={`flex items-center justify-center ${isMobile ? '' : 'col-span-6'}`}>
                  <div className="relative flex h-56 w-56 items-center justify-center rounded-full border border-[#EA580C]/30 bg-[#141416]/50">
                    <div className="flex h-44 w-44 items-center justify-center rounded-full border border-[#EA580C]/45 bg-[#141416]/70">
                      <div className="flex h-32 w-32 items-center justify-center rounded-full border border-[#EA580C]/70 bg-[#0A0A0B]">
                        <div
                          className="h-14 w-14 rounded-full"
                          style={{
                            background:
                              'radial-gradient(circle at 38% 35%, #FDBA74 0%, #EA580C 52%, #7C2D12 100%)',
                            boxShadow: '0 0 36px rgba(234, 88, 12, 0.55)',
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Capabilities Matrix */}
            <div className="mx-auto max-w-4xl border-t border-[#26262A] px-7 py-9">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-semibold text-[#FAFAFA]">
                  Capabilities Matrix
                </p>
                <div className="inline-flex rounded-full border border-[#26262A] bg-[#141416] p-1 text-xs">
                  {(
                    [
                      { id: 'motion', label: 'Motion Systems' },
                      { id: 'webgl', label: 'WebGL & 3D' },
                      { id: 'brand', label: 'Brand Platforms' },
                    ] as const
                  ).map((item) =>
                    isFull ? (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setMotionTrack(item.id)}
                        className={`rounded-full px-3 py-1 font-medium transition-colors ${
                          motionTrack === item.id
                            ? 'bg-[#EA580C] text-[#0A0A0B] font-semibold'
                            : 'text-[#9CA3AF] hover:text-[#FAFAFA]'
                        }`}
                      >
                        {item.label}
                      </button>
                    ) : (
                      <span
                        key={item.id}
                        className={`rounded-full px-3 py-1 font-medium ${
                          motionTrack === item.id
                            ? 'bg-[#EA580C] text-[#0A0A0B] font-semibold'
                            : 'text-[#9CA3AF]'
                        }`}
                      >
                        {item.label}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div className="mt-5 rounded-[14px] border border-[#26262A] bg-[#141416] p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-lg font-semibold text-[#FAFAFA]">
                    {trackDetails.title}
                  </h2>
                  <span className="font-mono text-xs text-[#EA580C] tabular-nums">
                    Sprint: {trackDetails.turnaround}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#9CA3AF]">
                  {trackDetails.lead}
                </p>
                <div className="mt-4 flex flex-wrap gap-2 border-t border-[#26262A] pt-3 font-mono text-[11px] text-[#FAFAFA]">
                  {trackDetails.deliverables.map((d) => (
                    <span key={d} className="rounded-md border border-[#26262A] bg-[#0A0A0B] px-2.5 py-1">
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Selected Reel Index */}
            <div className="mx-auto max-w-4xl border-t border-[#26262A] px-7 py-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9CA3AF]">
                Selected Reel Index
              </p>
              <div className="mt-3 divide-y divide-[#26262A] border-t border-[#26262A] text-xs">
                {[
                  { title: '01. Kestrel Robotics', scope: 'WebGL Launch', year: '2026' },
                  { title: '02. Helio Audio', scope: 'Motion System', year: '2026' },
                  { title: '03. Strata Compute', scope: 'Brand Platform', year: '2025' },
                ].map((reel) => (
                  <div key={reel.title} className="flex items-center justify-between py-3">
                    <span className="font-medium text-[#FAFAFA]">{reel.title}</span>
                    <div className="flex items-center gap-6 font-mono text-[11px] text-[#9CA3AF] tabular-nums">
                      <span>{reel.scope}</span>
                      <span>{reel.year}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      }

      if (variant === 'solstice-brand') {
        const cases = [
          {
            client: 'Vanguard Mobility',
            scope: 'Global Rebrand & Launch Site',
            metric: '+184% Qualified Demo Requests',
            summary:
              'Complete typographic identity overhaul and high-velocity marketing platform engineered for a Series C electric fleet platform.',
          },
          {
            client: 'Marrow Architecture',
            scope: 'Editorial Monograph & Archive',
            metric: '3.2x Average Session Depth',
            summary:
              'Stark modular exhibition system pairing architectural photography grids with crisp tabular project dossiers.',
          },
          {
            client: 'Koda Synth',
            scope: 'Hardware Product Launch',
            metric: '4,200 Pre-Orders in 48h',
            summary:
              'Direct-to-musician product launch page balancing tactile industrial framing with zero-friction checkout architecture.',
          },
        ];
        const activeCase = cases[solsticeCase] ?? cases[0];

        return (
          <div
            className="min-h-full w-full bg-[#FAFAFA] text-[#111111]"
            style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
          >
            {/* Full-bleed Crimson Hero Block */}
            <div className="bg-[#B91C1C] text-[#FAFAFA]">
              {/* Collective Top Bar */}
              <div className="flex items-center justify-between border-b border-white/15 px-7 py-4">
                <span className="text-xs font-extrabold tracking-[0.16em] uppercase">
                  SOLSTICE
                </span>
                {!isMobile && (
                  <div className="flex items-center gap-6 text-xs text-white/85">
                    <span>Projects</span>
                    <span>Practice</span>
                    <span>Inquire</span>
                  </div>
                )}
                <span className="rounded-[6px] bg-[#111111] px-3.5 py-1.5 text-xs font-semibold text-[#FAFAFA]">
                  Book Intro
                </span>
              </div>

              {/* Crimson Impact Hero */}
              <div className="mx-auto max-w-4xl px-7 py-10">
                <div
                  className={`grid items-end gap-8 ${
                    isMobile ? 'grid-cols-1' : 'grid-cols-12'
                  }`}
                >
                  <div className={isMobile ? '' : 'col-span-7'}>
                    <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/80">
                      Digital Collective · Independent
                    </p>
                    <h1
                      className={`mt-2 font-extrabold uppercase tracking-[-0.045em] leading-[0.92] text-[#FAFAFA] ${
                        isMobile ? 'text-4xl' : 'text-[54px]'
                      }`}
                    >
                      DESIGN.
                      <br />
                      DISRUPT.
                      <br />
                      LAUNCH.
                    </h1>
                    <p className="mt-4 max-w-md text-xs leading-relaxed text-white/85">
                      We partner with category-defining founders to craft
                      unmistakable brand systems and conversion-grade web
                      experiences.
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-2.5">
                      <span className="rounded-[6px] bg-[#111111] px-4 py-2 text-xs font-bold text-[#FAFAFA]">
                        See Our Work
                      </span>
                      <span className="rounded-[6px] border border-white/35 px-4 py-2 text-xs font-semibold text-[#FAFAFA]">
                        Agency Deck
                      </span>
                    </div>
                  </div>

                  {/* Bold Geometric Monolith Visual */}
                  <div className={isMobile ? '' : 'col-span-5'}>
                    <div className="rounded-[6px] border border-white/25 bg-[#111111] p-5 text-[#FAFAFA]">
                      <div className="flex items-center justify-between border-b border-white/15 pb-3 font-mono text-[10px] text-white/70">
                        <span>ISSUE 2026</span>
                        <span>01 / 03</span>
                      </div>
                      <p className="mt-4 text-lg font-bold leading-tight tracking-tight">
                        Sharp positioning beats loud ornament every time.
                      </p>
                      <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/15 pt-3 font-mono text-[11px] tabular-nums">
                        <div>
                          <p className="text-base font-bold text-[#FAFAFA]">140+</p>
                          <p className="text-[9px] text-white/65">LAUNCHES</p>
                        </div>
                        <div>
                          <p className="text-base font-bold text-[#FAFAFA]">94%</p>
                          <p className="text-[9px] text-white/65">RETENTION</p>
                        </div>
                        <div>
                          <p className="text-base font-bold text-[#FAFAFA]">11Y</p>
                          <p className="text-[9px] text-white/65">TENURE</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quantified Proof Row */}
            <div className="border-b border-[#E4E4E7] bg-[#F4F4F5] px-7 py-5">
              <div className="mx-auto grid max-w-4xl grid-cols-3 gap-4 font-mono text-xs tabular-nums">
                <div>
                  <span className="text-lg font-bold text-[#111111]">140+</span>
                  <p className="text-[11px] text-[#71717A]">Shipped Platforms</p>
                </div>
                <div>
                  <span className="text-lg font-bold text-[#B91C1C]">94%</span>
                  <p className="text-[11px] text-[#71717A]">Multi-Year Clients</p>
                </div>
                <div>
                  <span className="text-lg font-bold text-[#111111]">11 yrs</span>
                  <p className="text-[11px] text-[#71717A]">Independent Studio</p>
                </div>
              </div>
            </div>

            {/* Interactive Case Deck */}
            <div className="mx-auto max-w-4xl px-7 py-9">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-bold tracking-tight text-[#111111]">
                  Selected Engagements
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {cases.map((item, idx) =>
                    isFull ? (
                      <button
                        key={item.client}
                        type="button"
                        onClick={() => setSolsticeCase(idx)}
                        className={`rounded-[6px] border px-3 py-1.5 text-xs font-semibold transition-colors ${
                          solsticeCase === idx
                            ? 'border-[#111111] bg-[#111111] text-[#FAFAFA]'
                            : 'border-[#E4E4E7] bg-[#FFFFFF] text-[#71717A] hover:text-[#111111]'
                        }`}
                      >
                        {item.client}
                      </button>
                    ) : (
                      <span
                        key={item.client}
                        className={`rounded-[6px] border px-3 py-1.5 text-xs font-semibold ${
                          solsticeCase === idx
                            ? 'border-[#111111] bg-[#111111] text-[#FAFAFA]'
                            : 'border-[#E4E4E7] bg-[#FFFFFF] text-[#71717A]'
                        }`}
                      >
                        {item.client}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div className="mt-5 rounded-[6px] border border-[#E4E4E7] bg-[#FFFFFF] p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="font-mono text-[11px] text-[#71717A]">
                      {activeCase.scope}
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-[#111111]">
                      {activeCase.client}
                    </h3>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#B91C1C]">
                    {activeCase.metric}
                  </span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#71717A]">
                  {activeCase.summary}
                </p>
              </div>
            </div>
          </div>
        );
      }

      if (variant === 'aether-desktop-os') {
        const osApps = {
          readme: {
            title: 'PORTFOLIO_98.EXE',
            heading: 'Aether Creative Labs — Build 98.4',
            body: 'We craft playful desktop-grade web worlds, custom shaders, and unforgettable product launches disguised as nostalgic software.',
            stats: [
              { k: 'DISK FREE', v: '640 KB' },
              { k: 'SHIPPED', v: '38 APPS' },
              { k: 'UPTIME', v: '99.94%' },
            ],
          },
          synth: {
            title: 'WAVETABLE_PLAYER.EXE',
            heading: 'Stereo Patch Engine — 44.1 kHz',
            body: 'Zero-latency WebAudio synthesizer and tactile mixer widgets built for musicians, indie labels, and browser instruments.',
            stats: [
              { k: 'VOICES', v: '16 POLY' },
              { k: 'BITRATE', v: '16-BIT' },
              { k: 'BUFFER', v: '2.4 MS' },
            ],
          },
          credits: {
            title: 'DIRECT_LINE.TXT',
            heading: 'Book a Custom OS Experience',
            body: 'Available for Q3/Q4 interactive launches, music releases, and flagship creative engineering sprints worldwide.',
            stats: [
              { k: 'RESPONSE', v: '< 24 HRS' },
              { k: 'FORMAT', v: 'REACT/GL' },
              { k: 'LICENSE', v: 'MIT' },
            ],
          },
        }[activeOsApp];

        return (
          <div
            className="flex min-h-full w-full flex-col justify-between bg-[#008080] text-[#111111]"
            style={{ fontFamily: '"JetBrains Mono", monospace' }}
          >
            {/* Desktop Canvas */}
            <div className="p-5 sm:p-7">
              <div
                className={`mx-auto grid max-w-4xl gap-5 ${
                  isMobile ? 'grid-cols-1' : 'grid-cols-12'
                }`}
              >
                {/* Left Desktop Shortcut Icons */}
                {!isMobile && (
                  <div className="col-span-2 flex flex-col gap-4 pt-1 text-center text-[10px] font-bold text-white">
                    {[
                      { id: 'readme' as const, label: 'README.EXE', color: '#FFE600' },
                      { id: 'synth' as const, label: 'SYNTH.WAV', color: '#FF0080' },
                      { id: 'credits' as const, label: 'CONTACT.TXT', color: '#00E5FF' },
                    ].map((icon) =>
                      isFull ? (
                        <button
                          key={icon.id}
                          type="button"
                          onClick={() => setActiveOsApp(icon.id)}
                          className="flex flex-col items-center gap-1.5 text-center"
                        >
                          <span
                            className="flex h-10 w-10 items-center justify-center border-2 border-black text-xs text-black"
                            style={{
                              backgroundColor: icon.color,
                              boxShadow: 'inset 2px 2px 0 #FFFFFF, 2px 2px 0 #000000',
                            }}
                          >
                            ■
                          </span>
                          <span className="bg-[#000080]/80 px-1 py-0.5 text-[9px]">
                            {icon.label}
                          </span>
                        </button>
                      ) : (
                        <div key={icon.id} className="flex flex-col items-center gap-1.5">
                          <span
                            className="flex h-10 w-10 items-center justify-center border-2 border-black text-xs text-black"
                            style={{
                              backgroundColor: icon.color,
                              boxShadow: 'inset 2px 2px 0 #FFFFFF, 2px 2px 0 #000000',
                            }}
                          >
                            ■
                          </span>
                          <span className="bg-[#000080]/80 px-1 py-0.5 text-[9px]">
                            {icon.label}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                )}

                {/* Main Beveled Application Window */}
                <div className={isMobile ? '' : 'col-span-10'}>
                  <div
                    className="bg-[#C0C0C0] p-1"
                    style={{
                      boxShadow:
                        'inset 2px 2px 0 #FFFFFF, inset -2px -2px 0 #404040, 4px 4px 0 rgba(0,0,0,0.35)',
                    }}
                  >
                    {/* Navy Titlebar */}
                    <div className="flex items-center justify-between bg-[#000080] px-2.5 py-1.5 text-white">
                      <span className="text-xs font-bold tracking-tight">
                        {osApps.title}
                      </span>
                      <div className="flex items-center gap-1 text-[10px] font-bold text-black">
                        {['_', '□', '×'].map((sym) => (
                          <span
                            key={sym}
                            className="flex h-4 w-4 items-center justify-center bg-[#C0C0C0]"
                            style={{
                              boxShadow:
                                'inset 1.5px 1.5px 0 #FFFFFF, inset -1.5px -1.5px 0 #404040',
                            }}
                          >
                            {sym}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Menu Ribbon */}
                    <div className="flex items-center gap-4 border-b border-[#808080] px-2.5 py-1 text-[11px]">
                      <span>File</span>
                      <span>Edit</span>
                      <span>View</span>
                      <span>Help</span>
                    </div>

                    {/* Inset White Document Body */}
                    <div
                      className="m-2 bg-[#FFFFFF] p-5"
                      style={{
                        boxShadow:
                          'inset 2px 2px 0 #404040, inset -2px -2px 0 #DFDFDF',
                      }}
                    >
                      <span className="inline-block bg-[#FF0080] px-2 py-0.5 text-[10px] font-bold text-white">
                        SYSTEM READY · EDITION 98
                      </span>
                      <h1
                        className={`mt-3 font-bold leading-tight text-[#111111] ${
                          isMobile ? 'text-xl' : 'text-3xl'
                        }`}
                      >
                        {osApps.heading}
                      </h1>
                      <p className="mt-3 max-w-xl text-xs leading-relaxed text-[#333333]">
                        {osApps.body}
                      </p>

                      {/* Stat Bevel Row */}
                      <div className="mt-5 grid grid-cols-3 gap-2.5">
                        {osApps.stats.map((st) => (
                          <div
                            key={st.k}
                            className="bg-[#EFEFEF] p-2.5"
                            style={{
                              boxShadow:
                                'inset 1.5px 1.5px 0 #808080, inset -1.5px -1.5px 0 #FFFFFF',
                            }}
                          >
                            <p className="text-[9px] text-[#555555]">{st.k}</p>
                            <p className="mt-1 text-sm font-bold tabular-nums text-[#000080]">
                              {st.v}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-2.5">
                        <span
                          className="bg-[#C0C0C0] px-4 py-1.5 text-xs font-bold text-black"
                          style={{
                            boxShadow:
                              'inset 2px 2px 0 #FFFFFF, inset -2px -2px 0 #404040',
                          }}
                        >
                          Launch Demo.exe
                        </span>
                        <span className="text-[11px] text-[#555555]">
                          Press taskbar tabs below to switch programs
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Secondary Floating Mini Inspector Window */}
                  <div
                    className="mt-4 ml-auto max-w-md bg-[#C0C0C0] p-1"
                    style={{
                      boxShadow:
                        'inset 2px 2px 0 #FFFFFF, inset -2px -2px 0 #404040, 4px 4px 0 rgba(0,0,0,0.35)',
                    }}
                  >
                    <div className="flex items-center justify-between bg-[#FF0080] px-2.5 py-1 text-[10px] font-bold text-white">
                      <span>MIDI_MONITOR.DLL</span>
                      <span>128 BPM</span>
                    </div>
                    <div className="flex items-center justify-between gap-3 bg-[#111111] p-3 text-[11px] text-[#00FF9D]">
                      <span>CH 01 // SAW LEAD</span>
                      <div className="flex items-end gap-1">
                        {[10, 18, 14, 22, 16, 20, 12, 19].map((h, i) => (
                          <span
                            key={i}
                            className="w-2 bg-[#00FF9D]"
                            style={{ height: `${h}px` }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Classic Bottom Taskbar */}
            <div
              className="flex flex-wrap items-center justify-between gap-2 bg-[#C0C0C0] px-2.5 py-1.5"
              style={{ boxShadow: 'inset 0 2px 0 #FFFFFF' }}
            >
              <div className="flex items-center gap-1.5">
                <span
                  className="bg-[#C0C0C0] px-2.5 py-1 text-xs font-extrabold text-black"
                  style={{
                    boxShadow:
                      'inset 2px 2px 0 #FFFFFF, inset -2px -2px 0 #404040',
                  }}
                >
                  Start
                </span>
                {(
                  [
                    { id: 'readme', label: 'Portfolio.exe' },
                    { id: 'synth', label: 'Synth.wav' },
                    { id: 'credits', label: 'Contact.txt' },
                  ] as const
                ).map((tab) =>
                  isFull ? (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveOsApp(tab.id)}
                      className={`px-2.5 py-1 text-[11px] font-bold ${
                        activeOsApp === tab.id
                          ? 'bg-[#DFDFDF] text-[#000080]'
                          : 'bg-[#C0C0C0] text-[#111111]'
                      }`}
                      style={{
                        boxShadow:
                          activeOsApp === tab.id
                            ? 'inset 2px 2px 0 #404040, inset -2px -2px 0 #FFFFFF'
                            : 'inset 2px 2px 0 #FFFFFF, inset -2px -2px 0 #404040',
                      }}
                    >
                      {tab.label}
                    </button>
                  ) : (
                    <span
                      key={tab.id}
                      className={`px-2.5 py-1 text-[11px] font-bold ${
                        activeOsApp === tab.id
                          ? 'bg-[#DFDFDF] text-[#000080]'
                          : 'bg-[#C0C0C0] text-[#111111]'
                      }`}
                      style={{
                        boxShadow:
                          activeOsApp === tab.id
                            ? 'inset 2px 2px 0 #404040, inset -2px -2px 0 #FFFFFF'
                            : 'inset 2px 2px 0 #FFFFFF, inset -2px -2px 0 #404040',
                      }}
                    >
                      {tab.label}
                    </span>
                  )
                )}
              </div>
              <span
                className="bg-[#C0C0C0] px-2.5 py-1 text-[11px] font-bold tabular-nums"
                style={{
                  boxShadow: 'inset 1.5px 1.5px 0 #808080, inset -1.5px -1.5px 0 #FFFFFF',
                }}
              >
                04:20 PM
              </span>
            </div>
          </div>
        );
      }

      if (variant === 'hyperballistic-synth') {
        const patchSpecs = {
          sub: { name: 'SUB BASS MONOLITH', cutoff: '112 Hz', drive: '+14 dB', poly: 'Mono' },
          acid: { name: 'ACID 303 SQUELCH', cutoff: '1.84 kHz', drive: '+22 dB', poly: 'Mono' },
          glitch: { name: 'GLITCH PERC MATRIX', cutoff: '4.60 kHz', drive: '+18 dB', poly: '8-Voice' },
        }[synthPatch];

        return (
          <div
            className="min-h-full w-full bg-[#C8FF00] text-[#0A0A0A]"
            style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
          >
            {/* Diagonal Hazard Stripe Bar */}
            <div
              className="h-3 w-full border-b-2 border-[#0A0A0A]"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(-45deg, #0A0A0A 0px, #0A0A0A 10px, #C8FF00 10px, #C8FF00 20px)',
              }}
            />

            {/* Brutalist Top Nav */}
            <div className="flex items-center justify-between border-b-2 border-[#0A0A0A] px-6 py-3.5">
              <span className="font-mono text-xs font-extrabold tracking-widest uppercase">
                HYPERBALLISTIC // 01
              </span>
              {!isMobile && (
                <div className="flex items-center gap-6 font-mono text-[11px] font-bold uppercase">
                  <span>Engine</span>
                  <span>Sequencer</span>
                  <span>Eurorack</span>
                </div>
              )}
              <span className="border-2 border-[#0A0A0A] bg-[#FF3B00] px-3.5 py-1 font-mono text-xs font-extrabold text-white">
                ORDER $490
              </span>
            </div>

            {/* Rave Poster Hero */}
            <div className="mx-auto max-w-4xl px-6 py-8">
              <div className="border-2 border-[#0A0A0A] bg-[#0A0A0A] p-6 text-[#C8FF00]">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#F4F4F0]">
                  <span>BERLIN HARDWARE LAB · MK-IV</span>
                  <span className="bg-[#FF3B00] px-2 py-0.5 font-bold text-white">
                    140.0 BPM
                  </span>
                </div>
                <h1
                  className={`mt-4 font-extrabold uppercase tracking-[-0.055em] leading-[0.86] text-[#C8FF00] ${
                    isMobile ? 'text-4xl' : 'text-[66px]'
                  }`}
                >
                  HYPER
                  <br />
                  BALLISTIC
                </h1>
                <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-[#262626] pt-4">
                  <p className="max-w-md text-xs leading-relaxed text-[#F4F4F0]">
                    Analog acid wavefolder and 8-step performance drum machine
                    housed in milled powder-coated steel.
                  </p>
                  <span className="bg-[#C8FF00] px-4 py-2 font-mono text-xs font-extrabold text-[#0A0A0A]">
                    AUDITION PATCHES →
                  </span>
                </div>
              </div>

              {/* Interactive 8-Step Sequencer */}
              <div className="mt-5 border-2 border-[#0A0A0A] bg-[#F4F4F0] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-extrabold uppercase">
                    LIVE 8-STEP PATTERN MATRIX ({beatSteps.filter(Boolean).length}/8 ACTIVE)
                  </span>
                  <div className="flex gap-1.5 font-mono text-[10px]">
                    {(
                      [
                        { id: 'sub', label: 'SUB BASS' },
                        { id: 'acid', label: 'ACID 303' },
                        { id: 'glitch', label: 'GLITCH' },
                      ] as const
                    ).map((p) =>
                      isFull ? (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setSynthPatch(p.id)}
                          className={`border-2 border-[#0A0A0A] px-2.5 py-1 font-bold ${
                            synthPatch === p.id
                              ? 'bg-[#0A0A0A] text-[#C8FF00]'
                              : 'bg-white text-[#0A0A0A]'
                          }`}
                        >
                          {p.label}
                        </button>
                      ) : (
                        <span
                          key={p.id}
                          className={`border-2 border-[#0A0A0A] px-2.5 py-1 font-bold ${
                            synthPatch === p.id
                              ? 'bg-[#0A0A0A] text-[#C8FF00]'
                              : 'bg-white text-[#0A0A0A]'
                          }`}
                        >
                          {p.label}
                        </span>
                      )
                    )}
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-8 gap-2">
                  {beatSteps.map((active, idx) =>
                    isFull ? (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => toggleBeatStep(idx)}
                        aria-pressed={active}
                        className={`flex h-12 flex-col items-center justify-center border-2 border-[#0A0A0A] font-mono text-xs font-extrabold transition-colors ${
                          active
                            ? 'bg-[#FF3B00] text-white'
                            : 'bg-white text-[#0A0A0A] hover:bg-[#C8FF00]'
                        }`}
                      >
                        <span>0{idx + 1}</span>
                      </button>
                    ) : (
                      <div
                        key={idx}
                        className={`flex h-12 flex-col items-center justify-center border-2 border-[#0A0A0A] font-mono text-xs font-extrabold ${
                          active
                            ? 'bg-[#FF3B00] text-white'
                            : 'bg-white text-[#0A0A0A]'
                        }`}
                      >
                        <span>0{idx + 1}</span>
                      </div>
                    )
                  )}
                </div>

                {/* Patch Readout */}
                <div className="mt-4 grid grid-cols-3 gap-2 border-t-2 border-[#0A0A0A] pt-3 font-mono text-xs tabular-nums">
                  <div>
                    <p className="text-[10px] text-[#525252]">PATCH</p>
                    <p className="font-bold">{patchSpecs.name}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-[#525252]">FILTER CUTOFF</p>
                    <p className="font-bold">{patchSpecs.cutoff}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-[#525252]">ANALOG DRIVE</p>
                    <p className="font-bold text-[#FF3B00]">{patchSpecs.drive}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      }

      if (variant === 'solaris-orbital') {
        const phaseData = {
          ascent: {
            label: 'MAX-Q ASCENT',
            altitude: '64.2 km',
            velocity: '2,180 m/s',
            fuel: '78.4%',
            note: 'Booster Stage-1 throttle bucket active; trajectory nominal.',
          },
          leo: {
            label: 'LOW EARTH ORBIT',
            altitude: '412.8 km',
            velocity: '7,660 m/s',
            fuel: '44.2%',
            note: 'Solar arrays deployed; optical downlink locked with Ground Station 04.',
          },
          lunar: {
            label: 'TRANS-LUNAR INJECTION',
            altitude: '184,200 km',
            velocity: '10,840 m/s',
            fuel: '26.9%',
            note: 'Cryogenic burn complete; coasting toward Lunar Gateway capture window.',
          },
        }[orbitPhase];

        return (
          <div
            className="min-h-full w-full bg-[#040712] text-[#E2F1FF]"
            style={{
              fontFamily: '"Plus Jakarta Sans", sans-serif',
              backgroundImage:
                'radial-gradient(circle at 75% 24%, rgba(34, 211, 238, 0.16) 0%, transparent 45%), linear-gradient(rgba(34, 211, 238, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(34, 211, 238, 0.04) 1px, transparent 1px)',
              backgroundSize: '100% 100%, 32px 32px, 32px 32px',
            }}
          >
            {/* Aerospace Header */}
            <div className="flex items-center justify-between border-b border-[#22D3EE]/20 px-6 py-4 font-mono text-xs">
              <span className="font-bold tracking-[0.2em] text-[#22D3EE]">
                SOLARIS ORBITAL
              </span>
              {!isMobile && (
                <div className="flex items-center gap-6 text-[11px] text-[#93C5FD]">
                  <span>Telemetry</span>
                  <span>Vehicles</span>
                  <span>Flight Manifest</span>
                </div>
              )}
              <span className="border border-[#22D3EE] bg-[#22D3EE]/15 px-3 py-1 text-[11px] font-semibold text-[#22D3EE]">
                MISSION BRIEF
              </span>
            </div>

            {/* Orbital Split Hero */}
            <div className="mx-auto max-w-4xl px-6 py-9">
              <div
                className={`grid items-center gap-8 ${
                  isMobile ? 'grid-cols-1' : 'grid-cols-12'
                }`}
              >
                <div className={isMobile ? '' : 'col-span-7'}>
                  <p className="font-mono text-[11px] tracking-[0.14em] text-[#F59E0B]">
                    FLIGHT 09 · {phaseData.label}
                  </p>
                  <h1
                    className={`mt-2.5 font-semibold tracking-[-0.035em] leading-[1.05] text-[#E2F1FF] ${
                      isMobile ? 'text-3xl' : 'text-[44px]'
                    }`}
                  >
                    Autonomous orbital logistics at planetary scale.
                  </h1>
                  <p className="mt-3 max-w-md text-xs leading-relaxed text-[#94A3B8]">
                    {phaseData.note}
                  </p>

                  {/* Interactive Flight Phase Switcher */}
                  <div className="mt-6 flex flex-wrap gap-2 font-mono text-[11px]">
                    {(
                      [
                        { id: 'ascent', label: '01. ASCENT' },
                        { id: 'leo', label: '02. LEO ORBIT' },
                        { id: 'lunar', label: '03. LUNAR TRANSFER' },
                      ] as const
                    ).map((ph) =>
                      isFull ? (
                        <button
                          key={ph.id}
                          type="button"
                          onClick={() => setOrbitPhase(ph.id)}
                          className={`border px-3 py-1.5 font-semibold transition-colors ${
                            orbitPhase === ph.id
                              ? 'border-[#22D3EE] bg-[#22D3EE] text-[#040712]'
                              : 'border-[#22D3EE]/30 bg-[#0B1226] text-[#93C5FD] hover:border-[#22D3EE]'
                          }`}
                        >
                          {ph.label}
                        </button>
                      ) : (
                        <span
                          key={ph.id}
                          className={`border px-3 py-1.5 font-semibold ${
                            orbitPhase === ph.id
                              ? 'border-[#22D3EE] bg-[#22D3EE] text-[#040712]'
                              : 'border-[#22D3EE]/30 bg-[#0B1226] text-[#93C5FD]'
                          }`}
                        >
                          {ph.label}
                        </span>
                      )
                    )}
                  </div>
                </div>

                {/* Custom SVG Orbital Radar Dish */}
                <div className={`flex justify-center ${isMobile ? '' : 'col-span-5'}`}>
                  <svg
                    viewBox="0 0 220 220"
                    className="h-52 w-52"
                    aria-hidden="true"
                  >
                    <circle cx="110" cy="110" r="96" fill="#0B1226" stroke="#22D3EE" strokeOpacity="0.28" strokeWidth="1" />
                    <circle cx="110" cy="110" r="68" fill="none" stroke="#22D3EE" strokeOpacity="0.45" strokeDasharray="4 4" strokeWidth="1" />
                    <circle cx="110" cy="110" r="38" fill="none" stroke="#22D3EE" strokeOpacity="0.3" strokeWidth="1" />
                    <line x1="110" y1="10" x2="110" y2="210" stroke="#22D3EE" strokeOpacity="0.2" strokeWidth="1" />
                    <line x1="10" y1="110" x2="210" y2="110" stroke="#22D3EE" strokeOpacity="0.2" strokeWidth="1" />
                    <ellipse
                      cx="110"
                      cy="110"
                      rx="84"
                      ry="44"
                      transform="rotate(-28 110 110)"
                      fill="none"
                      stroke="#F59E0B"
                      strokeWidth="1.75"
                    />
                    <circle cx="110" cy="110" r="14" fill="#22D3EE" fillOpacity="0.22" stroke="#22D3EE" strokeWidth="1.5" />
                    <circle
                      cx={orbitPhase === 'ascent' ? 142 : orbitPhase === 'leo' ? 168 : 182}
                      cy={orbitPhase === 'ascent' ? 92 : orbitPhase === 'leo' ? 76 : 62}
                      r="5"
                      fill="#F59E0B"
                    />
                  </svg>
                </div>
              </div>

              {/* Telemetry Readout Strip */}
              <div className="mt-7 grid grid-cols-3 gap-3 font-mono tabular-nums">
                {[
                  { label: 'APOGEE ALTITUDE', value: phaseData.altitude, accent: '#22D3EE' },
                  { label: 'ORBITAL VELOCITY', value: phaseData.velocity, accent: '#E2F1FF' },
                  { label: 'PROPELLANT MASS', value: phaseData.fuel, accent: '#F59E0B' },
                ].map((metric) => (
                  <div
                    key={metric.label}
                    className="border border-[#22D3EE]/25 bg-[#0B1226]/90 p-4"
                  >
                    <p className="text-[10px] text-[#94A3B8]">{metric.label}</p>
                    <p
                      className="mt-1.5 text-xl font-bold"
                      style={{ color: metric.accent }}
                    >
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      }

      if (variant === 'kawaii-sticker-pop') {
        const capsules = [
          {
            name: 'MOCHI BOT #07',
            rarity: 'ULTRA RARE',
            bg: '#FFE600',
            desc: 'Turbo strawberry mecha with twin pixel thrusters.',
          },
          {
            name: 'NEKO SYNTH #12',
            rarity: 'SUPER POP',
            bg: '#00C2FF',
            desc: 'Pocket chiptune cat that drops 16-bit basslines.',
          },
          {
            name: 'BENTO STAR #03',
            rarity: 'ARCADE GOLD',
            bg: '#FF2E88',
            desc: 'Neon rice-ball guardian of Shibuya Level 99.',
          },
        ];
        const currentCapsule = capsules[capsuleIdx % capsules.length];

        return (
          <div
            className="min-h-full w-full bg-[#FFF4F8] text-[#18141E]"
            style={{
              fontFamily: '"Plus Jakarta Sans", sans-serif',
              backgroundImage:
                'radial-gradient(rgba(255, 46, 136, 0.14) 1.5px, transparent 1.5px)',
              backgroundSize: '18px 18px',
            }}
          >
            {/* Sticker-Pop Navbar */}
            <div className="flex items-center justify-between border-b-[3px] border-[#18141E] bg-[#FFFFFF] px-6 py-3.5">
              <span className="inline-block -rotate-2 rounded-xl border-[2.5px] border-[#18141E] bg-[#FF2E88] px-3 py-1 text-xs font-extrabold text-white shadow-[3px_3px_0_#18141E]">
                BENTO ARCADE!
              </span>
              {!isMobile && (
                <div className="flex items-center gap-6 text-xs font-extrabold">
                  <span>Games</span>
                  <span>Stickers</span>
                  <span>Capsule Shop</span>
                </div>
              )}
              <span className="rounded-full border-[2.5px] border-[#18141E] bg-[#FFE600] px-4 py-1.5 text-xs font-extrabold shadow-[3px_3px_0_#18141E]">
                Play Free
              </span>
            </div>

            {/* Collage Hero + Interactive Capsule Machine */}
            <div className="mx-auto max-w-4xl px-6 py-8">
              <div
                className={`grid items-center gap-6 ${
                  isMobile ? 'grid-cols-1' : 'grid-cols-12'
                }`}
              >
                <div className={isMobile ? '' : 'col-span-7'}>
                  <span className="inline-block rotate-1 rounded-full border-2 border-[#18141E] bg-[#00C2FF] px-3 py-0.5 text-[11px] font-extrabold text-[#18141E]">
                    TOKYO INDIE GAME DROP · VOL. 4
                  </span>
                  <h1
                    className={`mt-3 font-extrabold tracking-[-0.04em] leading-[0.98] text-[#18141E] ${
                      isMobile ? 'text-4xl' : 'text-[48px]'
                    }`}
                  >
                    Make tiny games with giant joy.
                  </h1>
                  <p className="mt-3 max-w-md text-xs font-medium leading-relaxed text-[#4A3F52]">
                    Tactile die-cut interfaces, bouncy comic shadows, and
                    collectible digital toys crafted for creative playgrounds.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    {isFull ? (
                      <button
                        type="button"
                        onClick={() => setCapsuleIdx((c) => (c + 1) % capsules.length)}
                        className="rounded-2xl border-[3px] border-[#18141E] bg-[#FF2E88] px-5 py-2.5 text-xs font-extrabold text-white shadow-[4px_4px_0_#18141E] transition-transform active:translate-x-[2px] active:translate-y-[2px]"
                      >
                        Pull Capsule Toy!
                      </button>
                    ) : (
                      <span className="rounded-2xl border-[3px] border-[#18141E] bg-[#FF2E88] px-5 py-2.5 text-xs font-extrabold text-white shadow-[4px_4px_0_#18141E]">
                        Pull Capsule Toy!
                      </span>
                    )}
                    <span className="rounded-2xl border-[3px] border-[#18141E] bg-[#FFFFFF] px-4 py-2.5 text-xs font-extrabold shadow-[4px_4px_0_#18141E]">
                      32 Stickers
                    </span>
                  </div>
                </div>

                {/* Tilted Collectible Sticker Card */}
                <div className={isMobile ? '' : 'col-span-5'}>
                  <div
                    className="rotate-2 rounded-[22px] border-[3px] border-[#18141E] p-5 shadow-[6px_6px_0_#18141E]"
                    style={{ backgroundColor: currentCapsule.bg }}
                  >
                    <div className="flex items-center justify-between text-[10px] font-extrabold">
                      <span className="rounded-md border-2 border-[#18141E] bg-white px-2 py-0.5 text-[#18141E]">
                        {currentCapsule.rarity}
                      </span>
                      <span
                        className={
                          currentCapsule.bg === '#FF2E88'
                            ? 'text-white'
                            : 'text-[#18141E]'
                        }
                      >
                        CAPSULE 0{(capsuleIdx % capsules.length) + 1}/03
                      </span>
                    </div>
                    <div className="my-4 flex h-24 items-center justify-center rounded-2xl border-[2.5px] border-[#18141E] bg-white">
                      <svg viewBox="0 0 120 70" className="h-16 w-28" aria-hidden="true">
                        <rect x="30" y="12" width="60" height="46" rx="14" fill={currentCapsule.bg} stroke="#18141E" strokeWidth="3.5" />
                        <circle cx="48" cy="33" r="5" fill="#18141E" />
                        <circle cx="72" cy="33" r="5" fill="#18141E" />
                        <path d="M51 44 Q60 51 69 44" fill="none" stroke="#18141E" strokeWidth="3.5" strokeLinecap="round" />
                      </svg>
                    </div>
                    <p
                      className={`text-base font-extrabold ${
                        currentCapsule.bg === '#FF2E88'
                          ? 'text-white'
                          : 'text-[#18141E]'
                      }`}
                    >
                      {currentCapsule.name}
                    </p>
                    <p
                      className={`mt-1 text-[11px] font-semibold ${
                        currentCapsule.bg === '#FF2E88'
                          ? 'text-white/90'
                          : 'text-[#18141E]/80'
                      }`}
                    >
                      {currentCapsule.desc}
                    </p>
                  </div>
                </div>
              </div>

              {/* 3-Color Sticker Shelf */}
              <div className="mt-7 grid grid-cols-3 gap-3">
                {[
                  { title: 'Vinyl Icons', tag: '48 SVG', color: '#FFE600', ink: '#18141E' },
                  { title: 'Arcade Physics', tag: '60 FPS', color: '#00C2FF', ink: '#18141E' },
                  { title: 'Sound FX Pack', tag: 'WAV + MIDI', color: '#FF2E88', ink: '#FFFFFF' },
                ].map((card) => (
                  <div
                    key={card.title}
                    className="rounded-2xl border-[3px] border-[#18141E] p-3.5 shadow-[4px_4px_0_#18141E]"
                    style={{ backgroundColor: card.color, color: card.ink }}
                  >
                    <p className="font-mono text-[10px] font-extrabold opacity-85">
                      {card.tag}
                    </p>
                    <p className="mt-1 text-sm font-extrabold">{card.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      }

      // Default: osteria-hospitality
      return (
        <div
          className="min-h-full w-full text-[#F8F2E7]"
          style={{
            backgroundColor: '#130B08',
            fontFamily: '"Plus Jakarta Sans", sans-serif',
          }}
        >
          {/* Dining Header */}
          <div className="flex items-center justify-between border-b border-[#3A261C] px-6 py-4">
            <span
              className="text-base font-medium text-[#F8F2E7]"
              style={{ fontFamily: '"Fraunces", Georgia, serif' }}
            >
              Osteria Luce
            </span>
            {!isMobile && (
              <div className="flex items-center gap-6 text-xs text-[#B8A699]">
                <span>Menu</span>
                <span>Cellar</span>
                <span>Private Room</span>
              </div>
            )}
            <span className="rounded-lg bg-[#F5B73B] px-3.5 py-1.5 text-xs font-bold text-[#130B08]">
              Reserve Table
            </span>
          </div>

          {/* Hero & Hours Ribbon */}
          <div className="mx-auto max-w-4xl px-6 py-10">
            <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#F5B73B]">
              Via Brera 24 · Milan
            </p>
            <h1
              className={`mt-2 max-w-2xl font-medium leading-[1.06] text-[#F8F2E7] ${
                isMobile ? 'text-3xl' : 'text-5xl'
              }`}
              style={{ fontFamily: '"Fraunces", Georgia, serif' }}
            >
              Wood-fired seasonal cooking &amp; natural Piedmont wines.
            </h1>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#B8A699]">
              A 28-seat candlelit dining room dedicated to hearth-roasted
              produce, hand-rolled pasta, and small-grower alpine bottles.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 border-y border-[#3A261C] py-3 font-mono text-[11px] text-[#B8A699]">
              <span className="text-[#F8F2E7]">Dinner Tue–Sun</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">18:00–23:00</span>
              <span aria-hidden="true">·</span>
              <span>Walk-ins at Bar Counter</span>
            </div>
          </div>

          {/* Interactive Tasting Menu */}
          <div className="mx-auto max-w-4xl px-6 pb-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2
                className="text-xl font-medium text-[#F8F2E7]"
                style={{ fontFamily: '"Fraunces", Georgia, serif' }}
              >
                Evening Menu
              </h2>
              <div className="inline-flex rounded-lg border border-[#3A261C] bg-[#1F140F] p-1 text-xs">
                {(
                  [
                    { id: 'tasting', label: 'Autumn Tasting (€115)' },
                    { id: 'pairing', label: 'Cellar Pairing (€65)' },
                  ] as const
                ).map((tab) =>
                  isFull ? (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setMenuTab(tab.id)}
                      className={`rounded-md px-3 py-1 font-medium transition-colors ${
                        menuTab === tab.id
                          ? 'bg-[#F5B73B] text-[#130B08] font-bold'
                          : 'text-[#B8A699] hover:text-[#F8F2E7]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ) : (
                    <span
                      key={tab.id}
                      className={`rounded-md px-3 py-1 font-medium ${
                        menuTab === tab.id
                          ? 'bg-[#F5B73B] text-[#130B08] font-bold'
                          : 'text-[#B8A699]'
                      }`}
                    >
                      {tab.label}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="mt-4 divide-y divide-[#3A261C] rounded-xl border border-[#3A261C] bg-[#1F140F] px-5">
              {(menuTab === 'tasting'
                ? [
                    { num: '01', name: 'Charred Leek & Hazelnut Broth', note: 'Cold-pressed olive oil, thyme' },
                    { num: '02', name: 'Tajarin al Tartufo Bianco', note: '40-yolk hand-cut pasta, Alba truffle' },
                    { num: '03', name: 'Hearth-Roasted Turbot', note: 'Fennel pollen, smoked butter emulsion' },
                  ]
                : [
                    { num: '01', name: '2021 Alta Langa Brut Nature', note: 'Chalky mineral opening pour' },
                    { num: '02', name: '2019 Barbaresco Riserva', note: 'Small-parcel Nebbiolo, 24m cask' },
                    { num: '03', name: '2018 Passito di Pantelleria', note: 'Dried apricot, orange blossom' },
                  ]
              ).map((course) => (
                <div
                  key={course.num}
                  className="flex flex-wrap items-baseline justify-between gap-2 py-3.5"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-[#F5B73B] tabular-nums">
                      {course.num}
                    </span>
                    <span
                      className="text-base font-medium text-[#F8F2E7]"
                      style={{ fontFamily: '"Fraunces", Georgia, serif' }}
                    >
                      {course.name}
                    </span>
                  </div>
                  <span className="text-xs text-[#B8A699]">{course.note}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Table Reservation Strip */}
          <div className="mx-auto max-w-4xl border-t border-[#3A261C] px-6 py-8">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#3A261C] bg-[#1F140F] p-4">
              <div className="flex items-center gap-2 text-xs">
                <span className="text-[#B8A699]">Guests:</span>
                {[2, 4, 6].map((n) =>
                  isFull ? (
                    <button
                      key={n}
                      type="button"
                      onClick={() => {
                        setGuestCount(n);
                        setReservationConfirmed(false);
                      }}
                      className={`rounded-md border px-2.5 py-1 font-mono tabular-nums ${
                        guestCount === n
                          ? 'border-[#F5B73B] bg-[#F5B73B] text-[#130B08] font-bold'
                          : 'border-[#3A261C] text-[#B8A699]'
                      }`}
                    >
                      {n}
                    </button>
                  ) : (
                    <span
                      key={n}
                      className={`rounded-md border px-2.5 py-1 font-mono tabular-nums ${
                        guestCount === n
                          ? 'border-[#F5B73B] bg-[#F5B73B] text-[#130B08] font-bold'
                          : 'border-[#3A261C] text-[#B8A699]'
                      }`}
                    >
                      {n}
                    </span>
                  )
                )}
              </div>

              <div className="flex items-center gap-2 text-xs">
                <span className="text-[#B8A699]">Seating:</span>
                {['19:00', '20:30', '21:15'].map((t) =>
                  isFull ? (
                    <button
                      key={t}
                      type="button"
                      onClick={() => {
                        setSeatingTime(t);
                        setReservationConfirmed(false);
                      }}
                      className={`rounded-md border px-2.5 py-1 font-mono ${
                        seatingTime === t
                          ? 'border-[#F8F2E7] bg-[#F8F2E7] text-[#130B08] font-semibold'
                          : 'border-[#3A261C] text-[#B8A699]'
                      }`}
                    >
                      {t}
                    </button>
                  ) : (
                    <span
                      key={t}
                      className={`rounded-md border px-2.5 py-1 font-mono ${
                        seatingTime === t
                          ? 'border-[#F8F2E7] bg-[#F8F2E7] text-[#130B08] font-semibold'
                          : 'border-[#3A261C] text-[#B8A699]'
                      }`}
                    >
                      {t}
                    </span>
                  )
                )}
              </div>

              {isFull ? (
                <button
                  type="button"
                  onClick={() => setReservationConfirmed(true)}
                  className="rounded-lg bg-[#F5B73B] px-4 py-2 text-xs font-bold text-[#130B08] transition-opacity hover:opacity-90"
                >
                  {reservationConfirmed
                    ? `Held: ${guestCount} Guests @ ${seatingTime}`
                    : 'Hold Table'}
                </button>
              ) : (
                <span className="rounded-lg bg-[#F5B73B] px-4 py-2 text-xs font-bold text-[#130B08]">
                  Hold Table
                </span>
              )}
            </div>
          </div>
        </div>
      );
    };

  if (mode === 'thumbnail') {
    return (
      <div
        ref={thumbRef}
        className="relative aspect-[16/10] w-full overflow-hidden bg-transparent select-none"
      >
        <div
          className="pointer-events-none grid origin-top-left"
          style={{
            width: '1040px',
            minHeight: '654px',
            transform: `scale(${thumbScale})`,
          }}
        >
          {renderContent()}
        </div>
      </div>
    );
  }

  return <div className="w-full">{renderContent()}</div>;
};
