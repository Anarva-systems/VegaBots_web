import { useId, type ReactNode } from 'react';

/** Original dock icons: a shaded tile with a simple object on it. */
function Tile({ from, to, children }: { from: string; to: string; children: ReactNode }) {
  const id = useId();
  return (
    <svg viewBox="0 0 48 48" className="h-full w-full drop-shadow-[0_3px_3px_rgba(20,14,10,0.32)]">
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={from} />
        <stop offset="1" stopColor={to} />
      </linearGradient>
      <rect x="1" y="1" width="46" height="46" rx="11" fill={`url(#${id})`} />
      <rect x="1.5" y="1.5" width="45" height="45" rx="10.5" fill="none" stroke="#fff" strokeOpacity="0.28" />
      {children}
    </svg>
  );
}

export const dockIcons = [
  {
    name: 'files',
    icon: (
      <Tile from="#6A7F94" to="#3E5063">
        <path d="M9 15a3 3 0 0 1 3-3h8l4 4h12a3 3 0 0 1 3 3v2H9z" fill="#C9D3DD" />
        <rect x="9" y="19" width="30" height="18" rx="3" fill="#F4F5F6" />
        <path d="M9 24h30" stroke="#C9D3DD" />
      </Tile>
    ),
  },
  {
    name: 'mail',
    icon: (
      <Tile from="#FFFFFF" to="#DEDCD5">
        <rect x="8" y="13" width="32" height="23" rx="3" fill="#46586B" />
        <path d="m9 15 15 12 15-12" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinejoin="round" />
      </Tile>
    ),
  },
  {
    name: 'calendar',
    icon: (
      <Tile from="#FFFFFF" to="#E4E2DC">
        <path d="M1 12A11 11 0 0 1 12 1h24a11 11 0 0 1 11 11v3H1z" fill="#9C5A43" />
        {[0, 1, 2].flatMap((row) =>
          [0, 1, 2, 3].map((column) => (
            <rect
              key={`${row}-${column}`}
              x={9 + column * 8}
              y={21 + row * 7}
              width="5"
              height="4"
              rx="1"
              fill={row === 1 && column === 2 ? '#9C5A43' : '#B6B4AD'}
            />
          )),
        )}
      </Tile>
    ),
  },
  {
    name: 'notes',
    icon: (
      <Tile from="#D9C08A" to="#B0925C">
        <rect x="10" y="9" width="28" height="31" rx="3" fill="#FFFDF7" />
        {[17, 23, 29].map((y) => (
          <path key={y} d={`M15 ${y}h18`} stroke="#B0925C" strokeWidth="2" strokeLinecap="round" />
        ))}
      </Tile>
    ),
  },
  {
    name: 'chat',
    icon: (
      <Tile from="#74886A" to="#4B5B43">
        <path d="M24 11c-9 0-15 5-15 11.5 0 3.6 2 6.700 5.200 8.800L13 38l7.500-4.300c1.100.200 2.300.300 3.500.300 9 0 15-5 15-11.500S33 11 24 11z" fill="#fff" />
      </Tile>
    ),
  },
  {
    name: 'web',
    icon: (
      <Tile from="#8FA0B0" to="#56697C">
        <circle cx="24" cy="24" r="15" fill="#F4F5F6" />
        <g fill="none" stroke="#46586B" strokeWidth="1.8">
          <ellipse cx="24" cy="24" rx="6.500" ry="15" />
          <path d="M9 24h30M12 16h24M12 32h24" />
        </g>
      </Tile>
    ),
  },
  {
    name: 'photos',
    icon: (
      <Tile from="#C9D3DD" to="#EDE3D3">
        <circle cx="33" cy="15" r="5" fill="#fff" />
        <path d="M1 36 16 21l11 12 7-7 13 12v1a8 8 0 0 1-8 8H9a8 8 0 0 1-8-8z" fill="#9C5A43" />
        <path d="M1 40c10-8 24-8 46-1a11 11 0 0 1-11 8H12A11 11 0 0 1 1 40z" fill="#6E3F30" />
      </Tile>
    ),
  },
  {
    name: 'settings',
    icon: (
      <Tile from="#8A8A93" to="#4C4C55">
        <g fill="#F4F5F6">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((turn) => (
            <rect key={turn} x="21.500" y="8" width="5" height="9" rx="1.500" transform={`rotate(${turn} 24 24)`} />
          ))}
          <circle cx="24" cy="24" r="11" />
        </g>
        <circle cx="24" cy="24" r="4.500" fill="#5F5F69" />
      </Tile>
    ),
  },
  {
    name: 'vega',
    icon: (
      <Tile from="#3A3A43" to="#141418">
        <image href="/vega_logo.png" x="8" y="8" width="32" height="32" style={{ filter: 'invert(1)', mixBlendMode: 'screen' }} />
      </Tile>
    ),
  },
];
