import React from 'react';
import { Maximize2 } from 'lucide-react';
import { CreativeSampleBoard } from '../data/portfolioData';

interface SampleVisualBoardProps {
  sample: CreativeSampleBoard;
  onInspect?: () => void;
  compact?: boolean;
}

export function SampleVisualBoard({ sample, onInspect, compact = false }: SampleVisualBoardProps) {
  const renderArtwork = () => {
    switch (sample.visualType) {
      case 'fitness-factory-promo':
        return (
          <div className="relative flex h-full flex-col justify-between bg-[#111111] p-5 text-white">
            <div className="flex items-center justify-between text-[11px] tracking-wider uppercase text-white/70">
              <span>Fitness Factory</span>
              <span className="text-[#DC2626] font-semibold">Membership Drive</span>
            </div>
            <div className="my-4 border-y border-white/15 py-4">
              <p className="text-xs font-medium tracking-widest uppercase text-[#DC2626]">
                Strength · Cardio · Community
              </p>
              <h5 className="mt-1 font-serif text-2xl font-bold leading-tight text-white">
                {sample.headline}
              </h5>
              <p className="mt-2 text-xs text-white/75">{sample.subcopy}</p>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 bg-[#DC2626]" aria-hidden="true" />
                <span className="h-3 w-3 bg-white" aria-hidden="true" />
                <span className="h-3 w-3 border border-white/40 bg-[#111111]" aria-hidden="true" />
              </div>
              <span className="text-[11px] font-medium text-white/80">4:5 Feed Format</span>
            </div>
          </div>
        );

      case 'fitness-factory-zumba':
        return (
          <div className="relative flex h-full flex-col justify-between bg-[#DC2626] p-5 text-white">
            <div className="flex items-center justify-between text-[11px] tracking-wider uppercase text-white/90">
              <span>Group Fitness</span>
              <span>Trainer Spotlight</span>
            </div>
            <div className="my-4">
              <h5 className="font-serif text-2xl font-bold leading-tight text-white">
                {sample.headline}
              </h5>
              <p className="mt-2 text-xs text-white/90">{sample.subcopy}</p>
            </div>
            <div className="flex items-center justify-between border-t border-white/25 pt-3 text-[11px] text-white/90">
              <span>Fitness Factory Studio</span>
              <span>Reel &amp; Story Promo</span>
            </div>
          </div>
        );

      case 'dhruv-carousel':
        return (
          <div className="relative flex h-full flex-col justify-between bg-[#1E1B18] p-5 text-[#F6EFEA]">
            <div className="flex items-center justify-between text-[11px] text-[#D9B8AE]">
              <span>Dhruv Thakkar</span>
              <span className="tabular-nums">Carousel · 01 / 06</span>
            </div>
            <div className="my-4 space-y-2.5">
              <p className="text-[11px] uppercase tracking-wider text-[#D97757]">
                Evidence-Based Fitness
              </p>
              <h5 className="font-serif text-xl font-semibold leading-snug text-[#F6EFEA]">
                {sample.headline}
              </h5>
              <div className="grid grid-cols-3 gap-2 pt-2">
                <div className="rounded border border-white/15 bg-white/5 p-2 text-[10px] text-white/80">
                  01. Progressive Overload
                </div>
                <div className="rounded border border-white/15 bg-white/5 p-2 text-[10px] text-white/80">
                  02. Protein Target
                </div>
                <div className="rounded border border-white/15 bg-white/5 p-2 text-[10px] text-white/80">
                  03. Sleep Hygiene
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between text-[11px] text-[#D9B8AE]">
              <span>Swipe for breakdown</span>
              <span>Saveable Post</span>
            </div>
          </div>
        );

      case 'dhruv-reel':
        return (
          <div className="relative flex h-full flex-col justify-between bg-[#F4E6E6] p-5 text-[#2B2121]">
            <div className="flex items-center justify-between text-[11px] text-[#6E1D32]">
              <span>Personal Brand Reel</span>
              <span>9:16 Cover</span>
            </div>
            <div className="my-4 rounded-xl border border-[#DFC7C7] bg-white p-4">
              <p className="text-[11px] font-medium text-[#856A6A]">Hook Frame</p>
              <h5 className="mt-1 font-serif text-xl font-semibold leading-snug text-[#2B2121]">
                {sample.headline}
              </h5>
              <p className="mt-2 text-xs text-[#5C4949]">{sample.subcopy}</p>
            </div>
            <div className="flex items-center justify-between text-[11px] text-[#6B5757]">
              <span>Relatable Fitness</span>
              <span>Short-Form Edit</span>
            </div>
          </div>
        );

      case 'acerush-paddle':
        return (
          <div className="relative flex h-full flex-col justify-between bg-[#0F1115] p-5 text-white">
            <div className="flex items-center justify-between text-[11px] tracking-wider uppercase">
              <span className="text-[#FACC15] font-semibold">Acerush Sports</span>
              <span className="text-[#84CC16]">Pickleball &amp; Padel</span>
            </div>
            <div className="my-4 border-y border-white/10 py-4">
              <h5 className="font-serif text-2xl font-bold leading-tight text-[#FACC15]">
                {sample.headline}
              </h5>
              <p className="mt-2 text-xs text-white/80">{sample.subcopy}</p>
            </div>
            <div className="flex items-center justify-between text-[11px] text-white/75">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#0F1115] ring-1 ring-white/40" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FACC15]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#84CC16]" />
              </div>
              <span>Product Spotlight</span>
            </div>
          </div>
        );

      case 'acerush-tournament':
        return (
          <div className="relative flex h-full flex-col justify-between bg-[#171A21] p-5 text-white">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-wider">
              <span className="text-[#84CC16] font-semibold">Sponsorship</span>
              <span className="text-white/70">Match Day</span>
            </div>
            <div className="my-4">
              <h5 className="font-serif text-xl font-bold leading-snug text-white">
                {sample.headline}
              </h5>
              <p className="mt-2 text-xs text-[#FACC15]">{sample.subcopy}</p>
            </div>
            <div className="flex items-center justify-between border-t border-white/15 pt-3 text-[11px] text-white/80">
              <span>Acerush. Ace the Momentum.</span>
              <span>Event Creative</span>
            </div>
          </div>
        );

      case 'trutalent-campaign':
        return (
          <div className="relative flex h-full flex-col justify-between bg-[#F4E6E6] p-5 text-[#2B2121]">
            <div className="flex items-center justify-between text-[11px] text-[#6E1D32]">
              <span>Tru Talent Management</span>
              <span>Campaign Exposure</span>
            </div>
            <div className="my-4 grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-[#E6D5D5] bg-white p-3">
                <p className="text-[11px] font-medium text-[#6E1D32]">Brand 01</p>
                <p className="mt-1 font-serif text-base font-semibold text-[#2B2121]">Hunky Dory</p>
                <p className="mt-1 text-[11px] text-[#5C4949]">Campaign &amp; visual reference coordination</p>
              </div>
              <div className="rounded-lg border border-[#E6D5D5] bg-white p-3">
                <p className="text-[11px] font-medium text-[#6E1D32]">Brand 02</p>
                <p className="mt-1 font-serif text-base font-semibold text-[#2B2121]">Google Gemini</p>
                <p className="mt-1 text-[11px] text-[#5C4949]">Brand communication &amp; creative alignment</p>
              </div>
            </div>
            <div className="flex items-center justify-between text-[11px] text-[#6B5757]">
              <span>{sample.deliverableTag}</span>
              <span>Agency Coordination</span>
            </div>
          </div>
        );

      case 'greatbond-eyecare':
        return (
          <div className="relative flex h-full flex-col justify-between bg-[#FFFFFF] p-5 text-[#2B2121] border border-[#E6D5D5]">
            <div className="flex items-center justify-between text-[11px] text-[#6E1D32]">
              <span>Great Bond Media</span>
              <span>Healthcare Copy</span>
            </div>
            <div className="my-4">
              <p className="text-[11px] font-medium text-[#856A6A]">Eye-Care Awareness</p>
              <h5 className="mt-1 font-serif text-xl font-semibold leading-snug text-[#2B2121]">
                {sample.headline}
              </h5>
              <p className="mt-2 text-xs leading-relaxed text-[#5C4949]">{sample.subcopy}</p>
            </div>
            <div className="flex items-center justify-between border-t border-[#E6D5D5] pt-3 text-[11px] text-[#6B5757]">
              <span>Patient-Friendly Tone</span>
              <span>Social Copywriting</span>
            </div>
          </div>
        );

      case 'greatbond-mall':
        return (
          <div className="relative flex h-full flex-col justify-between bg-[#F4E6E6]/75 p-5 text-[#2B2121]">
            <div className="flex items-center justify-between text-[11px] text-[#6E1D32]">
              <span>Great Bond Media</span>
              <span>Lifestyle &amp; Shoots</span>
            </div>
            <div className="my-4">
              <p className="text-[11px] font-medium text-[#856A6A]">Shopping Mall Content</p>
              <h5 className="mt-1 font-serif text-xl font-semibold leading-snug text-[#2B2121]">
                {sample.headline}
              </h5>
              <p className="mt-2 text-xs leading-relaxed text-[#5C4949]">{sample.subcopy}</p>
            </div>
            <div className="flex items-center justify-between border-t border-[#DFC7C7] pt-3 text-[11px] text-[#6B5757]">
              <span>On-Location Shoots</span>
              <span>Experiential Copy</span>
            </div>
          </div>
        );

      case 'neutrendz-seo':
        return (
          <div className="relative flex h-full flex-col justify-between bg-[#2B2121] p-5 text-[#FBF8F6]">
            <div className="flex items-center justify-between text-[11px] text-[#D89CA6]">
              <span>NEUTRENDZ Internship</span>
              <span>Organic Search</span>
            </div>
            <div className="my-4 space-y-2.5">
              <h5 className="font-serif text-lg font-medium text-[#FBF8F6]">
                {sample.headline}
              </h5>
              <div className="grid grid-cols-3 gap-2 text-[11px]">
                <div className="rounded border border-white/15 bg-white/5 p-2.5">
                  <p className="text-[#D89CA6] font-medium">SEMrush</p>
                  <p className="mt-0.5 text-white/75">Keyword &amp; gap research</p>
                </div>
                <div className="rounded border border-white/15 bg-white/5 p-2.5">
                  <p className="text-[#D89CA6] font-medium">Ahrefs</p>
                  <p className="mt-0.5 text-white/75">Competitor visibility</p>
                </div>
                <div className="rounded border border-white/15 bg-white/5 p-2.5">
                  <p className="text-[#D89CA6] font-medium">GA4</p>
                  <p className="mt-0.5 text-white/75">Organic traffic audit</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between text-[11px] text-white/70">
              <span>On-Page SEO &amp; Audits</span>
              <span>Search Intent</span>
            </div>
          </div>
        );

      case 'meta-ads-funnel':
        return (
          <div className="relative flex h-full flex-col justify-between bg-[#FFFFFF] p-5 text-[#2B2121] border border-[#E6D5D5]">
            <div className="flex items-center justify-between text-[11px] text-[#6E1D32]">
              <span>Freelance Meta Ads</span>
              <span>Campaign Setup</span>
            </div>
            <div className="my-4 space-y-2">
              <div className="rounded-lg bg-[#F4E6E6]/60 px-3 py-2 text-xs">
                <span className="font-medium text-[#6E1D32]">01. Objective:</span> Awareness, Traffic &amp; Lead Generation
              </div>
              <div className="rounded-lg bg-[#F4E6E6]/60 px-3 py-2 text-xs">
                <span className="font-medium text-[#6E1D32]">02. Audience:</span> Interest, Location &amp; Demographic Sets
              </div>
              <div className="rounded-lg bg-[#F4E6E6]/60 px-3 py-2 text-xs">
                <span className="font-medium text-[#6E1D32]">03. Creative:</span> Feed 4:5 &amp; Reels 9:16 Hook Variants
              </div>
            </div>
            <div className="flex items-center justify-between text-[11px] text-[#6B5757]">
              <span>Structured Ad Architecture</span>
              <span>Paid Social</span>
            </div>
          </div>
        );

      case 'concept-nykaa':
        return (
          <div className="relative flex h-full flex-col justify-between bg-[#F9E6EA] p-5 text-[#3A1822]">
            <div className="flex items-center justify-between text-[11px] text-[#9D2449]">
              <span className="font-semibold">Self-Initiated Concept</span>
              <span>Nykaa · Beauty</span>
            </div>
            <div className="my-4">
              <p className="font-serif italic text-xs text-[#9D2449]">Unretouched Storytelling</p>
              <h5 className="mt-1 font-serif text-2xl font-semibold leading-tight text-[#3A1822]">
                {sample.headline}
              </h5>
              <p className="mt-2 text-xs text-[#5E303D]">{sample.subcopy}</p>
            </div>
            <div className="flex items-center justify-between border-t border-[#E6C5CE] pt-3 text-[11px] text-[#6E3B49]">
              <span>Real Skin &amp; Self-Expression</span>
              <span>Independent Concept</span>
            </div>
          </div>
        );

      case 'concept-wholetruth':
        return (
          <div className="relative flex h-full flex-col justify-between bg-[#FFFDF7] p-5 text-[#1F1B18] border border-[#E5DEC9]">
            <div className="flex items-center justify-between text-[11px] text-[#B45309]">
              <span className="font-semibold">Self-Initiated Concept</span>
              <span>The Whole Truth</span>
            </div>
            <div className="my-4">
              <p className="text-[11px] uppercase tracking-wider text-[#786552]">
                Ingredient Transparency
              </p>
              <h5 className="mt-1 font-serif text-2xl font-bold leading-tight text-[#1F1B18]">
                {sample.headline}
              </h5>
              <p className="mt-2 text-xs text-[#574C41]">{sample.subcopy}</p>
            </div>
            <div className="flex items-center justify-between border-t border-[#E5DEC9] pt-3 text-[11px] text-[#6B5E51]">
              <span>Honest Food Communication</span>
              <span>Independent Concept</span>
            </div>
          </div>
        );

      case 'concept-boat':
        return (
          <div className="relative flex h-full flex-col justify-between bg-[#18181B] p-5 text-[#FAFAFA]">
            <div className="flex items-center justify-between text-[11px] text-[#FDA4AF]">
              <span className="font-semibold">Self-Initiated Concept</span>
              <span>boAt · Audio Lifestyle</span>
            </div>
            <div className="my-4">
              <p className="text-[11px] uppercase tracking-wider text-[#E11D48]">
                Music &amp; Identity
              </p>
              <h5 className="mt-1 font-serif text-2xl font-bold leading-tight text-white">
                {sample.headline}
              </h5>
              <p className="mt-2 text-xs text-zinc-300">{sample.subcopy}</p>
            </div>
            <div className="flex items-center justify-between border-t border-white/15 pt-3 text-[11px] text-zinc-400">
              <span>Everyday Soundscapes</span>
              <span>Independent Concept</span>
            </div>
          </div>
        );
    }
  };

  return (
    <div
      className={`group relative overflow-hidden rounded-xl transition-transform duration-200 ${
        compact ? 'min-h-[210px]' : 'min-h-[250px]'
      } ${onInspect ? 'cursor-pointer hover:-translate-y-0.5' : ''}`}
      onClick={onInspect}
      role={onInspect ? 'button' : undefined}
      tabIndex={onInspect ? 0 : undefined}
      onKeyDown={
        onInspect
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onInspect();
              }
            }
          : undefined
      }
      aria-label={onInspect ? `Open lightbox preview for ${sample.title}` : undefined}
    >
      {renderArtwork()}
      {onInspect && (
        <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-md bg-black/55 px-2 py-1 text-[11px] text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100">
          <Maximize2 className="h-3 w-3" />
          Expand
        </span>
      )}
    </div>
  );
}
