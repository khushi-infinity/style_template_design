import React, { useRef, useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import hallOneImg from '../assets/images/maren_hall_one_1796984649384.jpg';
import hallTwoImg from '../assets/images/maren_hall_two_1796984652013.jpg';
import hallThreeImg from '../assets/images/maren_hall_three_1796984651832.jpg';
import objTeapotImg from '../assets/images/maren_obj_teapot_1796984651609.jpg';
import objVaseImg from '../assets/images/maren_obj_vase_1796984652815.jpg';
import objChairImg from '../assets/images/maren_obj_chair_1796984652465.jpg';

interface MarenHoltTemplateProps {
  isFull: boolean;
  isMobile: boolean;
}

type DrawerSection =
  | null
  | 'collection'
  | 'about'
  | 'services'
  | 'journal'
  | 'contact';

interface MuseumObject {
  id: string;
  title: string;
  client: string;
  category: string;
  year: string;
  hallIndex: 0 | 1 | 2;
  mapX: number;
  mapY: number;
  material: string;
  dimensions: string;
  origin: string;
  summary: string;
  brief: string;
  idea: string;
  result: string;
  image: string;
  imageAlt: string;
}

const HALLS = [
  {
    name: 'Hall I · Atrium',
    image: hallOneImg,
    alt: 'Sunlit curved travertine museum atrium with oval glass skylight and sculptural stone loop',
  },
  {
    name: 'Hall II · Gallery',
    image: hallTwoImg,
    alt: 'Sunlit travertine gallery archway displaying cobalt blue glass vessel and steel lamp',
  },
  {
    name: 'Hall III · Courtyard',
    image: hallThreeImg,
    alt: 'Curved white lime plaster courtyard gallery with cobalt sky opening and stone plinths',
  },
] as const;

const OBJECTS: MuseumObject[] = [
  {
    id: 'oda-teapot',
    title: 'Oda teapot',
    client: 'Oda Ceramics',
    category: 'Tableware',
    year: '2026',
    hallIndex: 0,
    mapX: 34,
    mapY: 16,
    material: 'Cast iron, matte enamel',
    dimensions: 'Ø 18 × 14 cm',
    origin: 'Porto, Portugal',
    summary:
      'A cast-iron form softened until it sits like a river stone. One handle, one lid.',
    brief: 'A daily teapot that stays calm on an open shelf.',
    idea: 'Low center of gravity so it pours with one easy tilt.',
    result: 'Cast in two sizes by a family foundry and finished by hand.',
    image: objTeapotImg,
    imageAlt: 'Matte black cast-iron Oda teapot resting on warm travertine stone',
  },
  {
    id: 'marea-vase',
    title: 'Marea vase',
    client: 'Marea Glass',
    category: 'Glassware',
    year: '2025',
    hallIndex: 1,
    mapX: 112,
    mapY: 42,
    material: 'Mouth-blown cobalt glass',
    dimensions: 'Ø 17 × 24 cm',
    origin: 'Murano, Italy',
    summary:
      'Blown in one breath and left heavy at the base so a single stem stands upright.',
    brief: 'A vase that looks complete with one stem or none.',
    idea: 'Extra glass gathers at the base, deepening the cobalt tone.',
    result: 'Each shoulder is unique from single-breath blowing.',
    image: objVaseImg,
    imageAlt: 'Mouth-blown deep cobalt blue glass Marea vase casting light caustics',
  },
  {
    id: 'ferro-chair',
    title: 'Ferro chair',
    client: 'Ferro Works',
    category: 'Furniture',
    year: '2025',
    hallIndex: 2,
    mapX: 186,
    mapY: 18,
    material: 'Pressed steel, powder coat',
    dimensions: '46 × 52 × 82 cm',
    origin: 'Braga, Portugal',
    summary:
      'A pressed steel shell on four slim legs. Stacks to eight and weighs less than it looks.',
    brief: 'A café stacking chair without contract-furniture bulk.',
    idea: 'One pressed shell forms seat and back across four slim legs.',
    result: 'Stacks eight high in three mineral finishes.',
    image: objChairImg,
    imageAlt: 'Crimson powder-coated pressed-steel Ferro chair on travertine floor',
  },
  {
    id: 'tolva-stool',
    title: 'Tolva stool',
    client: 'Tolva',
    category: 'Furniture',
    year: '2026',
    hallIndex: 0,
    mapX: 64,
    mapY: 44,
    material: 'Lacquered beech',
    dimensions: 'Ø 32 × 44 cm',
    origin: 'Paços de Ferreira, Portugal',
    summary: 'Three turned legs and a soft seat edge that doubles as a grip.',
    brief: 'A kitchen stool light enough to move with one hand.',
    idea: 'Three legs stay steady on uneven stone floors.',
    result: 'Four flat-pack parts assembling without tools.',
    image: hallOneImg,
    imageAlt: 'Travertine gallery hall showing minimalist furniture pieces',
  },
  {
    id: 'funghi-lamp',
    title: 'Funghi lamp',
    client: 'Luce Nord',
    category: 'Lighting',
    year: '2024',
    hallIndex: 1,
    mapX: 142,
    mapY: 16,
    material: 'Lacquered steel, opal glass',
    dimensions: 'Ø 26 × 34 cm',
    origin: 'Valencia, Spain',
    summary: 'A tapered stem and dome throwing warm downward light.',
    brief: 'A table lamp with direct task light and quiet silhouette.',
    idea: 'A thin opal ring lets the shade glow softly from within.',
    result: 'Produced in four lacquers with a base rotary dimmer.',
    image: hallTwoImg,
    imageAlt: 'Sunlit travertine gallery displaying minimalist lighting',
  },
  {
    id: 'casa-bianca',
    title: 'Casa Bianca',
    client: 'Casa Bianca',
    category: 'Spatial',
    year: '2022',
    hallIndex: 2,
    mapX: 204,
    mapY: 44,
    material: 'Lime plaster, local stone',
    dimensions: '140 m²',
    origin: 'Comporta, Portugal',
    summary:
      'A courtyard house in plaster and shadow—the origin of this museum’s skylights.',
    brief: 'A coastal courtyard house built to stay cool in summer.',
    idea: 'Thick curved walls shade the court around one sky aperture.',
    result: 'A calm space shaped by late-afternoon shadow.',
    image: hallThreeImg,
    imageAlt: 'Curved lime plaster courtyard opening to Mediterranean blue sky',
  },
];

const JOURNAL_ENTRIES = [
  {
    id: 'shadow',
    title: 'Designing with shadow',
    date: 'October 2026',
    lead: 'Why I judge a form at five in the afternoon, never at noon.',
    body: 'A shape tells the truth when the light is low. Models sit on a west-facing shelf; if a curve still feels calm at five o’clock, it stays.',
  },
  {
    id: 'colour',
    title: 'Colour from the street',
    date: 'August 2026',
    lead: 'The best palettes are already weathered on somebody’s wall.',
    body: 'Faded shutters and sun-bleached lime plaster have been tested by decades of light. I match them in lacquer beside raw wood and steel.',
  },
  {
    id: 'handles',
    title: 'Stairs, handles and the hand',
    date: 'May 2026',
    lead: 'A good handle and a good stair solve the same proportion.',
    body: 'Both meet the body in motion and are noticed only when wrong. Quiet stair measurements often return inside a kettle grip.',
  },
  {
    id: 'building',
    title: 'A building is a big object',
    date: 'February 2026',
    lead: 'What architects taught me about designing small things.',
    body: 'Architects think about arrival and threshold. A teapot also has an approach, a room inside it, and a clean exit at the spout.',
  },
];

const SERVICES = [
  {
    num: '01.',
    title: 'Object & Furniture Design',
    desc: 'Tableware, lighting, seating, and domestic hardware from first sketch to foundry tooling.',
  },
  {
    num: '02.',
    title: 'Material Prototyping',
    desc: 'Full-scale plaster, timber, and cast-metal studies tested in natural directional daylight.',
  },
  {
    num: '03.',
    title: 'Exhibition & Spatial Direction',
    desc: 'Monographs, trade-fair pavilions, and interactive 3D digital galleries for design houses.',
  },
];

const NAV_ITEMS: { id: DrawerSection; label: string }[] = [
  { id: null, label: 'Museum' },
  { id: 'collection', label: 'Collection' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'journal', label: 'Journal' },
  { id: 'contact', label: 'Contact' },
];

export const MarenHoltTemplate: React.FC<MarenHoltTemplateProps> = ({
  isFull,
  isMobile,
}) => {
  const stageRef = useRef<HTMLElement | null>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [enteredMuseum, setEnteredMuseum] = useState(false);
  const [activeObjectIdx, setActiveObjectIdx] = useState(0);
  const [drawerSection, setDrawerSection] = useState<DrawerSection>(null);
  const [inspectedObjectId, setInspectedObjectId] = useState<string | null>(
    null
  );
  const [openJournalId, setOpenJournalId] = useState<string>('shadow');

  // Validated contact form
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const currentObject = OBJECTS[activeObjectIdx];
  const currentHall = HALLS[currentObject.hallIndex];
  const inspectedObject = inspectedObjectId
    ? OBJECTS.find((o) => o.id === inspectedObjectId) ?? null
    : null;

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!isFull || e.pointerType === 'touch') return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx, y: ny });
  };

  const stepObject = (delta: number) => {
    setEnteredMuseum(true);
    setActiveObjectIdx((prev) => (prev + delta + OBJECTS.length) % OBJECTS.length);
  };

  const openObjectDetail = (obj: MuseumObject) => {
    const idx = OBJECTS.findIndex((o) => o.id === obj.id);
    if (idx >= 0) setActiveObjectIdx(idx);
    setEnteredMuseum(true);
    setInspectedObjectId(obj.id);
    setDrawerSection('collection');
  };

  const handleNavClick = (section: DrawerSection) => {
    if (!isFull) return;
    if (section === null) {
      setDrawerSection(null);
      setInspectedObjectId(null);
      return;
    }
    setInspectedObjectId(null);
    setDrawerSection(section);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Enter a valid email address.');
      return;
    }
    if (note.trim().length < 6) {
      setFormError('Include a short project note.');
      return;
    }
    setFormError(null);
    setSent(true);
  };

  return (
    <div className="w-full bg-[#EFECE4] text-[#171614] antialiased selection:bg-[#171614] selection:text-[#FAF8F4]">
      <section
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setParallax({ x: 0, y: 0 })}
        className={`relative w-full overflow-hidden bg-[#E9E4D8] ${
          isFull ? (isMobile ? 'h-[660px]' : 'h-[640px]') : 'h-[654px]'
        }`}
      >
        {/* Full-Bleed Sunlit 3D Travertine Museum Interior */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src={currentHall.image}
            alt={currentHall.alt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center transition-all duration-500 ease-out will-change-transform"
            style={{
              transform: isFull
                ? `scale(1.06) translate3d(${(-parallax.x * 24).toFixed(1)}px, ${(-parallax.y * 14).toFixed(1)}px, 0)`
                : 'scale(1.03)',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(23,22,20,0.08) 0%, transparent 24%, transparent 72%, rgba(23,22,20,0.16) 100%)',
            }}
          />
        </div>

        {/* Top Bar: Left Wordmark + Right Floating Ivory Menu Strip */}
        <header
          className={`relative z-20 flex items-start justify-between gap-4 ${
            isMobile ? 'p-4' : 'px-7 pt-6'
          }`}
        >
          {isFull ? (
            <button
              type="button"
              onClick={() => {
                setDrawerSection(null);
                setInspectedObjectId(null);
                setEnteredMuseum(false);
                setActiveObjectIdx(0);
              }}
              className="rounded-sm bg-[#FAF8F4]/70 px-2.5 py-1 text-[16px] font-semibold tracking-[-0.03em] text-[#171614] backdrop-blur-sm whitespace-nowrap shrink-0"
            >
              Maren Holt
            </button>
          ) : (
            <span className="text-[17px] font-semibold tracking-[-0.03em] text-[#171614] whitespace-nowrap shrink-0">
              Maren Holt
            </span>
          )}

          {/* Right Column: Menu Strip + Live SVG Floor Plan Widget (hidden while drawer is open) */}
          {drawerSection === null && (
            <div className="flex flex-col items-end gap-2.5">
              {!isMobile ? (
                <nav
                  aria-label="Maren Holt museum navigation"
                  className="flex items-center gap-5 bg-[#FAF8F4]/95 px-5 py-2.5 text-[12.5px] font-medium text-[#171614] shadow-[0_8px_24px_-10px_rgba(23,22,20,0.18)] backdrop-blur-md"
                >
                  {NAV_ITEMS.map((item) => {
                    const isActive = drawerSection === item.id;
                    return isFull ? (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => handleNavClick(item.id)}
                        className={`border-b pb-0.5 transition-colors whitespace-nowrap shrink-0 ${
                          isActive
                            ? 'border-[#171614] text-[#171614]'
                            : 'border-transparent text-[#57544E] hover:text-[#171614]'
                        }`}
                      >
                        {item.label}
                      </button>
                    ) : (
                      <span
                        key={item.label}
                        className={`border-b pb-0.5 whitespace-nowrap shrink-0 ${
                          item.id === null
                            ? 'border-[#171614] text-[#171614]'
                            : 'border-transparent text-[#57544E]'
                        }`}
                      >
                        {item.label}
                      </span>
                    );
                  })}
                </nav>
              ) : (
                <button
                  type="button"
                  onClick={() => setDrawerSection('collection')}
                  className="bg-[#FAF8F4]/95 px-3.5 py-2 text-[12px] font-medium text-[#171614] shadow-sm"
                >
                  Menu
                </button>
              )}

              {/* Interactive Three-Hall Floor Plan Mini-Map */}
              {!isMobile && (
                <div
                  aria-label="Museum floor plan"
                  className="w-[236px] bg-[#FAF8F4]/95 p-3 shadow-[0_12px_30px_-12px_rgba(23,22,20,0.2)] backdrop-blur-md"
                >
                  <svg
                    viewBox="0 0 228 60"
                    className="h-[54px] w-full"
                    role="img"
                    aria-label={`Floor plan showing ${currentHall.name}`}
                  >
                    {/* Organic Three-Hall Museum Architectural Outline */}
                    <path
                      d="M 10,12 C 38,4 66,4 88,18 C 102,26 116,10 138,10 C 160,10 174,26 190,14 C 204,4 218,12 220,28 C 222,46 206,54 188,48 C 170,42 156,54 134,50 C 112,46 98,38 78,48 C 56,56 26,52 10,40 Z"
                      fill="#F0ECE3"
                      stroke="#171614"
                      strokeWidth="1.15"
                    />
                    {/* Sculptural center plinths */}
                    <circle cx="48" cy="30" r="8" fill="#DCD6C9" />
                    <circle cx="132" cy="30" r="6" fill="#DCD6C9" />
                    <rect x="192" y="24" width="10" height="10" fill="#DCD6C9" />

                    {/* Clickable Object Positions */}
                    {OBJECTS.map((obj, idx) => {
                      const isCurrent = idx === activeObjectIdx;
                      return (
                        <g
                          key={obj.id}
                          className={isFull ? 'cursor-pointer' : undefined}
                          onClick={
                            isFull
                              ? () => {
                                  setEnteredMuseum(true);
                                  setActiveObjectIdx(idx);
                                }
                              : undefined
                          }
                        >
                          <circle
                            cx={obj.mapX}
                            cy={obj.mapY}
                            r={isCurrent ? 4.5 : 2.6}
                            fill={isCurrent ? '#171614' : '#8E887E'}
                          />
                        </g>
                      );
                    })}
                  </svg>

                  <div className="mt-2 flex items-center justify-between border-t border-[#171614]/12 pt-2 text-[11.5px] font-medium text-[#171614]">
                    {isFull ? (
                      <>
                        <button
                          type="button"
                          onClick={() => stepObject(-1)}
                          className="transition-opacity hover:opacity-60"
                        >
                          Previous
                        </button>
                        <span className="font-mono text-[10px] text-[#7A756B] tabular-nums">
                          {String(activeObjectIdx + 1).padStart(2, '0')} /{' '}
                          {String(OBJECTS.length).padStart(2, '0')}
                        </span>
                        <button
                          type="button"
                          onClick={() => stepObject(1)}
                          className="transition-opacity hover:opacity-60"
                        >
                          Next
                        </button>
                      </>
                    ) : (
                      <>
                        <span>Previous</span>
                        <span>Next</span>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </header>

        {/* Bottom-Left Architectural Museum Placard OR Active Object Plaque */}
        <div
          className={`absolute bottom-0 left-0 z-10 ${
            isMobile ? 'right-0 p-4' : 'p-7'
          }`}
        >
          {!enteredMuseum || !isFull ? (
            <div className="max-w-[332px] bg-[#FAF8F4]/95 p-6 shadow-[0_18px_40px_-14px_rgba(23,22,20,0.24)] backdrop-blur-md">
              <h1
                className={`font-medium tracking-[-0.035em] text-[#171614] ${
                  isMobile
                    ? 'text-[26px] leading-[1.08]'
                    : 'text-[31px] leading-[1.08]'
                }`}
              >
                Maren Holt,
                <br />
                object designer
              </h1>
              <p className="mt-2.5 text-[13px] leading-[1.5] text-[#57544E]">
                Twelve objects in three sunlit halls. Walk in and open any of
                them.
              </p>
              {isFull ? (
                <button
                  type="button"
                  onClick={() => setEnteredMuseum(true)}
                  className="mt-4 inline-flex h-9 items-center bg-[#171614] px-4 text-[12px] font-medium text-[#FAF8F4] transition-opacity hover:opacity-85"
                >
                  Enter the museum
                </button>
              ) : (
                <span className="mt-4 inline-flex h-9 items-center bg-[#171614] px-4 text-[12px] font-medium text-[#FAF8F4]">
                  Enter the museum
                </span>
              )}
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-3 bg-[#FAF8F4]/95 px-4 py-3 shadow-[0_14px_32px_-12px_rgba(23,22,20,0.22)] backdrop-blur-md">
              <div>
                <p className="font-mono text-[10px] text-[#7A756B]">
                  {currentHall.name}
                </p>
                <p className="text-[14px] font-semibold tracking-tight text-[#171614]">
                  {currentObject.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => openObjectDetail(currentObject)}
                className="inline-flex h-8 items-center gap-1.5 bg-[#171614] px-3 text-[11.5px] font-medium text-[#FAF8F4] transition-opacity hover:opacity-85"
              >
                <span>Inspect</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              {isMobile && (
                <div className="ml-auto flex items-center gap-2 text-[11.5px] font-medium">
                  <button
                    type="button"
                    onClick={() => stepObject(-1)}
                    className="border border-[#171614]/20 px-2.5 py-1"
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => stepObject(1)}
                    className="border border-[#171614]/20 px-2.5 py-1"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Calm Architectural Side Panel (Opens without leaving the sunlit room) */}
        {isFull && drawerSection !== null && (
          <aside
            aria-label={`Maren Holt ${drawerSection} panel`}
            className={`absolute top-0 right-0 bottom-0 z-30 flex flex-col border-l border-[#171614]/12 bg-[#FAF8F4] shadow-[-20px_0_50px_-14px_rgba(23,22,20,0.22)] ${
              isMobile ? 'left-0' : 'w-[420px]'
            }`}
          >
            <div className="flex items-center justify-between border-b border-[#171614]/10 px-6 py-4">
              <div className="flex items-center gap-3 text-[12px] font-medium">
                {isMobile && (
                  <div className="flex items-center gap-3 overflow-x-auto">
                    {NAV_ITEMS.filter((n) => n.id !== null).map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => handleNavClick(item.id)}
                        className={`whitespace-nowrap ${
                          drawerSection === item.id
                            ? 'text-[#171614] underline underline-offset-4'
                            : 'text-[#7A756B]'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
                {!isMobile && (
                  <span className="capitalize tracking-tight text-[#171614]">
                    {inspectedObject ? inspectedObject.title : drawerSection}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => {
                  if (inspectedObject) {
                    setInspectedObjectId(null);
                  } else {
                    setDrawerSection(null);
                  }
                }}
                aria-label={
                  inspectedObject ? 'Back to collection' : 'Close museum panel'
                }
                className="flex h-7 w-7 items-center justify-center text-[#57544E] transition-colors hover:text-[#171614]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {/* COLLECTION LIST OR SINGLE OBJECT STUDY */}
              {drawerSection === 'collection' && !inspectedObject && (
                <div className="divide-y divide-[#171614]/10">
                  {OBJECTS.map((obj, idx) => (
                    <button
                      key={obj.id}
                      type="button"
                      onClick={() => openObjectDetail(obj)}
                      className="flex w-full items-center gap-3.5 py-3 text-left transition-colors hover:bg-[#171614]/[0.03]"
                    >
                      <img
                        src={obj.image}
                        alt={obj.imageAlt}
                        referrerPolicy="no-referrer"
                        className="h-12 w-16 shrink-0 object-cover bg-[#E9E4D8]"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-[13.5px] font-medium text-[#171614]">
                          {obj.title}
                        </p>
                        <p className="text-[11.5px] text-[#7A756B]">
                          {obj.category} · {obj.origin}
                        </p>
                      </div>
                      <span className="font-mono text-[11px] text-[#7A756B] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {drawerSection === 'collection' && inspectedObject && (
                <div className="space-y-4">
                  <img
                    src={inspectedObject.image}
                    alt={inspectedObject.imageAlt}
                    referrerPolicy="no-referrer"
                    className="aspect-[4/3] w-full object-cover bg-[#E9E4D8]"
                  />
                  <div className="flex items-baseline justify-between">
                    <h2 className="text-[20px] font-medium tracking-tight text-[#171614]">
                      {inspectedObject.title}
                    </h2>
                    <span className="font-mono text-[11px] text-[#7A756B] tabular-nums">
                      {inspectedObject.year}
                    </span>
                  </div>
                  <p className="text-[13px] leading-[1.55] text-[#45423C]">
                    {inspectedObject.summary}
                  </p>

                  <dl className="grid grid-cols-2 gap-3 border-y border-[#171614]/10 py-3 text-[12px]">
                    <div>
                      <dt className="text-[#7A756B]">Client</dt>
                      <dd className="mt-0.5 font-medium text-[#171614]">
                        {inspectedObject.client}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#7A756B]">Material</dt>
                      <dd className="mt-0.5 font-medium text-[#171614]">
                        {inspectedObject.material}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#7A756B]">Dimensions</dt>
                      <dd className="mt-0.5 font-mono text-[11px] text-[#171614]">
                        {inspectedObject.dimensions}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#7A756B]">Origin</dt>
                      <dd className="mt-0.5 font-medium text-[#171614]">
                        {inspectedObject.origin}
                      </dd>
                    </div>
                  </dl>

                  <div className="space-y-2.5 text-[12.5px] leading-[1.55] text-[#45423C]">
                    <p>
                      <strong className="font-medium text-[#171614]">
                        Brief.{' '}
                      </strong>
                      {inspectedObject.brief}
                    </p>
                    <p>
                      <strong className="font-medium text-[#171614]">
                        Idea.{' '}
                      </strong>
                      {inspectedObject.idea}
                    </p>
                    <p>
                      <strong className="font-medium text-[#171614]">
                        Result.{' '}
                      </strong>
                      {inspectedObject.result}
                    </p>
                  </div>
                </div>
              )}

              {/* ABOUT */}
              {drawerSection === 'about' && (
                <div className="space-y-4 text-[13.5px] leading-[1.6] text-[#45423C]">
                  <h2 className="text-[22px] font-medium tracking-tight text-[#171614]">
                    Objects shaped by daylight.
                  </h2>
                  <p>
                    Maren Holt is an independent object designer working between
                    Porto and Copenhagen across cast iron, mouth-blown glass,
                    pressed steel, and architectural lime plaster.
                  </p>
                  <p>
                    Every piece is tested in physical scale beside a west-facing
                    window before entering production with European workshops.
                  </p>
                </div>
              )}

              {/* SERVICES */}
              {drawerSection === 'services' && (
                <div className="divide-y divide-[#171614]/10">
                  {SERVICES.map((srv) => (
                    <div key={srv.num} className="py-4 first:pt-0">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-[11px] text-[#7A756B] tabular-nums">
                          {srv.num}
                        </span>
                        <h3 className="text-[14.5px] font-medium text-[#171614]">
                          {srv.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 pl-6 text-[13px] leading-[1.55] text-[#57544E]">
                        {srv.desc}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* JOURNAL */}
              {drawerSection === 'journal' && (
                <div className="divide-y divide-[#171614]/10">
                  {JOURNAL_ENTRIES.map((post) => {
                    const isOpen = openJournalId === post.id;
                    return (
                      <div key={post.id} className="py-3.5 first:pt-0">
                        <button
                          type="button"
                          onClick={() =>
                            setOpenJournalId(isOpen ? '' : post.id)
                          }
                          aria-expanded={isOpen}
                          className="block w-full text-left"
                        >
                          <p className="font-mono text-[10.5px] text-[#7A756B]">
                            {post.date}
                          </p>
                          <h3 className="mt-0.5 text-[14.5px] font-medium text-[#171614]">
                            {post.title}
                          </h3>
                          <p className="mt-1 text-[12.5px] text-[#57544E]">
                            {post.lead}
                          </p>
                        </button>
                        {isOpen && (
                          <p className="mt-2.5 border-t border-[#171614]/8 pt-2.5 text-[12.5px] leading-[1.6] text-[#45423C]">
                            {post.body}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* CONTACT */}
              {drawerSection === 'contact' && (
                <div>
                  {sent ? (
                    <div className="border border-[#171614]/15 bg-[#F2EFE8] p-4 text-[13px]">
                      <div className="flex items-center gap-2 font-medium text-[#171614]">
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Message received</span>
                      </div>
                      <p className="mt-1.5 text-[#57544E]">
                        Studio will reply to {email}.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSent(false);
                          setEmail('');
                          setNote('');
                        }}
                        className="mt-3 text-[12px] font-medium text-[#171614] underline underline-offset-4"
                      >
                        Write another
                      </button>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleContactSubmit}
                      noValidate
                      className="space-y-4"
                    >
                      <p className="text-[13px] leading-[1.55] text-[#57544E]">
                        Commissions, edition inquiries, and exhibition loans.
                      </p>
                      <div>
                        <label
                          htmlFor="maren-email"
                          className="block text-[11.5px] text-[#7A756B]"
                        >
                          Email
                        </label>
                        <input
                          id="maren-email"
                          type="email"
                          maxLength={120}
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@studio.com"
                          className="mt-1 h-9 w-full border-b border-[#171614]/25 bg-transparent text-[13px] text-[#171614] placeholder:text-[#9A948A] focus:border-[#171614] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="maren-note"
                          className="block text-[11.5px] text-[#7A756B]"
                        >
                          Note
                        </label>
                        <textarea
                          id="maren-note"
                          rows={3}
                          maxLength={240}
                          value={note}
                          onChange={(e) => setNote(e.target.value)}
                          placeholder="Object commission or timeline"
                          className="mt-1 w-full resize-none border-b border-[#171614]/25 bg-transparent py-1.5 text-[13px] text-[#171614] placeholder:text-[#9A948A] focus:border-[#171614] focus:outline-none"
                        />
                      </div>
                      {formError && (
                        <p role="alert" className="text-[12px] text-[#B91C1C]">
                          {formError}
                        </p>
                      )}
                      <button
                        type="submit"
                        className="inline-flex h-9 items-center bg-[#171614] px-4 text-[12px] font-medium text-[#FAF8F4] transition-opacity hover:opacity-85"
                      >
                        Send note
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>
          </aside>
        )}
      </section>
    </div>
  );
};
