export default function Icon({ kind = "box" }: { kind?: string }) {
  const paths: Record<string, string> = {
    box: "M3 7l9-4 9 4-9 4-9-4zm0 0v10l9 4 9-4V7M12 11v10",
    grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
    chart: "M4 20V10M12 20V4M20 20v-7",
    receipt: "M5 3h14v18l-3-2-4 2-4-2-3 2V3zm4 5h6m-6 4h6",
    people:
      "M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8M18 3a4 4 0 010 8m4 10v-2a4 4 0 00-3-3.87",
    check: "M5 12l4 4L19 6",
    search: "M11 18a7 7 0 100-14 7 7 0 000 14m5-2l5 5",
    phone:
      "M7 2h10a2 2 0 012 2v16a2 2 0 01-2 2H7a2 2 0 01-2-2V4a2 2 0 012-2zm4 17h2",
    lock: "M5 10h14v11H5zM8 10V6a4 4 0 018 0v4",
    menu: "M4 6h16M4 12h16M4 18h16",
  };
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[kind] || paths.box} />
    </svg>
  );
}
