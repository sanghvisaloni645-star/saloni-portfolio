import React, { useState } from 'react';
import { OBSESSIONS } from '../data/portfolioData';
import { BlossomIcon } from './EditorialOrnaments';

export function ObsessionsSection() {
  const [pinnedIndex, setPinnedIndex] = useState<number>(0);

  return (
    <section id="moodboard" className="py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between border-b border-[#E6D5D5] pb-6">
          <div>
            <p className="text-xs font-medium text-[#6E1D32]">Personal Inspiration Board</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#2B2121] sm:text-4xl">
              Currently Obsessed With...
            </h2>
          </div>
          <p className="max-w-md text-sm italic font-serif text-[#5C4949]">
            A little corner of aesthetics, campaign notes, and creative curiosity.
          </p>
        </div>

        {/* Pinterest-inspired Moodboard Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {OBSESSIONS.map((item, idx) => {
            const isPinned = pinnedIndex === idx;
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => setPinnedIndex(idx)}
                className={`group flex flex-col justify-between rounded-2xl border p-6 text-left transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-[#6E1D32] ${
                  idx === 0 ? 'sm:col-span-2' : ''
                } ${
                  isPinned
                    ? 'border-[#6E1D32] bg-[#FFFFFF] shadow-[0_12px_32px_rgba(110,29,50,0.08)]'
                    : 'border-[#E6D5D5] bg-[#FFFFFF] hover:border-[#C07D87]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-[#856A6A]">{item.mood}</span>
                    <span
                      className="h-4 w-4 rounded-full border border-black/10 shrink-0"
                      style={{ backgroundColor: item.swatch }}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-medium text-[#2B2121] group-hover:text-[#6E1D32] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C4949]">{item.note}</p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#E6D5D5]/70 pt-3 text-xs text-[#6E1D32]">
                  <span>{isPinned ? 'Saved to spotlight' : 'Inspect mood note'}</span>
                  <BlossomIcon className="h-4 w-4 text-[#C07D87]" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
