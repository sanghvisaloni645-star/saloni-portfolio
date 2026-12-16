import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { LITTLE_THINGS_DATA, ScrapbookPhoto } from '../data/academicAndPersonalData';
import { BlossomIcon, SparkleIcon } from './EditorialOrnaments';

function BowDoodle({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M16 12C12 6 5 4 4 9C3 14 10 15 16 12ZM16 12C20 6 27 4 28 9C29 14 22 15 16 12ZM16 12L11 21M16 12L21 21"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="12" r="2" fill="currentColor" />
    </svg>
  );
}

function HeartDoodle({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 20.5C12 20.5 4 14.8 4 8.9C4 6.2 6.1 4.2 8.6 4.2C10.2 4.2 11.4 5.1 12 6.3C12.6 5.1 13.8 4.2 15.4 4.2C17.9 4.2 20 6.2 20 8.9C20 14.8 12 20.5 12 20.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LittleThingsSection() {
  const [selectedPhoto, setSelectedPhoto] = useState<ScrapbookPhoto | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedPhoto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPhoto(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedPhoto]);

  return (
    <section id="little-things" className="py-16 lg:py-24 bg-[#F4E6E6]/35">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* Section Heading */}
        <div className="flex flex-col gap-3 border-b border-[#E6D5D5] pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#6E1D32]">
              <HeartDoodle className="h-3.5 w-3.5 text-[#C07D87]" />
              <span>Personal Scrapbook &amp; Moodboard</span>
            </div>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#2B2121] sm:text-4xl">
              {LITTLE_THINGS_DATA.title}
            </h2>
          </div>
          <p className="max-w-sm font-serif text-base italic text-[#5C4949]">
            {LITTLE_THINGS_DATA.subtitle}
          </p>
        </div>

        {/* My Vibe Editorial Ribbon */}
        <div className="mt-8 rounded-2xl border border-[#E6D5D5] bg-[#F4E6E6]/45 p-6 sm:p-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-medium text-[#6E1D32]">My Vibe</p>
            <p className="mt-1.5 font-serif text-xl italic leading-snug text-[#2B2121]">
              &ldquo;{LITTLE_THINGS_DATA.vibe}&rdquo;
            </p>
          </div>
          <BowDoodle className="h-8 w-10 text-[#6E1D32] shrink-0" />
        </div>

        {/* Mixed-Size Pinterest Scrapbook Polaroid Collage */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-12 lg:items-start">
          {/* Card 1: Lip Gloss (Square Polaroid) */}
          <div className="lg:col-span-4">
            {(() => {
              const photo = LITTLE_THINGS_DATA.scrapbookPhotos[0];
              return (
                <button
                  type="button"
                  onClick={() => setSelectedPhoto(photo)}
                  className={`group w-full rounded-2xl border border-[#E6D5D5] bg-[#FFFFFF] p-3.5 pb-5 text-left shadow-[0_10px_28px_rgba(43,33,33,0.06)] transition-transform duration-200 hover:rotate-0 hover:-translate-y-1 ${photo.tilt} focus-visible:outline-2 focus-visible:outline-[#6E1D32]`}
                >
                  <div className="aspect-square overflow-hidden rounded-xl bg-[#F4E6E6]">
                    {!failedImages[photo.id] ? (
                      <img
                        src={photo.imageUrl}
                        alt={photo.tag}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [photo.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-[#6E1D32]">
                        {photo.tag}
                      </div>
                    )}
                  </div>
                  <div className="mt-3.5 flex items-center justify-between px-1">
                    <div>
                      <p className="font-serif text-base italic text-[#6E1D32]">
                        {photo.caption}
                      </p>
                      <p className="text-xs text-[#856A6A]">{photo.handwrittenNote}</p>
                    </div>
                    <HeartDoodle className="h-4 w-4 text-[#C07D87]" />
                  </div>
                </button>
              );
            })()}
          </div>

          {/* Card 2: Black Rose (Tall Polaroid) */}
          <div className="lg:col-span-4 lg:mt-6">
            {(() => {
              const photo = LITTLE_THINGS_DATA.scrapbookPhotos[1];
              return (
                <button
                  type="button"
                  onClick={() => setSelectedPhoto(photo)}
                  className={`group w-full rounded-2xl border border-[#E6D5D5] bg-[#FFFFFF] p-3.5 pb-5 text-left shadow-[0_10px_28px_rgba(43,33,33,0.06)] transition-transform duration-200 hover:rotate-0 hover:-translate-y-1 ${photo.tilt} focus-visible:outline-2 focus-visible:outline-[#6E1D32]`}
                >
                  <div className="aspect-[3/4] overflow-hidden rounded-xl bg-[#F4E6E6]">
                    {!failedImages[photo.id] ? (
                      <img
                        src={photo.imageUrl}
                        alt={photo.tag}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [photo.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-[#6E1D32]">
                        {photo.tag}
                      </div>
                    )}
                  </div>
                  <div className="mt-3.5 flex items-center justify-between px-1">
                    <div>
                      <p className="font-serif text-base italic text-[#6E1D32]">
                        {photo.caption}
                      </p>
                      <p className="text-xs text-[#856A6A]">{photo.handwrittenNote}</p>
                    </div>
                    <SparkleIcon className="h-4 w-4 text-[#C07D87]" />
                  </div>
                </button>
              );
            })()}
          </div>

          {/* Card 3: Buttermilk Chaas (Tall Polaroid) */}
          <div className="lg:col-span-4">
            {(() => {
              const photo = LITTLE_THINGS_DATA.scrapbookPhotos[2];
              return (
                <button
                  type="button"
                  onClick={() => setSelectedPhoto(photo)}
                  className={`group w-full rounded-2xl border border-[#E6D5D5] bg-[#FFFFFF] p-3.5 pb-5 text-left shadow-[0_10px_28px_rgba(43,33,33,0.06)] transition-transform duration-200 hover:rotate-0 hover:-translate-y-1 ${photo.tilt} focus-visible:outline-2 focus-visible:outline-[#6E1D32]`}
                >
                  <div className="aspect-[3/4] overflow-hidden rounded-xl bg-[#F4E6E6]">
                    {!failedImages[photo.id] ? (
                      <img
                        src={photo.imageUrl}
                        alt={photo.tag}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [photo.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-[#6E1D32]">
                        {photo.tag}
                      </div>
                    )}
                  </div>
                  <div className="mt-3.5 flex items-center justify-between px-1">
                    <div>
                      <p className="font-serif text-base italic text-[#6E1D32]">
                        {photo.caption}
                      </p>
                      <p className="text-xs text-[#856A6A]">{photo.handwrittenNote}</p>
                    </div>
                    <BlossomIcon className="h-4 w-4 text-[#C07D87]" />
                  </div>
                </button>
              );
            })()}
          </div>

          {/* Bottom Wide Row: Pretty Packaging + Café & Chocolate */}
          <div className="sm:col-span-2 lg:col-span-6">
            {(() => {
              const photo = LITTLE_THINGS_DATA.scrapbookPhotos[3];
              return (
                <button
                  type="button"
                  onClick={() => setSelectedPhoto(photo)}
                  className={`group w-full rounded-2xl border border-[#E6D5D5] bg-[#FFFFFF] p-3.5 pb-5 text-left shadow-[0_10px_28px_rgba(43,33,33,0.06)] transition-transform duration-200 hover:rotate-0 hover:-translate-y-1 ${photo.tilt} focus-visible:outline-2 focus-visible:outline-[#6E1D32]`}
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[#F4E6E6]">
                    {!failedImages[photo.id] ? (
                      <img
                        src={photo.imageUrl}
                        alt={photo.tag}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [photo.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-[#6E1D32]">
                        {photo.tag}
                      </div>
                    )}
                  </div>
                  <div className="mt-3.5 flex items-center justify-between px-1">
                    <div>
                      <p className="font-serif text-base italic text-[#6E1D32]">
                        {photo.caption}
                      </p>
                      <p className="text-xs text-[#856A6A]">{photo.handwrittenNote}</p>
                    </div>
                    <BowDoodle className="h-5 w-7 text-[#C07D87]" />
                  </div>
                </button>
              );
            })()}
          </div>

          <div className="sm:col-span-2 lg:col-span-6 lg:mt-4">
            {(() => {
              const photo = LITTLE_THINGS_DATA.scrapbookPhotos[4];
              return (
                <button
                  type="button"
                  onClick={() => setSelectedPhoto(photo)}
                  className={`group w-full rounded-2xl border border-[#E6D5D5] bg-[#FFFFFF] p-3.5 pb-5 text-left shadow-[0_10px_28px_rgba(43,33,33,0.06)] transition-transform duration-200 hover:rotate-0 hover:-translate-y-1 ${photo.tilt} focus-visible:outline-2 focus-visible:outline-[#6E1D32]`}
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[#F4E6E6]">
                    {!failedImages[photo.id] ? (
                      <img
                        src={photo.imageUrl}
                        alt={photo.tag}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [photo.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-[#6E1D32]">
                        {photo.tag}
                      </div>
                    )}
                  </div>
                  <div className="mt-3.5 flex items-center justify-between px-1">
                    <div>
                      <p className="font-serif text-base italic text-[#6E1D32]">
                        {photo.caption}
                      </p>
                      <p className="text-xs text-[#856A6A]">{photo.handwrittenNote}</p>
                    </div>
                    <HeartDoodle className="h-4 w-4 text-[#C07D87]" />
                  </div>
                </button>
              );
            })()}
          </div>
        </div>

        {/* 3 Personal Scrapbook Lists */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Card A: My Little Obsessions */}
          <div className="rounded-2xl border border-[#E6D5D5] bg-[#FFFFFF] p-7">
            <div className="flex items-center justify-between border-b border-[#E6D5D5] pb-4">
              <div>
                <p className="font-serif text-xs italic text-[#6E1D32]">always in my bag</p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-[#2B2121]">
                  My Little Obsessions 🎀
                </h3>
              </div>
              <BowDoodle className="h-6 w-8 text-[#C07D87]" />
            </div>
            <ul className="mt-5 space-y-3 text-sm text-[#3D3030]">
              {LITTLE_THINGS_DATA.obsessions.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#6E1D32] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Card B: Things That Make Me Happy */}
          <div className="rounded-2xl border border-[#E6D5D5] bg-[#F4E6E6]/40 p-7">
            <div className="flex items-center justify-between border-b border-[#DFC7C7] pb-4">
              <div>
                <p className="font-serif text-xs italic text-[#6E1D32]">my kind of happiness</p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-[#2B2121]">
                  Things That Make Me Happy ♡
                </h3>
              </div>
              <HeartDoodle className="h-5 w-5 text-[#6E1D32]" />
            </div>
            <ul className="mt-5 space-y-3 text-sm text-[#3D3030]">
              {LITTLE_THINGS_DATA.makesMeHappy.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#C07D87] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Card C: My Creative Side */}
          <div className="rounded-2xl border border-[#E6D5D5] bg-[#FFFFFF] p-7">
            <div className="flex items-center justify-between border-b border-[#E6D5D5] pb-4">
              <div>
                <p className="font-serif text-xs italic text-[#6E1D32]">current favourites</p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-[#2B2121]">
                  My Creative Side
                </h3>
              </div>
              <SparkleIcon className="h-5 w-5 text-[#C07D87]" />
            </div>
            <ul className="mt-5 space-y-3 text-sm text-[#3D3030]">
              {LITTLE_THINGS_DATA.creativeSide.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#6E1D32] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Scrapbook Photo Lightbox */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1616]/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.tag}
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl border border-[#E6D5D5] bg-[#FFFFFF] p-4 sm:p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close scrapbook photo"
              className="absolute right-6 top-6 z-10 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E6D5D5] bg-white/90 text-[#2B2121] hover:bg-[#F4E6E6]"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="overflow-hidden rounded-xl bg-[#F4E6E6] max-h-[70vh]">
              <img
                src={selectedPhoto.imageUrl}
                alt={selectedPhoto.tag}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-4 flex items-center justify-between px-1">
              <div>
                <p className="font-serif text-lg italic text-[#6E1D32]">
                  {selectedPhoto.caption}
                </p>
                <p className="text-xs text-[#6B5757]">
                  {selectedPhoto.tag} · {selectedPhoto.handwrittenNote}
                </p>
              </div>
              <BlossomIcon className="h-5 w-5 text-[#C07D87]" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
