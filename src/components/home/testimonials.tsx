import { useEffect, useRef } from "react";
import { useLanguageStore } from "@/store/Language-store";
import { translations } from "@/i18n/translations";

export default function Testimonials() {
  const { language } = useLanguageStore();
  const t = translations[language].testimonials;

  const stats = [
    {
      value: t.stats.municipalities.value,
      label: t.stats.municipalities.label,
    },
    { value: t.stats.activeUsers.value, label: t.stats.activeUsers.label },
    { value: t.stats.uptime.value, label: t.stats.uptime.label },
    { value: t.stats.countries.value, label: t.stats.countries.label },
  ];

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const pointer = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  useEffect(() => {
    const el = overlayRef.current;
    if (!el) return;

    const tick = () => {
      pointer.current.tx += (pointer.current.x - pointer.current.tx) * 0.1;
      pointer.current.ty += (pointer.current.y - pointer.current.ty) * 0.1;
      if (el) {
        el.style.transform = `translate3d(${pointer.current.tx}px, ${pointer.current.ty}px, 0)`;
      }
      rafRef.current = null;
    };

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      pointer.current.x = nx * 5;
      pointer.current.y = ny * 5;
      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section
      aria-label="Prove impact at scale"
      className="relative w-full overflow-hidden bg-[#0F2A63] text-white font-['IBM_Plex_Sans',system-ui,-apple-system,'Segoe_UI',Roboto,sans-serif] py-12 sm:py-14 md:py-16"
    >
      <div
        ref={overlayRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-70"
        style={{
          willChange: "transform",
          backgroundImage:
            'url("data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22100%22><rect width=%22100%22 height=%22100%22 fill=%22none%22/><path d=%22M0 0h100M0 25h100M0 50h100M0 75h100M0 100h100M0 0v100M25 0v100M50 0v100M75 0v100M100 0v100%22 stroke=%22%23003893%22 stroke-opacity=%220.35%22 stroke-width=%221.8%22/></svg>")',
          backgroundRepeat: "repeat",
          backgroundSize: "100px 100px",
          transform: "translate3d(0,0,0)",
        }}
      />

      <div className="relative z-[2] mx-auto flex max-w-7xl flex-col justify-center px-5 max-[700px]:gap-6">
        <h2 className="mb-2 text-center text-[28px] font-semibold leading-tight text-white max-[700px]:mt-2">
          {t.title}
        </h2>

        <p className="mx-auto mb-8 max-w-[880px] text-center text-[16px] leading-relaxed text-white/80">
          {t.subtitle}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-6 text-center">
          {stats.map(({ value, label }) => (
            <div key={label} className="min-w-[140px] flex-1 px-2">
              <div className="text-[28px] font-extrabold leading-none tracking-tight text-white">
                {value}
              </div>
              <div className="mt-2 text-[11px] font-normal text-white/70">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
