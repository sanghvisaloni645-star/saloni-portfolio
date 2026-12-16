import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { BlossomIcon, SparkleIcon } from './EditorialOrnaments';

interface BitPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  note: string;
  tilt: string;
  cropClass: string;
}

const SOME_BITS_PHOTOS: BitPhoto[] = [
  {
    id: 'bit-evening',
    src: '/assets/aistudio/image_2f5d3dfd.png',
    alt: 'Saloni smiling outdoors at night under fairy lights',
    caption: 'golden lights & evening skies',
    note: 'after-hours charm',
    tilt: '-rotate-2',
    cropClass: 'object-cover object-[50%_72%] scale-[1.2] origin-[50%_70%]',
  },
  {
    id: 'bit-burgundy',
    src: '/assets/aistudio/image_26a0ca45.png',
    alt: 'Saloni laughing candidly in denim and a crimson patterned scarf',
    caption: 'candid smiles & burgundy tones',
    note: 'my favourite colour mood',
    tilt: 'rotate-1',
    cropClass: 'object-cover object-[50%_75%] scale-[1.24] origin-[50%_72%]',
  },
  {
    id: 'bit-mirror',
    src: '/assets/aistudio/image_0daaeb46.png',
    alt: 'Saloni taking a casual mirror selfie in a minimal room',
    caption: 'mirror moments & minimal fits',
    note: 'everyday diary',
    tilt: '-rotate-1',
    cropClass: 'object-cover object-[50%_78%] scale-[1.22] origin-[50%_74%]',
  },
  {
    id: 'bit-elevator',
    src: '/assets/aistudio/image_8b5c3b82.png',
    alt: 'Saloni taking an elevator mirror selfie with tote bag and earphones',
    caption: 'on the move, playlist on',
    note: 'always collecting ideas',
    tilt: 'rotate-2',
    cropClass: 'object-cover object-[50%_72%] scale-[1.15] origin-[50%_68%]',
  },
];

export function SomeBitsAboutMeSection() {
  const [activePhoto, setActivePhoto] = useState<BitPhoto | null>(null);

  useEffect(() => {
    if (!activePhoto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePhoto(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activePhoto]);

  return (
    <section id="some-bits" className="pb-16 lg:pb-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* Heading */}
        <div className="flex flex-col gap-3 border-t border-[#E6D5D5] pt-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium text-[#6E1D32]">Personal Snapshots</p>
            <h3 className="mt-1.5 font-serif text-2xl font-semibold tracking-tight text-[#2B2121] sm:text-3xl">
              SOME BITS ABOUT ME
            </h3>
          </div>
          <p className="font-serif text-sm italic text-[#6B5757]">
            A few candid frames outside the workspace.
          </p>
        </div>

        {/* 4 Vertical Rectangle Polaroid Cards */}
        <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {SOME_BITS_PHOTOS.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActivePhoto(photo)}
              className={`group relative flex flex-col rounded-2xl border border-[#E6D5D5] bg-[#FFFFFF] p-3.5 pb-5 text-left shadow-[0_12px_30px_rgba(43,33,33,0.06)] transition-all duration-200 hover:rotate-0 hover:-translate-y-1.5 hover:shadow-[0_18px_36px_rgba(110,29,50,0.1)] ${photo.tilt} ${
                idx % 2 === 1 ? 'lg:mt-5' : ''
              } focus-visible:outline-2 focus-visible:outline-[#6E1D32]`}
            >
              {/* Subtle Polaroid tape accent */}
              <span
                aria-hidden="true"
                className="mx-auto -mt-5 mb-2.5 h-3.5 w-14 rounded-sm border border-[#E6D5D5]/70 bg-[#F4E6E6]/85 backdrop-blur-xs"
              />

              {/* Vertical Rectangle Frame */}
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#F4E6E6]">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  referrerPolicy="no-referrer"
                  className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.27] ${photo.cropClass}`}
                />
                {/* Soft warm film vignette on hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2B2121]/15 via-transparent to-transparent opacity-70 transition-opacity duration-200 group-hover:opacity-25"
                />
              </div>

              {/* Handwritten Polaroid Caption Strip */}
              <div className="mt-4 flex items-end justify-between gap-2 px-1">
                <div>
                  <p className="font-serif text-base italic leading-snug text-[#6E1D32]">
                    {photo.caption}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#856A6A]">{photo.note}</p>
                </div>
                {idx % 2 === 0 ? (
                  <SparkleIcon className="h-4 w-4 text-[#C07D87] shrink-0 transition-transform duration-200 group-hover:rotate-12" />
                ) : (
                  <BlossomIcon className="h-4 w-4 text-[#C07D87] shrink-0 transition-transform duration-200 group-hover:scale-110" />
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Polaroid Lightbox */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1616]/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="relative w-full max-w-md rounded-2xl border border-[#E6D5D5] bg-[#FFFFFF] p-4 pb-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              aria-label="Close photo"
              className="absolute right-6 top-6 z-10 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E6D5D5] bg-white/90 text-[#2B2121] hover:bg-[#F4E6E6]"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="aspect-[3/4] overflow-hidden rounded-xl bg-[#F4E6E6]">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="mt-4 flex items-center justify-between px-1">
              <div>
                <p className="font-serif text-lg italic text-[#6E1D32]">
                  {activePhoto.caption}
                </p>
                <p className="text-xs text-[#6B5757]">{activePhoto.note}</p>
              </div>
              <BlossomIcon className="h-5 w-5 text-[#C07D87]" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
