import React from 'react';

export function SparkleIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 2C12.35 7.4 16.6 11.65 22 12C16.6 12.35 12.35 16.6 12 22C11.65 16.6 7.4 12.35 2 12C7.4 11.65 11.65 7.4 12 2Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BlossomIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M14 4.5C15.8 4.5 17 6.5 15.8 9.8C19.1 8.6 21.1 9.8 21.1 11.6C21.1 13.4 19.1 14.6 15.8 13.4C18.8 15.8 18.8 18.1 17.3 19.3C15.8 20.5 13.9 19.3 14 15.8C14.1 19.3 12.2 20.5 10.7 19.3C9.2 18.1 9.2 15.8 12.2 13.4C8.9 14.6 6.9 13.4 6.9 11.6C6.9 9.8 8.9 8.6 12.2 9.8C11 6.5 12.2 4.5 14 4.5Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="14" cy="12.5" r="1.4" fill="currentColor" />
    </svg>
  );
}

export function EditorialDivider() {
  return (
    <div className="mx-auto max-w-6xl px-6 lg:px-10" aria-hidden="true">
      <div className="flex items-center gap-4">
        <div className="h-px flex-1 bg-[#E6D5D5]" />
        <SparkleIcon className="w-3.5 h-3.5 text-[#C07D87]" />
        <div className="h-px flex-1 bg-[#E6D5D5]" />
      </div>
    </div>
  );
}
