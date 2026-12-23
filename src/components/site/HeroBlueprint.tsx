// "Drawing to structure": one building, half drafting lines, half finished. The yellow line follows the
// cursor and turns the drawing into the real building.
// home-hero-drawing.webp is traced from the same photo, so both halves line up exactly.
import { useEffect, useRef } from "react";
import gsap from "gsap";
import type { Lang } from "@/data/content";

const DRAWING = "/images/oceanicflo/home-hero-drawing.webp";
const BUILT = "/images/oceanicflo/home-hero-structure.webp";
const FIT = "absolute inset-0 h-full w-full object-cover object-[50%_60%]";

export function BlueprintSlide({ lang }: { lang: Lang }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    const host = el?.closest("section");
    if (!el || !host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rest = 50; // % of the picture
    const s = { v: 98 };
    const paint = () => el.style.setProperty("--s", `${s.v}%`);
    gsap.to(s, { v: rest, duration: 2.2, delay: 0.3, ease: "expo.inOut", onUpdate: paint });
    const move = (ev: Event) => {
      if (window.innerWidth < 1024) return;
      const r = el.getBoundingClientRect();
      const v = Math.max(12, Math.min(94, (((ev as PointerEvent).clientX - r.left) / r.width) * 100));
      gsap.to(s, { v, duration: 0.8, ease: "power3.out", overwrite: true, onUpdate: paint });
    };
    const leave = () => gsap.to(s, { v: rest, duration: 1.2, ease: "power3.out", overwrite: true, onUpdate: paint });
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      gsap.killTweensOf(s);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, []);
  const en = lang === "en";
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#16181b]">
      <div ref={root} className="absolute inset-x-0 top-0 h-[44%] md:h-[52%] [--s:50%] lg:inset-y-0 lg:left-auto lg:right-0 lg:h-full lg:w-[78%]">
        <img src={DRAWING} alt="" aria-hidden className={`${FIT} opacity-80`} />
        <img
          src={BUILT}
          alt={en ? "Commercial building shown half as a drawing, half as the finished structure" : "同一棟商業建築：一半是圖面，一半是完工實景"}
          className={FIT}
          style={{ clipPath: "inset(0 0 0 var(--s))" }}
        />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(22,24,27,0)_60%,#16181b_100%)] lg:bg-[linear-gradient(90deg,#16181b_0%,rgba(22,24,27,.72)_24%,rgba(22,24,27,.35)_44%,rgba(22,24,27,0)_58%),linear-gradient(0deg,rgba(22,24,27,.7)_0%,rgba(22,24,27,0)_22%)]" />
        <div aria-hidden className="absolute inset-y-0 w-[3px] -translate-x-1/2" style={{ left: "var(--s)", background: "var(--of-yellow)" }}>
          <span className="absolute left-1/2 top-5 flex -translate-x-1/2 items-center gap-5 whitespace-nowrap text-[12px] font-semibold uppercase tracking-[0.16em] text-white [text-shadow:0_1px_8px_rgba(0,0,0,.7)] max-lg:hidden">
            <span className="w-24 text-right">{en ? "Drawing" : "圖面"}</span>
            <span className="grid h-9 w-9 place-items-center rounded-full text-[15px] text-[#16181b] [text-shadow:none]" style={{ background: "var(--of-yellow)" }}>
              ↔
            </span>
            <span className="w-24">{en ? "Structure" : "實景"}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
