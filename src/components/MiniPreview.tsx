import React from 'react';
import { DesignTokens } from '../types/skill';

interface MiniPreviewProps {
  tokens: DesignTokens;
  variant: string;
  title?: string;
}

export function tokensToCssVars(tokens: DesignTokens): React.CSSProperties {
  return {
    '--ds-bg': tokens.bg,
    '--ds-surface': tokens.surface,
    '--ds-text': tokens.text,
    '--ds-muted': tokens.muted,
    '--ds-primary': tokens.primary,
    '--ds-primary-text': tokens.primaryText,
    '--ds-border': tokens.border,
    '--ds-radius': tokens.radius,
    '--ds-shadow': tokens.shadow,
    '--ds-font-display': tokens.fontDisplay,
    '--ds-font-body': tokens.fontBody,
  } as React.CSSProperties;
}

export const MiniPreview: React.FC<MiniPreviewProps> = ({
  tokens,
  variant,
  title = 'Workspace',
}) => {
  const scopeStyle = tokensToCssVars(tokens);

  if (variant === 'claymorphism') {
    return (
      <div
        className="ds-preview-scope flex aspect-[16/10] w-full flex-col justify-between p-4 select-none"
        data-variant="claymorphism"
        style={scopeStyle}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#7C3AED] shadow-inner" />
            <span className="ds-display text-xs font-bold tracking-tight">
              Clay Studio
            </span>
          </div>
          <span
            className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold"
            style={{ backgroundColor: '#D1FAE5', color: '#065F46' }}
          >
            98% Synced
          </span>
        </div>

        <div className="ds-surface p-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="ds-muted text-[10px] font-medium">Weekly Focus</p>
              <p className="ds-display mt-0.5 text-lg font-bold tabular-nums">
                14.5 hrs
              </p>
            </div>
            <div className="flex gap-1.5">
              <span className="ds-btn-secondary inline-flex items-center px-2.5 py-1 text-[10px] font-semibold">
                Share
              </span>
              <span className="ds-btn-primary inline-flex items-center px-3 py-1 text-[10px] font-semibold">
                Start
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'editorial-print') {
    return (
      <div
        className="ds-preview-scope flex aspect-[16/10] w-full flex-col justify-between p-4 select-none"
        data-variant="editorial-print"
        style={scopeStyle}
      >
        <div
          className="flex items-center justify-between pb-1.5"
          style={{
            borderTop: '2px solid #161514',
            borderBottom: '1px solid #C9C2B6',
            paddingTop: '6px',
          }}
        >
          <span className="text-[9px] font-semibold tracking-[0.14em] uppercase">
            No. 42 · Review
          </span>
          <span className="text-[9px] font-semibold" style={{ color: '#B8291E' }}>
            Autumn Issue
          </span>
        </div>

        <div className="ds-surface p-3">
          <p className="ds-display text-base leading-tight font-medium">
            The Architecture of Restraint
          </p>
          <div className="mt-2.5 flex items-center justify-between pt-2" style={{ borderTop: '1px solid #C9C2B6' }}>
            <span className="ds-muted text-[10px]">6 min essay · Folio IV</span>
            <span className="ds-btn-primary px-2.5 py-1 text-[10px] font-medium">
              Read Issue
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'retro-pixel') {
    return (
      <div
        className="ds-preview-scope flex aspect-[16/10] w-full flex-col justify-between p-4 select-none"
        data-variant="retro-pixel"
        style={scopeStyle}
      >
        <div className="flex items-center justify-between text-[10px] font-bold">
          <span>P1 · LVL 08</span>
          <span
            className="px-1.5 py-0.5 text-[9px]"
            style={{
              backgroundColor: '#FFE156',
              border: '2px solid #1B192E',
              color: '#1B192E',
            }}
          >
            +420 XP
          </span>
        </div>

        <div className="ds-surface p-3">
          <div className="flex items-center justify-between text-[10px] font-bold">
            <span>HP ENERGY</span>
            <span className="tabular-nums">80/100</span>
          </div>
          <div
            className="mt-1.5 grid grid-cols-5 gap-1 p-0.5"
            style={{ border: '2px solid #1B192E', backgroundColor: '#F4EFE0' }}
          >
            {[0, 1, 2, 3, 4].map((seg) => (
              <span
                key={seg}
                className="h-2.5"
                style={{
                  backgroundColor: seg < 4 ? '#19A974' : 'transparent',
                }}
              />
            ))}
          </div>
          <div className="mt-2.5 flex items-center justify-between">
            <span className="ds-muted text-[9px]">QUEST READY</span>
            <span className="ds-btn-primary px-2.5 py-1 text-[9px] font-bold">
              PLAY
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'swiss-brutalist') {
    return (
      <div
        className="ds-preview-scope flex aspect-[16/10] w-full flex-col justify-between p-4 select-none"
        data-variant="swiss-brutalist"
        style={scopeStyle}
      >
        <div className="flex items-center justify-between border-b-[1.5px] border-black pb-1.5">
          <span className="font-mono text-[10px] font-bold">GRID 04 / CH</span>
          <span className="font-mono text-[10px] font-bold" style={{ color: '#E62019' }}>
            2026.12
          </span>
        </div>

        <div className="grid grid-cols-12 ds-surface">
          <div className="col-span-7 border-r-[1.5px] border-black p-2.5">
            <p className="ds-display text-sm font-bold leading-none tracking-[-0.04em]">
              TYPOGRAPHY
              <br />
              SYSTEM
            </p>
            <p className="ds-muted mt-1.5 font-mono text-[9px]">01. FORM</p>
          </div>
          <div className="col-span-5 flex flex-col justify-between p-2.5">
            <span className="font-mono text-base font-bold tabular-nums leading-none">
              94.2
            </span>
            <span className="ds-btn-primary mt-2 inline-block px-2 py-1 text-center text-[9px]">
              INDEX
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'kyoto-minimal') {
    return (
      <div
        className="ds-preview-scope flex aspect-[16/10] w-full flex-col justify-between p-5 select-none"
        data-variant="kyoto-minimal"
        style={scopeStyle}
      >
        <div className="flex items-center justify-between">
          <span className="ds-muted text-[10px] tracking-[0.1em]">
            KYOTO ARCHIVE
          </span>
          <span className="ds-muted text-[10px]">静 · 04</span>
        </div>

        <div className="ds-surface px-4 py-3.5">
          <p className="ds-display text-sm font-normal">Morning Tea Notes</p>
          <div
            className="mt-3 flex items-center justify-between pt-2.5"
            style={{ borderTop: '1px solid #DFDBD0' }}
          >
            <span className="ds-muted text-[10px]">Matcha · 72°C</span>
            <span className="ds-btn-primary px-3 py-1 text-[10px] font-medium">
              Archive
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'industrial-hardware') {
    return (
      <div
        className="ds-preview-scope flex aspect-[16/10] w-full flex-col justify-between p-4 select-none"
        data-variant="industrial-hardware"
        style={scopeStyle}
      >
        <div className="flex items-center justify-between font-mono text-[9px] tracking-widest uppercase">
          <span>OP-01 DECK</span>
          <span className="tabular-nums text-[#64625C]">124.0 BPM</span>
        </div>

        <div className="ds-surface flex items-center justify-between gap-3 p-3">
          {/* Recessed Hardware Dial */}
          <div className="flex items-center gap-2.5">
            <div
              className="relative flex h-11 w-11 items-center justify-center rounded-full"
              style={{
                backgroundColor: '#E3E1DB',
                border: '1px solid #C5C2B8',
                boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.12)',
              }}
            >
              <div
                className="flex h-7 w-7 items-start justify-center rounded-full pt-1"
                style={{
                  backgroundColor: '#F4F3EF',
                  border: '1px solid #CECCC4',
                  boxShadow: '0 2px 3px rgba(0,0,0,0.12)',
                }}
              >
                <span className="h-2 w-0.5 rounded-full bg-[#F04E23]" />
              </div>
            </div>
            <div>
              <p className="font-mono text-[9px] uppercase text-[#64625C]">
                GAIN
              </p>
              <p className="font-mono text-sm font-semibold tabular-nums">
                +4.2 dB
              </p>
            </div>
          </div>

          <span className="ds-btn-primary px-3 py-1.5 text-[9px] font-semibold">
            REC
          </span>
        </div>
      </div>
    );
  }

  if (variant === 'bauhaus-geometric') {
    return (
      <div
        className="ds-preview-scope flex aspect-[16/10] w-full flex-col justify-between p-4 select-none"
        data-variant="bauhaus-geometric"
        style={scopeStyle}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-[#D92B2B] border-[1.5px] border-[#111111]" />
            <span className="h-3 w-3 bg-[#1B49A8] border-[1.5px] border-[#111111]" />
            <span className="h-3 w-3 bg-[#EAB308] border-[1.5px] border-[#111111]" />
          </div>
          <span className="text-[10px] font-bold tracking-wider uppercase">
            DESSAU 1926
          </span>
        </div>

        <div className="ds-surface p-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="ds-display text-sm font-bold leading-tight">
                Modular Form
              </p>
              <p className="ds-muted mt-0.5 text-[10px]">Grid 3 · Primary</p>
            </div>
            <div className="flex gap-1.5">
              <span className="ds-btn-secondary px-2 py-1 text-[9px]">INFO</span>
              <span className="ds-btn-primary px-2.5 py-1 text-[9px]">OPEN</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'frosted-bento') {
    return (
      <div
        className="ds-preview-scope flex aspect-[16/10] w-full flex-col justify-between p-4 select-none"
        data-variant="frosted-bento"
        style={scopeStyle}
      >
        <div className="flex items-center justify-between">
          <span className="ds-display text-xs font-semibold">Bento Daylight</span>
          <span
            className="rounded-full px-2 py-0.5 text-[10px] font-medium"
            style={{
              backgroundColor: 'rgba(255,255,255,0.75)',
              border: '1px solid rgba(255,255,255,0.9)',
              color: '#0F172A',
            }}
          >
            +18.4%
          </span>
        </div>

        <div className="grid grid-cols-5 gap-2">
          <div className="ds-surface col-span-3 p-2.5">
            <p className="ds-muted text-[9px]">Active Flows</p>
            <p className="ds-display mt-0.5 text-base font-bold tabular-nums">
              1,284
            </p>
          </div>
          <div className="ds-surface col-span-2 flex flex-col justify-between p-2.5">
            <p className="ds-muted text-[9px]">Deploy</p>
            <span
              className="ds-btn-primary mt-1.5 inline-block px-2 py-1 text-center text-[10px] font-semibold"
              style={{ borderRadius: '10px' }}
            >
              Launch
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'obsidian-saas') {
    return (
      <div
        className="ds-preview-scope flex aspect-[16/10] w-full flex-col justify-between p-4 select-none"
        data-variant="obsidian-saas"
        style={scopeStyle}
      >
        <div className="flex items-center justify-between">
          <span className="ds-display text-xs font-semibold tracking-tight text-[#F4F5F7]">
            Linearity Cloud
          </span>
          <span className="font-mono text-[10px] tabular-nums text-[#94A3B8]">
            99.98% uptime
          </span>
        </div>

        <div className="ds-surface p-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="ds-muted text-[10px]">Build Latency</p>
              <p className="mt-0.5 font-mono text-base font-semibold tabular-nums text-[#F4F5F7]">
                142 ms
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="ds-btn-secondary px-2.5 py-1 text-[10px] font-medium">
                Logs
              </span>
              <span className="ds-btn-primary px-3 py-1 text-[10px] font-semibold">
                Deploy
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'monolith-folio') {
    return (
      <div
        className="ds-preview-scope flex aspect-[16/10] w-full flex-col justify-between p-4 select-none"
        data-variant="monolith-folio"
        style={scopeStyle}
      >
        <div className="flex items-baseline justify-between">
          <span className="ds-display text-xl font-bold tracking-[-0.04em] leading-none text-[#0A0A0A]">
            MONOLITH
          </span>
          <span className="ds-muted font-mono text-[10px] tabular-nums">
            ZRH / 26
          </span>
        </div>

        <div className="ds-surface p-3">
          <div className="flex items-center justify-between border-b border-[#E2E2DF] pb-1.5 text-[10px]">
            <span className="font-semibold text-[#0A0A0A]">01. Nord Archive</span>
            <span className="ds-muted font-mono tabular-nums">Identity · 2026</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-[10px]">
            <span className="font-semibold text-[#0A0A0A]">02. Kunsthalle</span>
            <span className="ds-btn-primary px-2.5 py-0.5 text-[9px] font-medium">
              View Index
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'cinema-noir') {
    return (
      <div
        className="ds-preview-scope flex aspect-[16/10] w-full flex-col justify-between p-4 select-none"
        data-variant="cinema-noir"
        style={scopeStyle}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[9px] tracking-[0.14em] uppercase text-[#B8A699]">
            REEL 04 · 35MM
          </span>
          <span className="font-mono text-[9px] tabular-nums text-[#F5B73B]">
            00:02:14
          </span>
        </div>

        <div className="ds-surface p-3">
          <p className="ds-display text-base leading-tight font-medium text-[#F8F2E7]">
            Nocturne in Amber
          </p>
          <div
            className="mt-2.5 flex items-center justify-between pt-2"
            style={{ borderTop: '1px solid #3A261C' }}
          >
            <span className="ds-muted text-[10px]">Dir. Studio Reel</span>
            <span className="ds-btn-primary px-3 py-1 text-[10px]">
              Play Reel
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'sandstone-atelier') {
    return (
      <div
        className="ds-preview-scope flex aspect-[16/10] w-full flex-col justify-between p-4 select-none"
        data-variant="sandstone-atelier"
        style={scopeStyle}
      >
        <div className="flex items-center justify-between">
          <span className="ds-muted text-[10px] tracking-[0.08em] uppercase">
            Atelier Forma
          </span>
          <span className="ds-muted font-mono text-[10px] tabular-nums">
            No. 18
          </span>
        </div>

        <div className="ds-surface p-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="ds-display text-sm font-medium text-[#2A241E]">
                Travertine Stool
              </p>
              <p className="ds-muted mt-0.5 text-[10px]">
                Honed limestone · 44 cm
              </p>
            </div>
            <span className="font-mono text-xs font-semibold tabular-nums text-[#2A241E]">
              €680
            </span>
          </div>
          <div className="mt-2.5 flex justify-end">
            <span className="ds-btn-primary px-3 py-1 text-[10px] font-medium">
              Inquire
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'acid-zine') {
    return (
      <div
        className="ds-preview-scope flex aspect-[16/10] w-full flex-col justify-between p-4 select-none"
        data-variant="acid-zine"
        style={scopeStyle}
      >
        <div className="flex items-center justify-between">
          <span
            className="px-2 py-0.5 font-mono text-[9px] font-bold uppercase"
            style={{
              backgroundColor: '#D9F93B',
              color: '#141413',
              border: '2px solid #141413',
            }}
          >
            ISSUE #09
          </span>
          <span className="font-mono text-[10px] font-bold text-[#FAF8F4]">
            PRINT ZINE
          </span>
        </div>

        <div className="ds-surface p-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="ds-display text-sm font-bold leading-tight text-[#141413]">
                Culture Loud
              </p>
              <p className="ds-muted mt-0.5 text-[10px]">Berlin · 48 pages</p>
            </div>
            <div className="flex gap-1.5">
              <span className="ds-btn-secondary px-2 py-1 text-[9px]">INFO</span>
              <span className="ds-btn-primary px-2.5 py-1 text-[9px]">READ</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'smoked-glass') {
    return (
      <div
        className="ds-preview-scope flex aspect-[16/10] w-full flex-col justify-between p-4 select-none"
        data-variant="smoked-glass"
        style={scopeStyle}
      >
        <div className="flex items-center justify-between">
          <span className="ds-display text-xs font-semibold text-[#F1F5F9]">
            Prism Vault
          </span>
          <span className="font-mono text-[10px] font-semibold tabular-nums text-[#38BDF8]">
            +24.6%
          </span>
        </div>

        <div className="grid grid-cols-5 gap-2">
          <div className="ds-surface col-span-3 p-2.5">
            <p className="ds-muted text-[9px]">Net Liquidity</p>
            <p className="mt-0.5 font-mono text-sm font-bold tabular-nums text-[#F1F5F9]">
              $482,910
            </p>
          </div>
          <div className="ds-surface col-span-2 flex flex-col justify-between p-2.5">
            <p className="ds-muted text-[9px]">Transfer</p>
            <span className="ds-btn-primary mt-1.5 inline-block px-2 py-1 text-center text-[10px]">
              Send
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'kinetic-studio') {
    return (
      <div
        className="ds-preview-scope flex aspect-[16/10] w-full flex-col justify-between p-4 select-none"
        data-variant="kinetic-studio"
        style={scopeStyle}
      >
        <div className="flex items-center justify-between">
          <span className="ds-display text-xs font-bold tracking-tight text-[#141413]">
            Kinetik®
          </span>
          <span className="ds-muted text-[10px] font-medium">
            2 slots open
          </span>
        </div>

        <div className="ds-surface p-3.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="ds-display text-sm font-bold tracking-tight text-[#141413]">
                Ship sharper.
              </p>
              <p className="ds-muted mt-0.5 text-[10px]">Brand &amp; Web Sprint</p>
            </div>
            <span className="ds-btn-primary px-3.5 py-1.5 text-[10px] font-semibold">
              Book Call
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'phosphor-terminal') {
    return (
      <div
        className="ds-preview-scope flex aspect-[16/10] w-full flex-col justify-between p-4 select-none"
        data-variant="phosphor-terminal"
        style={scopeStyle}
      >
        <div className="flex items-center justify-between font-mono text-[9px] text-[#6E947D]">
          <span>TTY01 · NODE_SYS</span>
          <span className="tabular-nums text-[#4ADE80]">LOAD 0.24</span>
        </div>

        <div className="ds-surface p-3">
          <div className="flex items-center justify-between font-mono text-[10px]">
            <span className="text-[#D9F2E2]">MEM ALLOC</span>
            <span className="tabular-nums text-[#4ADE80]">64.2%</span>
          </div>
          <div
            className="mt-2 h-2 w-full"
            style={{ backgroundColor: '#0A0F0C', border: '1px solid #253D2F' }}
          >
            <div className="h-full w-2/3 bg-[#4ADE80]" />
          </div>
          <div className="mt-2.5 flex items-center justify-between">
            <span className="font-mono text-[9px] text-[#6E947D]">READY</span>
            <span className="ds-btn-primary px-2.5 py-1 text-[9px]">
              RUN
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'thermal-infrared') {
    return (
      <div
        className="ds-preview-scope flex aspect-[16/10] w-full flex-col justify-between p-4 select-none"
        data-variant="thermal-infrared"
        style={scopeStyle}
      >
        <div className="flex items-center justify-between font-mono text-[9px] text-[#FFF7D6]">
          <span className="border border-[#FF6B00]/70 bg-[#0C0420]/70 px-1.5 py-0.5 font-bold">
            FLIR · +94.2°C
          </span>
          <span className="tabular-nums text-[#FFE64D]">[ 37.7°N ]</span>
        </div>

        <div className="ds-surface p-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[9px] text-[#C4A5E8]">CORE SIGNATURE</p>
              <p className="font-mono text-sm font-bold tabular-nums text-[#FFE64D]">
                PEAK 368 K
              </p>
            </div>
            <span className="ds-btn-primary px-2.5 py-1 text-[9px]">SCAN</span>
          </div>
          <div
            className="mt-2.5 h-2 w-full rounded-[2px]"
            style={{
              background:
                'linear-gradient(90deg, #0C0420 0%, #5B107D 28%, #E11D74 55%, #FF6B00 78%, #FFE64D 100%)',
            }}
          />
        </div>
      </div>
    );
  }

  if (variant === 'liquid-chrome') {
    return (
      <div
        className="ds-preview-scope flex aspect-[16/10] w-full flex-col justify-between p-4 select-none"
        data-variant="liquid-chrome"
        style={scopeStyle}
      >
        <div className="flex items-center justify-between">
          <span className="ds-display text-xs font-extrabold italic tracking-tight text-[#0F172A]">
            ✦ CHROME 2000
          </span>
          <span className="rounded-full border border-[#94A3B8] bg-white/80 px-2 py-0.5 font-mono text-[9px] font-bold text-[#1D4ED8]">
            MD-04
          </span>
        </div>

        <div className="ds-surface p-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="ds-muted font-mono text-[9px]">ALLOY SPECULAR</p>
              <p className="ds-display mt-0.5 text-sm font-extrabold tracking-tight text-[#0F172A]">
                Liquid Silver
              </p>
            </div>
            <div className="flex gap-1.5">
              <span className="ds-btn-secondary px-2.5 py-1 text-[9px] font-bold">
                SYNC
              </span>
              <span className="ds-btn-primary px-3 py-1 text-[9px] font-bold">
                PLAY
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'risograph-overprint') {
    return (
      <div
        className="ds-preview-scope flex aspect-[16/10] w-full flex-col justify-between p-4 select-none"
        data-variant="risograph-overprint"
        style={scopeStyle}
      >
        <div className="flex items-center justify-between font-mono text-[9px] font-bold text-[#0078BF]">
          <span>+ DRUM 01/02</span>
          <div className="flex items-center">
            <span className="h-3.5 w-3.5 rounded-full bg-[#FF48B0] mix-blend-multiply" />
            <span className="-ml-1.5 h-3.5 w-3.5 rounded-full bg-[#0078BF] mix-blend-multiply" />
            <span className="-ml-1.5 h-3.5 w-3.5 rounded-full bg-[#FFE800] mix-blend-multiply" />
          </div>
        </div>

        <div className="ds-surface p-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="ds-display text-sm font-bold leading-tight text-[#1E1B4B]">
                Soy Ink Press
              </p>
              <p className="ds-muted mt-0.5 font-mono text-[9px]">
                300 DPI · OVERPRINT
              </p>
            </div>
            <span className="ds-btn-primary px-2.5 py-1 font-mono text-[9px] font-bold">
              PRINT
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'architectural-blueprint') {
    return (
      <div
        className="ds-preview-scope flex aspect-[16/10] w-full flex-col justify-between p-4 select-none"
        data-variant="architectural-blueprint"
        style={scopeStyle}
      >
        <div className="flex items-center justify-between font-mono text-[9px] text-[#F0F7FF]">
          <span>SHEET A-04 · CAD</span>
          <span className="tabular-nums text-[#7DD3FC]">← 420 MM →</span>
        </div>

        <div className="ds-surface flex items-center justify-between gap-3 p-3">
          <div className="flex items-center gap-2.5">
            <svg viewBox="0 0 44 44" className="h-10 w-10 shrink-0" aria-hidden="true">
              <polygon
                points="22,4 40,14 40,32 22,42 4,32 4,14"
                fill="none"
                stroke="#F0F7FF"
                strokeWidth="1.5"
              />
              <polyline
                points="4,14 22,24 40,14"
                fill="none"
                stroke="#7DD3FC"
                strokeWidth="1.2"
              />
              <line x1="22" y1="24" x2="22" y2="42" stroke="#7DD3FC" strokeWidth="1.2" />
            </svg>
            <div>
              <p className="font-mono text-xs font-bold text-[#F0F7FF]">
                TRUSS ELEVATION
              </p>
              <p className="font-mono text-[9px] text-[#A8CCFF]">SCALE 1:50</p>
            </div>
          </div>
          <span className="ds-btn-primary px-2.5 py-1 text-[9px]">SPEC</span>
        </div>
      </div>
    );
  }

  if (variant === 'bioluminescent-abyss') {
    return (
      <div
        className="ds-preview-scope flex aspect-[16/10] w-full flex-col justify-between p-4 select-none"
        data-variant="bioluminescent-abyss"
        style={scopeStyle}
      >
        <div className="flex items-center justify-between">
          <span className="ds-display text-xs font-medium text-[#E6FFFA]">
            Abyssal Flora
          </span>
          <span className="font-mono text-[9px] tabular-nums text-[#00F5D4]">
            -3,840 M
          </span>
        </div>

        <div className="ds-surface p-3.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="ds-muted text-[9px]">Bioluminescence</p>
              <p className="ds-display mt-0.5 text-sm font-medium text-[#E6FFFA]">
                Aurelia Pulse
              </p>
            </div>
            <span className="ds-btn-primary px-3 py-1 text-[10px]">
              Observe
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'paper-cutout-collage') {
    return (
      <div
        className="ds-preview-scope flex aspect-[16/10] w-full flex-col justify-between p-4 select-none"
        data-variant="paper-cutout-collage"
        style={scopeStyle}
      >
        <div className="flex items-center justify-between">
          <span className="inline-block -rotate-2 bg-[#1D3557] px-2 py-0.5 font-mono text-[9px] font-bold text-[#FFFDF8]">
            CUTOUT #07
          </span>
          <div className="flex items-center gap-1">
            <span className="h-3.5 w-3.5 rounded-full bg-[#E63946]" />
            <span className="h-3.5 w-3.5 rotate-12 bg-[#F4A261]" />
          </div>
        </div>

        <div className="relative">
          {/* Masking Tape Tab */}
          <span
            aria-hidden="true"
            className="absolute -top-2 left-1/2 z-10 h-3 w-12 -translate-x-1/2 -rotate-3"
            style={{ backgroundColor: 'rgba(244, 162, 97, 0.7)' }}
          />
          <div className="ds-surface -rotate-1 p-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="ds-display text-sm font-bold text-[#1D3557]">
                  Studio Scrapbook
                </p>
                <p className="ds-muted text-[10px]">Gouache &amp; Kraft</p>
              </div>
              <span className="ds-btn-primary px-2.5 py-1 text-[9px] font-bold">
                PIN IT
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Custom / User-Submitted Preview using live tokens
  return (
    <div
      className="ds-preview-scope flex aspect-[16/10] w-full flex-col justify-between p-4 select-none"
      data-variant="custom"
      style={scopeStyle}
    >
      <div className="flex items-center justify-between">
        <span className="ds-display truncate pr-2 text-xs font-semibold">
          {title}
        </span>
        <span
          className="px-2 py-0.5 text-[10px] font-mono tabular-nums"
          style={{
            backgroundColor: tokens.surface,
            color: tokens.text,
            border: `1px solid ${tokens.border}`,
            borderRadius: tokens.radius,
          }}
        >
          {tokens.radius}
        </span>
      </div>

      <div className="ds-surface p-3">
        <p className="ds-muted text-[10px]">Live Token Preview</p>
        <div className="mt-2 flex items-center justify-between gap-2">
          <span className="ds-display text-sm font-semibold tabular-nums">
            99.4%
          </span>
          <div className="flex items-center gap-1.5">
            <span className="ds-btn-secondary px-2.5 py-1 text-[10px] font-medium">
              Cancel
            </span>
            <span className="ds-btn-primary px-3 py-1 text-[10px] font-semibold">
              Apply
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
