// src/components/icons/Icons.tsx
import type { CSSProperties } from "react";

interface IconProps {
  size?: number;
  color?: string;
  style?: CSSProperties;
}

const base = (size: number) => ({
  width: size,
  height: size,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

export const IconDashboard = ({ size = 18, color, style }: IconProps) => (
  <svg viewBox="0 0 24 24" style={{ ...base(size), color, ...style }}>
    <rect x="3" y="3" width="7" height="9" rx="1.5" />
    <rect x="14" y="3" width="7" height="5" rx="1.5" />
    <rect x="14" y="12" width="7" height="9" rx="1.5" />
    <rect x="3" y="16" width="7" height="5" rx="1.5" />
  </svg>
);

export const IconUsers = ({ size = 18, color, style }: IconProps) => (
  <svg viewBox="0 0 24 24" style={{ ...base(size), color, ...style }}>
    <circle cx="9" cy="8" r="3.2" />
    <path d="M3.5 20c0-3.3 2.5-5.5 5.5-5.5s5.5 2.2 5.5 5.5" />
    <circle cx="17.5" cy="9" r="2.4" />
    <path d="M15.5 14.2c2.4.2 4.5 2.2 4.5 5.3" />
  </svg>
);

export const IconTooth = ({ size = 18, color, style }: IconProps) => (
  <svg viewBox="0 0 24 24" style={{ ...base(size), color, ...style }}>
    <path d="M12 3c-2 0-2.7 1-4 1-2 0-3.5 1.6-3.5 4 0 2 .8 3.3 1.2 5.4.4 2 .6 4.6 1.8 6.1.5.6 1.2.5 1.5-.3.4-1.1.4-3 1.5-3s1.1 1.9 1.5 3c.3.8 1 .9 1.5.3 1.2-1.5 1.4-4.1 1.8-6.1.4-2.1 1.2-3.4 1.2-5.4 0-2.4-1.5-4-3.5-4-1.3 0-2-1-4-1Z" />
  </svg>
);

export const IconPatient = ({ size = 18, color, style }: IconProps) => (
  <svg viewBox="0 0 24 24" style={{ ...base(size), color, ...style }}>
    <circle cx="12" cy="8" r="3.5" />
    <path d="M5 20c0-3.6 3-6.2 7-6.2s7 2.6 7 6.2" />
  </svg>
);

export const IconCalendar = ({ size = 18, color, style }: IconProps) => (
  <svg viewBox="0 0 24 24" style={{ ...base(size), color, ...style }}>
    <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
    <path d="M3.5 9.5h17M8 3v3.5M16 3v3.5" />
  </svg>
);

export const IconCard = ({ size = 18, color, style }: IconProps) => (
  <svg viewBox="0 0 24 24" style={{ ...base(size), color, ...style }}>
    <rect x="3" y="6" width="18" height="12.5" rx="2" />
    <path d="M3 10.2h18M6.5 14.5h4" />
  </svg>
);

export const IconPackage = ({ size = 18, color, style }: IconProps) => (
  <svg viewBox="0 0 24 24" style={{ ...base(size), color, ...style }}>
    <path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5v-9Z" />
    <path d="M3.5 7.5 12 12l8.5-4.5M12 12v9" />
  </svg>
);

export const IconChart = ({ size = 18, color, style }: IconProps) => (
  <svg viewBox="0 0 24 24" style={{ ...base(size), color, ...style }}>
    <path d="M4 20V10M11 20V4M18 20v-7" />
    <path d="M3 20h18" />
  </svg>
);

export const IconLogout = ({ size = 18, color, style }: IconProps) => (
  <svg viewBox="0 0 24 24" style={{ ...base(size), color, ...style }}>
    <path d="M9 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h3" />
    <path d="M15 16l4-4-4-4M19 12H9" />
  </svg>
);

export const IconSearch = ({ size = 18, color, style }: IconProps) => (
  <svg viewBox="0 0 24 24" style={{ ...base(size), color, ...style }}>
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="M20 20l-4.6-4.6" />
  </svg>
);

export const IconDocument = ({ size = 18, color, style }: IconProps) => (
  <svg viewBox="0 0 24 24" style={{ ...base(size), color, ...style }}>
    <path d="M6 3h8l5 5v13H6z" />
    <path d="M14 3v5h5M9 12h6M9 16h6" />
  </svg>
);

export const IconEdit = ({ size = 18, color, style }: IconProps) => (
  <svg viewBox="0 0 24 24" style={{ ...base(size), color, ...style }}>
    <path d="M4 20h4l10.5-10.5a2 2 0 0 0 0-2.8l-1.2-1.2a2 2 0 0 0-2.8 0L4 16v4Z" />
    <path d="M13.5 6.5l3 3" />
  </svg>
);

export const IconProfile = ({ size = 18, color, style }: IconProps) => (
  <svg viewBox="0 0 24 24" style={{ ...base(size), color, ...style }}>
    <circle cx="12" cy="8" r="3.6" />
    <path d="M5 20.5c0-3.7 3.1-6.3 7-6.3s7 2.6 7 6.3" />
  </svg>
);

export const IconPrescription = ({ size = 18, color, style }: IconProps) => (
  <svg viewBox="0 0 24 24" style={{ ...base(size), color, ...style }}>
    <path d="M6 2.5h9.5L19 6v15.5H6z" />
    <path d="M14.5 2.5V7H19" />
    <path d="M9 12h6M9 15.5h4" />
    <circle cx="15.5" cy="18.5" r="2.2" fill="currentColor" stroke="none" opacity=".15" />
    <path d="M14.3 17.3l2.4 2.4M16.7 17.3l-2.4 2.4" />
  </svg>
);

export const IconClock = ({ size = 18, color, style }: IconProps) => (
  <svg viewBox="0 0 24 24" style={{ ...base(size), color, ...style }}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </svg>
);

export const IconChat = ({ size = 18, color, style }: IconProps) => (
  <svg viewBox="0 0 24 24" style={{ ...base(size), color, ...style }}>
    <path d="M4 5.5h16a1 1 0 0 1 1 1V16a1 1 0 0 1-1 1H9l-4.5 4V17H4a1 1 0 0 1-1-1V6.5a1 1 0 0 1 1-1Z" />
    <path d="M8 10h8M8 13h5" />
  </svg>
);

export const IconHome = ({ size = 18, color, style }: IconProps) => (
  <svg viewBox="0 0 24 24" style={{ ...base(size), color, ...style }}>
    <path d="M4 11.5 12 4l8 7.5" />
    <path d="M6 10v10h12V10" />
  </svg>


);