import { useId } from "react";

export function TechLogo({ id, className = "w-6 h-6" }: { id: string; className?: string }) {
  const uid = useId().replace(/:/g, "");

  switch (id) {
    case "python":
      return (
        <svg viewBox="0 0 110 110" className={className} fill="none" aria-hidden="true">
          <path d="M52.3 2C32.1 2 33.6 10.7 33.6 10.7l.1 8.9h18.9v2.7H26.3S14.8 21 14.8 37.1s9.9 15.6 9.9 15.6h5.9v-8.3c0-10.2 8.3-17.2 18.4-17.2h17.8s8.9 0 8.9-8.9V20.5S75.7 2 52.3 2z" fill="#3776AB" />
          <path d="M57.7 108c20.2 0 18.7-8.7 18.7-8.7l-.1-8.9H57.4v-2.7h26.3s11.5 1.3 11.5-14.8-9.9-15.6-9.9-15.6h-5.9v8.3c0 10.2-8.3 17.2-18.4 17.2H43.2s-8.9 0-8.9 8.9v17.8s0 9.6 23.4 9.6z" fill="#E8B931" />
          <circle cx="41" cy="11.5" r="3" fill="#FFF" />
          <circle cx="69" cy="98.5" r="3" fill="#3776AB" />
        </svg>
      );
    case "openai":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M21.7 11.1c-.2-.6-.5-1.1-.9-1.5-.2-.2-.5-.4-.8-.5.1-.4.2-.9.2-1.3 0-1-.3-2-1-2.8-.7-.8-1.7-1.3-2.8-1.4-.4 0-.8.1-1.2.2-.3-.3-.7-.6-1.1-.8-.9-.4-1.9-.5-2.9-.2-.4.1-.8.3-1.1.5-.4-.3-.9-.5-1.4-.6-1.1-.2-2.1.1-3 .8C4.9 4.3 4.4 5.2 4.3 6.3c-.3.1-.7.3-1 .5-.8.5-1.4 1.4-1.7 2.3-.3 1-.2 2 .2 2.9.2.4.5.7.8.9-.1.4-.2.8-.2 1.3 0 1 .3 2 1 2.8.7.8 1.7 1.3 2.8 1.4.4 0 .8-.1 1.2-.2.3.3.7.6 1.1.8.9.4 1.9.5 2.9.2.4-.1.8-.3 1.1-.5.4.3.9.5 1.4.6 1.1.2 2.1-.1 3-.8.8-.7 1.3-1.6 1.4-2.7.3-.1.7-.3 1-.5.8-.5 1.4-1.4 1.7-2.3.3-.9.2-1.9-.3-2.8zm-11.2 8.7c-.5 0-.9-.1-1.3-.3l3.7-2.1c.3-.2.5-.5.5-.9v-5.2l2.2 1.3c.1.1.2.2.2.3v4.6c0 1.2-1 2.3-2.3 2.3zm-6.1-4c-.3-.4-.4-.9-.4-1.4V9.8l4.5 2.6c.3.2.7.2.9 0l4.5-2.6v2.6c0 .1.1.3.2.4l-4 2.3c-1 .6-2.3.3-2.9-.7L4.4 15.8zm.5-8.2c.1-.5.4-.9.8-1.2l4.5 2.6c.3.2.5.5.5.9v5.2l-2.2-1.3c-.1-.1-.2-.2-.2-.3V9.1c.1-1.2 1.1-2.2 2.4-2.2 0 0-.8.7-.8.7l-5 2.9zm11.4 1.7L11.8 7.9c-.3-.2-.7-.2-.9 0L6.4 10.5V7.9c0-.1-.1-.3-.2-.4l4-2.3c1-.6 2.3-.3 2.9.7l3.2 5.4zm1.5 5.9c-.1.5-.4.9-.8 1.2l-4.5-2.6c-.3-.2-.5-.5-.5-.9V9.1l2.2 1.3c.1.1.2.2.2.3v4.6c0 1.2-1 2.2-2.3 2.2l4.7-2.7zm-2.4-4.8l-4.5 2.6c-.3.2-.7.2-.9 0l-4.5-2.6v-2.6c0-.1-.1-.3-.2-.4l4-2.3c1-.6 2.3-.3 2.9.7l3.2 5.4v1.9z" fill="#192153" />
        </svg>
      );
    case "gemini":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 2C12 2 13.5 8.5 18 10C13.5 11.5 12 18 12 18C12 18 10.5 11.5 6 10C10.5 8.5 12 2 12 2Z" fill={`url(#gm-${uid})`} />
          <path d="M17 14C17 14 17.75 17.25 20 18C17.75 18.75 17 22 17 22C17 22 16.25 18.75 14 18C16.25 17.25 17 14 17 14Z" fill={`url(#gm-${uid})`} opacity="0.85" />
          <defs>
            <linearGradient id={`gm-${uid}`} x1="6" y1="2" x2="20" y2="22" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#192153" />
              <stop offset="55%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#7BB3F5" />
            </linearGradient>
          </defs>
        </svg>
      );
    case "huggingface":
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="19" fill="#FFD21E" />
          <circle cx="17" cy="20" r="2.7" fill="#192153" />
          <circle cx="31" cy="20" r="2.7" fill="#192153" />
          <path d="M16 28C18.5 31.5 29.5 31.5 32 28" stroke="#192153" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case "langchain":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="9" width="10" height="6" rx="3" stroke="#0F766E" strokeWidth="2.2" transform="rotate(-35 8 12)" />
          <rect x="11" y="9" width="10" height="6" rx="3" stroke="#192153" strokeWidth="2.2" transform="rotate(-35 16 12)" />
        </svg>
      );
    case "llamaindex":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="4" y="4" width="4" height="16" rx="1" fill="#192153" />
          <rect x="10" y="8" width="4" height="12" rx="1" fill="#3B82F6" />
          <rect x="16" y="12" width="4" height="8" rx="1" fill="#BA905E" />
        </svg>
      );
    case "langgraph":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="5.5" r="2.8" stroke="#192153" strokeWidth="2" fill="#EAF2FD" />
          <circle cx="5.5" cy="17.5" r="2.8" stroke="#192153" strokeWidth="2" fill="#EAF2FD" />
          <circle cx="18.5" cy="17.5" r="2.8" stroke="#BA905E" strokeWidth="2" fill="#FFFAEE" />
          <path d="M10.2 7.8L7.2 15.2M13.8 7.8L16.8 15.2M8.3 17.5H15.7" stroke="#192153" strokeWidth="1.5" />
        </svg>
      );
    case "crewai":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="7" r="3" fill="#D9465F" />
          <circle cx="6" cy="12" r="2.2" fill="#F07185" />
          <circle cx="18" cy="12" r="2.2" fill="#F07185" />
          <path d="M6.5 19c0-2.8 2.5-4.5 5.5-4.5s5.5 1.7 5.5 4.5" stroke="#D9465F" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "autogen":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5z" stroke="#2563EB" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="2.6" fill="#192153" />
          <circle cx="12" cy="5.5" r="1.4" fill="#2563EB" />
          <circle cx="17.5" cy="15" r="1.4" fill="#2563EB" />
          <circle cx="6.5" cy="15" r="1.4" fill="#2563EB" />
        </svg>
      );
    case "fastapi":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#009688" />
          <path d="M12.8 5.2L7.5 13h4l-.3 5.8L16.5 11h-4l.3-5.8z" fill="#FFFFFF" />
        </svg>
      );
    case "pytorch":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 2.5c0 0 1 3.5-1 7.2-1.8 3.3-5.5 5-5.5 8.1C5.5 20.5 7.9 22 11.2 22c3.8 0 7.3-2.9 7.3-9 0-5.4-6.5-10.5-6.5-10.5z" fill="#EE4C2C" />
          <circle cx="12" cy="16" r="2.4" fill="#FFFFFF" />
        </svg>
      );
    case "tensorflow":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 2L4 6.5v11L12 22l8-4.5v-11L12 2z" fill="#E66C00" />
          <path d="M12 2l8 4.5v11L12 22V2z" fill="#F59E0B" />
          <path d="M9 8.5h6v2.2h-1.9v6.8h-2.2v-6.8H9V8.5z" fill="#FFFFFF" />
        </svg>
      );
    case "aws":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect width="24" height="24" rx="5" fill="#192153" />
          <path d="M5 15.2c3.2 2.2 8.2 2.5 12.6.2" stroke="#BA905E" strokeWidth="2" strokeLinecap="round" />
          <path d="M16.2 14.3l2.2.8-.6 2" stroke="#BA905E" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <text x="12" y="11" fill="#FFFFFF" fontSize="6.5" fontFamily="sans-serif" fontWeight="700" textAnchor="middle">aws</text>
        </svg>
      );
    case "gcp":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5z" fill="#EEF2F7" />
          <path d="M12 2.5L20 7v4l-8-2.5v-6z" fill="#4285F4" />
          <path d="M12 8.5L20 11v6l-8-2v-6.5z" fill="#34A853" />
          <path d="M4 7l8-4.5v6L4 11V7z" fill="#EA4335" />
          <path d="M4 11l8-2.5V15L4 17v-6z" fill="#FBBC05" />
        </svg>
      );
    default:
      return null;
  }
}
