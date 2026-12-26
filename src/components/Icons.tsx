type IconProps = { className?: string };

export function WhatsAppIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.4a10.1 10.1 0 0 0 4.65 1.12h.01c5.46 0 9.89-4.4 9.89-9.84C21.94 6.4 17.5 2 12.04 2zm5.76 14.15c-.24.68-1.4 1.25-1.94 1.33-.5.07-1.12.1-1.81-.11-.41-.13-.95-.31-1.64-.61-2.88-1.24-4.76-4.14-4.9-4.33-.14-.19-1.16-1.54-1.16-2.94s.73-2.08 1-2.37c.24-.26.64-.38 1.02-.38.12 0 .23 0 .33.01.3.01.45.03.65.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.09.19-.14.31-.28.48-.14.16-.29.37-.42.49-.14.14-.28.28-.12.55.16.26.72 1.18 1.54 1.91 1.06.94 1.95 1.23 2.23 1.37.28.14.44.12.6-.07.16-.19.7-.81.88-1.09.19-.28.37-.23.62-.14.26.09 1.62.76 1.9.9.28.14.46.21.53.33.07.12.07.68-.17 1.36z"
      />
    </svg>
  );
}

export function FacebookIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M14.5 8.5V6.8c0-.7.5-1 1.2-1H17V3h-2.1C12.2 3 11 4.4 11 6.6v1.9H9v2.8h2V21h3.5v-9.7h2.3l.4-2.8h-2.7z"
      />
    </svg>
  );
}

export function InstagramIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5zm8 2H8a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3zm-4 3.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2zm0 2A1.8 1.8 0 1 0 13.8 12 1.8 1.8 0 0 0 12 10.2zM17.2 6.6a1 1 0 1 1-1 1 1 1 0 0 1 1-1z"
      />
    </svg>
  );
}

export function SearchIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="m21 21-3.6-3.6M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MenuIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function CloseIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function ArrowIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function HomeIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 11.5 12 5l8 6.5V20H4v-8.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

export function CheckIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 12.5 9.2 17 19 7"
      />
    </svg>
  );
}

export function CategoryGlyph({ name }: { name: string }) {
  const common = {
    viewBox: "0 0 64 64",
    className: "glyph",
    "aria-hidden": true as const,
  };
  if (name === "shrimp") {
    return (
      <svg {...common}>
        <path d="M14 36c8-14 22-16 34-8" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        <circle cx="44" cy="24" r="3" fill="currentColor" />
        <path d="M18 40c2 6 8 10 16 10M22 44c-4 4-6 8-4 12M30 48c-2 6 2 10 8 10" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === "wood") {
    return (
      <svg {...common}>
        <path d="M10 46c12-4 18-16 16-30 10 8 18 14 28 14-8 6-14 16-12 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M26 28c6 2 10 8 10 14" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === "stone") {
    return (
      <svg {...common}>
        <path d="M12 40 24 22l14 6 10-8 8 20H12z" fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
        <path d="M18 44h28" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === "gear") {
    return (
      <svg {...common}>
        <rect x="16" y="14" width="22" height="36" rx="6" fill="none" stroke="currentColor" strokeWidth="4" />
        <path d="M22 22h10M22 30h10M38 20v8M42 40H22" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === "cube") {
    return (
      <svg {...common}>
        <path d="M12 24 32 14l20 10-20 10z" fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
        <path d="M12 24v16l20 10 20-10V24M32 34v16" fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M32 50V28" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <path d="M32 36c-8-2-14-10-14-18 8 2 12 8 14 14 2-6 6-12 14-14 0 8-6 16-14 18z" fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
    </svg>
  );
}

export function LightIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function Co2Icon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 4h6v3H9z" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8 7h8v11a3 3 0 0 1-3 3h-2a3 3 0 0 1-3-3V7z" stroke="currentColor" strokeWidth="1.8" />
      <path d="M10 12h4M10 15h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function FertilizerIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 3h6l1 4H8l1-4z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M8 7h8l1.5 12.5A2 2 0 0 1 15.5 22h-7a2 2 0 0 1-2-2.5L8 7z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M12 11v6M9.5 14h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function ZoomIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M16 16.5 21 21M11 8.5v5M8.5 11h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function SpecIcon({ name }: { name: string }) {
  return (
    <svg className="spec-icon" viewBox="0 0 24 24" aria-hidden="true">
      {name === "light" && <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />}
      {name === "light" && <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />}
      {name === "co2" && <path d="M8 16a4 4 0 1 1 1-7 5 5 0 0 1 9 2 3.5 3.5 0 0 1-1 7H8z" fill="none" stroke="currentColor" strokeWidth="2" />}
      {name === "growth" && <path d="M12 20V8M8 12l4-6 4 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />}
      {name === "height" && <path d="M8 4h8M8 20h8M12 4v16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />}
      {name === "place" && <path d="M4 18h16M8 18V10l4-4 4 4v8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />}
      {name === "temp" && <path d="M10 14V6a2 2 0 1 1 4 0v8a4 4 0 1 1-4 0z" fill="none" stroke="currentColor" strokeWidth="2" />}
      {name === "drop" && <path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z" fill="none" stroke="currentColor" strokeWidth="2" />}
      {name === "size" && <rect x="5" y="7" width="14" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />}
      {name === "box" && <path d="M4 8h16v10H4zM4 12h16" fill="none" stroke="currentColor" strokeWidth="2" />}
    </svg>
  );
}
