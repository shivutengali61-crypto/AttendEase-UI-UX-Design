import React from 'react';
import type { TechIconId } from '@/data/portfolio';

interface TechBrandIconProps {
  id: TechIconId;
  className?: string;
}

/**
 * Crisp custom SVG brand marks for real technologies in the stack showcase.
 */
export function TechBrandIcon({ id, className = 'h-5 w-5' }: TechBrandIconProps) {
  switch (id) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M11.9 2.5C7.9 2.5 8.2 4.2 8.2 4.2V6.6H12.1V7.4H6.6C6.6 7.4 3.5 7 3.5 11.1C3.5 15.2 6.2 15 6.2 15H7.7V12.8C7.7 12.8 7.6 10.1 10.3 10.1H14.2C14.2 10.1 16.5 10.1 16.5 7.9V4.7C16.5 4.7 16.9 2.5 11.9 2.5ZM9.9 3.8C10.4 3.8 10.8 4.2 10.8 4.7C10.8 5.2 10.4 5.6 9.9 5.6C9.4 5.6 9 5.2 9 4.7C9 4.2 9.4 3.8 9.9 3.8Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 21.5C16.1 21.5 15.8 19.8 15.8 19.8V17.4H11.9V16.6H17.4C17.4 16.6 20.5 17 20.5 12.9C20.5 8.8 17.8 9 17.8 9H16.3V11.2C16.3 11.2 16.4 13.9 13.7 13.9H9.8C9.8 13.9 7.5 13.9 7.5 16.1V19.3C7.5 19.3 7.1 21.5 12.1 21.5ZM14.1 20.2C13.6 20.2 13.2 19.8 13.2 19.3C13.2 18.8 13.6 18.4 14.1 18.4C14.6 18.4 15 18.8 15 19.3C15 19.8 14.6 20.2 14.1 20.2Z"
            fill="#FFD43B"
          />
        </svg>
      );

    case 'java':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M10.5 3.5C12.2 5.2 9.2 6.8 11 8.8M13.8 2.8C15.4 4.5 12.6 6.2 14.2 8.2"
            stroke="#EA2D2E"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M6.5 11.2H16.2V14.4C16.2 16.6 14.4 18.4 12.2 18.4H10.5C8.3 18.4 6.5 16.6 6.5 14.4V11.2Z"
            stroke="#5382A1"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M16.2 12.2H17.8C18.9 12.2 19.7 13 19.7 14C19.7 15 18.9 15.8 17.8 15.8H16.2"
            stroke="#5382A1"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M5.5 20.8C8.2 21.6 14.8 21.6 17.5 20.8"
            stroke="#EA2D2E"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'c':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.4L20.3 7.2V16.8L12 21.6L3.7 16.8V7.2L12 2.4Z"
            fill="#283593"
            fillOpacity="0.22"
            stroke="#5C6BC0"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M15.4 9.5C14.7 8.4 13.5 7.8 12.1 7.8C9.8 7.8 8 9.7 8 12C8 14.3 9.8 16.2 12.1 16.2C13.6 16.2 14.8 15.5 15.5 14.4"
            stroke="#7986CB"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3.5" fill="#F7DF1E" />
          <path
            d="M10.8 11.2V16.6C10.8 17.8 10.1 18.4 9 18.4C8.2 18.4 7.7 18 7.3 17.4M16.7 12.6C16.3 11.9 15.7 11.6 14.9 11.6C14 11.6 13.4 12.1 13.4 12.8C13.4 13.6 14 13.9 15 14.3L15.6 14.6C16.7 15.1 17.3 15.7 17.3 16.8C17.3 18 16.3 18.6 14.9 18.6C13.7 18.6 12.8 18 12.4 17.1"
            stroke="#111111"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'html5':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4.2 3.2H19.8L18.4 18.7L12 20.8L5.6 18.7L4.2 3.2Z"
            fill="#E34F26"
            fillOpacity="0.2"
            stroke="#E34F26"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M15.8 7.6H8.5L8.9 11.6H15.4L14.9 15.7L12 16.6L9.1 15.7L8.9 13.8"
            stroke="#F16529"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'css3':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4.2 3.2H19.8L18.4 18.7L12 20.8L5.6 18.7L4.2 3.2Z"
            fill="#1572B6"
            fillOpacity="0.2"
            stroke="#2965F1"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M8.4 7.6H15.8L15.4 11.4H9.4M15.4 11.4L14.9 15.7L12 16.6L9.1 15.7L8.9 13.8"
            stroke="#38BDF8"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.2" ry="3.7" stroke="#61DAFB" strokeWidth="1.45" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.2"
            ry="3.7"
            transform="rotate(60 12 12)"
            stroke="#61DAFB"
            strokeWidth="1.45"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.2"
            ry="3.7"
            transform="rotate(120 12 12)"
            stroke="#61DAFB"
            strokeWidth="1.45"
          />
        </svg>
      );

    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M7.2 10.6C8.1 7.2 10.2 6 12.6 6.7C14 7.1 14.9 8.1 15.9 9.1C16.8 10 17.8 10.6 19.2 10.2C18.3 13.6 16.2 14.8 13.8 14.1C12.4 13.7 11.5 12.7 10.5 11.7C9.6 10.8 8.6 10.2 7.2 10.6Z"
            fill="#38BDF8"
          />
          <path
            d="M4.8 15.8C5.7 12.4 7.8 11.2 10.2 11.9C11.6 12.3 12.5 13.3 13.5 14.3C14.4 15.2 15.4 15.8 16.8 15.4C15.9 18.8 13.8 20 11.4 19.3C10 18.9 9.1 17.9 8.1 16.9C7.2 16 6.2 15.4 4.8 15.8Z"
            fill="#0EA5E9"
          />
        </svg>
      );

    case 'ml':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M6.5 7.5L12 5.5L17.5 8.5M6.5 7.5L12 12.5M6.5 16.5L12 12.5M12 5.5V12.5M17.5 8.5L12 12.5M17.5 15.5L12 12.5M12 12.5V19"
            stroke="#94A3B8"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="6.5" cy="7.5" r="2" fill="#C8FF00" stroke="#4D6800" strokeWidth="1" />
          <circle cx="12" cy="5.5" r="2" fill="#C8FF00" stroke="#4D6800" strokeWidth="1" />
          <circle cx="17.5" cy="8.5" r="2" fill="#C8FF00" stroke="#4D6800" strokeWidth="1" />
          <circle cx="12" cy="12.5" r="2.3" fill="#38BDF8" />
          <circle cx="6.5" cy="16.5" r="1.9" fill="#C8FF00" stroke="#4D6800" strokeWidth="1" />
          <circle cx="17.5" cy="15.5" r="1.9" fill="#C8FF00" stroke="#4D6800" strokeWidth="1" />
          <circle cx="12" cy="19" r="1.8" fill="#C8FF00" stroke="#4D6800" strokeWidth="1" />
        </svg>
      );

    case 'genai':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3C12.8 8.2 15.8 11.2 21 12C15.8 12.8 12.8 15.8 12 21C11.2 15.8 8.2 12.8 3 12C8.2 11.2 11.2 8.2 12 3Z"
            fill="#C8FF00"
            fillOpacity="0.28"
            stroke="#7BA300"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="18.2" cy="5.8" r="1.5" fill="#C8FF00" />
        </svg>
      );

    case 'llm':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="3.5"
            y="4.5"
            width="17"
            height="15"
            rx="3"
            stroke="#94A3B8"
            strokeWidth="1.5"
          />
          <rect x="6.5" y="7.5" width="4.2" height="3.2" rx="1" fill="#C8FF00" />
          <rect x="12.5" y="7.5" width="5" height="3.2" rx="1" fill="#38BDF8" fillOpacity="0.7" />
          <rect x="6.5" y="12.8" width="6.5" height="3.2" rx="1" fill="#94A3B8" fillOpacity="0.55" />
          <rect x="14.5" y="12.8" width="3" height="3.2" rx="1" fill="#C8FF00" />
        </svg>
      );

    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.2" rx="7.2" ry="2.8" stroke="#00758F" strokeWidth="1.7" />
          <path
            d="M4.8 6.2V12C4.8 13.5 8 14.8 12 14.8C16 14.8 19.2 13.5 19.2 12V6.2"
            stroke="#00758F"
            strokeWidth="1.7"
          />
          <path
            d="M4.8 12V17.6C4.8 19.1 8 20.4 12 20.4C16 20.4 19.2 19.1 19.2 17.6V12"
            stroke="#F29111"
            strokeWidth="1.7"
          />
        </svg>
      );

    case 'supabase':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M13.2 21.1C12.6 21.8 11.4 21.4 11.4 20.4V13.8H19.4C20.5 13.8 21.1 15 20.4 15.9L13.2 21.1Z"
            fill="#3ECF8E"
          />
          <path
            d="M10.8 2.9C11.4 2.2 12.6 2.6 12.6 3.6V10.2H4.6C3.5 10.2 2.9 9 3.6 8.1L10.8 2.9Z"
            fill="#3ECF8E"
            fillOpacity="0.65"
          />
        </svg>
      );

    case 'firebase':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M6.2 17.6L8.3 4.6C8.4 3.9 9.3 3.7 9.7 4.3L12.1 8.8L6.2 17.6Z"
            fill="#FFA000"
          />
          <path
            d="M6.2 17.6L15.1 9C15.6 8.5 16.5 8.8 16.6 9.5L17.9 17.6L12.4 20.7C12.1 20.9 11.8 20.9 11.5 20.7L6.2 17.6Z"
            fill="#FFCA28"
          />
          <path
            d="M12.1 8.8L14.2 6.8C14.7 6.3 15.5 6.6 15.6 7.3L17.9 17.6L12.1 8.8Z"
            fill="#F57C00"
          />
        </svg>
      );

    case 'git':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="4.5"
            y="4.5"
            width="15"
            height="15"
            rx="2.6"
            transform="rotate(45 12 12)"
            fill="#F05032"
            fillOpacity="0.2"
            stroke="#F05032"
            strokeWidth="1.6"
          />
          <path d="M10.5 7.5V16.5M10.5 10.5L14.5 14" stroke="#F05032" strokeWidth="1.6" />
          <circle cx="10.5" cy="9" r="1.4" fill="#F05032" />
          <circle cx="10.5" cy="15.8" r="1.4" fill="#F05032" />
          <circle cx="14.7" cy="14" r="1.4" fill="#F05032" />
        </svg>
      );

    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2.5C6.75 2.5 2.5 6.75 2.5 12C2.5 16.2 5.22 19.76 9 21.02C9.48 21.1 9.65 20.81 9.65 20.56V18.92C7.01 19.5 6.45 17.65 6.45 17.65C6.02 16.55 5.39 16.26 5.39 16.26C4.53 15.67 5.46 15.68 5.46 15.68C6.42 15.75 6.92 16.66 6.92 16.66C7.77 18.12 9.15 17.7 9.7 17.45C9.78 16.84 10.03 16.42 10.3 16.18C8.19 15.94 5.97 15.12 5.97 11.49C5.97 10.45 6.34 9.61 6.95 8.94C6.85 8.7 6.52 7.73 7.04 6.42C7.04 6.42 7.84 6.16 9.65 7.39C10.41 7.18 11.22 7.07 12.02 7.07C12.82 7.07 13.63 7.18 14.39 7.39C16.2 6.16 17 6.42 17 6.42C17.52 7.73 17.19 8.7 17.09 8.94C17.7 9.61 18.07 10.45 18.07 11.49C18.07 15.13 15.85 15.94 13.73 16.17C14.07 16.46 14.37 17.04 14.37 17.92V20.56C14.37 20.82 14.54 21.11 15.03 21.02C18.79 19.76 21.5 16.2 21.5 12C21.5 6.75 17.25 2.5 12 2.5Z"
            className="fill-[#0A0B0D] dark:fill-white"
          />
        </svg>
      );

    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M17.4 3.4L20.5 4.9V19.1L17.4 20.6L8.7 12L17.4 3.4Z"
            fill="#007ACC"
          />
          <path
            d="M17.4 3.4L4.2 15.4L6.3 17.1L17.4 8.6V3.4Z"
            fill="#1F9CF0"
          />
          <path
            d="M17.4 20.6L4.2 8.6L6.3 6.9L17.4 15.4V20.6Z"
            fill="#0065A9"
          />
        </svg>
      );

    case 'aistudio':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="3.5"
            y="3.5"
            width="17"
            height="17"
            rx="4.5"
            fill="#4285F4"
            fillOpacity="0.16"
            stroke="#4285F4"
            strokeWidth="1.5"
          />
          <path
            d="M12 6.4C12.5 9.5 14.5 11.5 17.6 12C14.5 12.5 12.5 14.5 12 17.6C11.5 14.5 9.5 12.5 6.4 12C9.5 11.5 11.5 9.5 12 6.4Z"
            fill="#60A5FA"
          />
        </svg>
      );
  }
}
