const paths = {
  down: "M12 4v16m-7-7 7 7 7-7",
  up: "M12 20V4m-7 7 7-7 7 7",
  next: "M4 12h16m-7-7 7 7-7 7",
  previous: "M20 12H4m7-7-7 7 7 7",
  diagonal: "M5 19 19 5M6 5h13v13",
  chevron: "m6 9 6 6 6-6",
  menu: "M3 8h18M3 16h18",
  close: "M5 5l14 14M19 5 5 19",
  moon: "M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z",
  sun: "M17 12a5 5 0 1 0-10 0 5 5 0 0 0 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4.2 4.2l1.5 1.5m12.6 12.6 1.5 1.5M4.2 19.8l1.5-1.5M18.3 5.7l1.5-1.5",
  globe: "M22 12A10 10 0 1 0 2 12a10 10 0 1 0 20 0ZM2 12h20M12 2a16 16 0 0 1 0 20 16 16 0 0 1 0-20Z",
  download: "M12 2v13m-5-5 5 5 5-5M4 15v5h16v-5",
  copy: "M9 9h12v12H9zM5 15H3V3h12v2",
  check: "m4 12 5.5 5.5L20 6",
  mail: "M2 5h20v14H2zM2 5l10 8L22 5",
  pause: "M8 5v14M16 5v14",
  play: "M6 4v16l13-8z",
  pin: "M19.5 10c0 5-7.5 12-7.5 12S4.5 15 4.5 10a7.5 7.5 0 0 1 15 0Zm-5 0a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0Z",
  plus: "M12 4v16M4 12h16"
};

export function Icon({ name, size = 18 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={name === "pause" ? 2.6 : 1.65} strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}

export function Monogram() {
  return (
    <svg width="42" height="34" viewBox="0 0 48 38" fill="none" aria-hidden="true">
      <path d="M3 33 12 5l12 28L33 5" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="round" />
      <path d="m22 5 11 15L45 5m-12 15-4 13" stroke="rgb(var(--accent))" strokeWidth="3.2" strokeLinejoin="round" />
    </svg>
  );
}
