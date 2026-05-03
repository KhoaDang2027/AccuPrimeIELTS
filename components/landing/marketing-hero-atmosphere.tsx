/** Cùng stack ánh sáng / gradient như Hero trang chủ — đặt trong `section.relative.overflow-hidden`. */
export function MarketingHeroAtmosphere() {
  return (
    <>
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_52%_-12%,rgba(196,113,255,0.46),transparent_42%),radial-gradient(circle_at_84%_16%,rgba(95,168,255,0.24),transparent_34%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-64 bg-[linear-gradient(to_bottom,rgba(168,96,255,0.34),transparent)] blur-2xl" />
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-24 w-24 -translate-x-1/2 rounded-full bg-[#f0b3ff66] blur-xl animate-chandelier-glow" />
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-96 w-xl -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(220,144,255,0.42),transparent_74%)] blur-xl animate-chandelier-glow" />
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-56 w-120 -translate-x-[70%] rotate-18 bg-[linear-gradient(to_bottom,rgba(214,132,255,0.34),transparent)] blur-md animate-chandelier-left" />
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-56 w-120 -translate-x-[30%] -rotate-18 bg-[linear-gradient(to_bottom,rgba(214,132,255,0.34),transparent)] blur-md animate-chandelier-right" />
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-64 w-96 -translate-x-1/2 bg-[linear-gradient(to_bottom,rgba(214,132,255,0.24),transparent)] blur-md animate-chandelier-core" />
      <div className="pointer-events-none absolute left-1/2 top-1 -z-10 h-24 w-80 -translate-x-1/2 bg-[linear-gradient(to_bottom,rgba(246,212,255,0.58),transparent)] blur-md animate-chandelier-shimmer" />
    </>
  );
}
