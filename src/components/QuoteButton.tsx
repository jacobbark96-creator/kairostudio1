"use client";
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useUI } from '../context/UIContext';

interface QuoteButtonProps {
  label?: string;
  /** Message pre-filled in the contact form so we know which service is of interest. */
  prefill?: string;
  className?: string;
}

/**
 * Primary call-to-action that opens the existing contact modal.
 * Reused across the service landing pages so the enquiry flow stays consistent
 * with the rest of the site.
 */
export default function QuoteButton({
  label = 'Get a Free Quote',
  prefill = '',
  className = '',
}: QuoteButtonProps) {
  const { openContactModal } = useUI();

  return (
    <button
      onClick={() => openContactModal(prefill)}
      className={`group w-full sm:w-auto px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-black rounded-full hover:bg-brand-600 dark:hover:bg-brand-400 dark:hover:text-white transition-all duration-300 flex items-center justify-center gap-2 text-base font-bold shadow-xl shadow-brand-500/20 hover:shadow-brand-500/40 hover:-translate-y-0.5 active:scale-[0.98] ${className}`}
    >
      {label}
      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
    </button>
  );
}
