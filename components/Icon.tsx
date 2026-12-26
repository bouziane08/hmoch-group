const paths: Record<string, string> = {
  software: "M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16",
  security: "M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6zM8.500 12l2.500 2.500 4.500-5",
  infrastructure: "M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01",
  ai: "M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4",
  academy: "M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5M22 9v6",
  cloud: "M7 19h11a4 4 0 000-8 6 6 0 00-11.500-1.500A4.800 4.800 0 007 19z",
  datacenters: "M5 3h14v18H5zM8 7h8M8 11h8M8 15h3",
};

export default function Icon({ id }: { id: string }) {
  return (
    <span className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-signal text-navy">
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={paths[id]} />
      </svg>
    </span>
  );
}
