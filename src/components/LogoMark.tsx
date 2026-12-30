export function LogoMark({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="64" height="64" rx="14" fill="#192153" />
      <path d="M17 19H47V24.5L26.8 40H47V45.5H17V40L37.2 24.5H17V19Z" fill="#FFFFFF" />
      <circle cx="44" cy="21.75" r="4" fill="#BA905E" />
      <circle cx="20" cy="42.75" r="4" fill="#B1D2FA" />
    </svg>
  );
}
