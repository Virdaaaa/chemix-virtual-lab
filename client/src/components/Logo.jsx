import React from 'react';

export default function Logo({ size = 38 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="18" fill="#E7F1FD" />
      <path
        d="M25 14H39V22L50 44C51.7 47.4 49.2 51.5 45.4 51.5H18.6C14.8 51.5 12.3 47.4 14 44L25 22V14Z"
        fill="#FFFFFF"
        stroke="#354052"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d="M19.5 36.5H44.5L47.8 43.2C48.8 45.2 47.3 48.2 44.8 48.2H19.2C16.7 48.2 15.2 45.2 16.2 43.2L19.5 36.5Z"
        fill="#BDE8D5"
      />
      <path
        d="M22.5 14H41.5"
        stroke="#354052"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="26" cy="42" r="2.8" fill="#FFFFFF" opacity="0.85" />
      <circle cx="35" cy="44" r="3.4" fill="#FFC9D4" />
      <circle cx="39" cy="31" r="2.5" fill="#D9C9F5" />
      <circle cx="32" cy="9" r="2.2" fill="#A9C9F5" />
      <circle cx="43" cy="24" r="1.8" fill="#FFF0C9" />
    </svg>
  );
}
