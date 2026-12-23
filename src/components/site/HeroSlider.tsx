// Hero工廠 — "Drawing to structure": slide 1 is one building, half drawing, half built (cursor moves the line),
// photos reveal shutters → circle → diagonal, each slide with its own copy and text entrance.
import type React from "react";
import { Link } from "@tanstack/react-router";
import { HeroStage, type HeroSlide } from "@/components/hero-stage";
import { ArrowRight } from "@/components/site/Icons";
import { BlueprintSlide } from "@/components/site/HeroBlueprint";
import { IMAGES, CTA, type Lang } from "@/data/content";

// Header is 120px tall at every width and sits above the hero (sticky, in flow).
// Phone: 100svh − 120 header − 120. Laptop: 100svh − 120 header − 64 so the next section peeks.
const HERO_H =
  "h-[max(440px,min(560px,calc(100svh-240px)))] md:h-[min(70svh,640px)] lg:h-[max(460px,min(80svh,750px,calc(100svh-184px)))]";

type CopyProps = {
  lang: Lang;
  eyebrow: string;
  title: React.ReactNode;
  body: string;
  main?: boolean;
  primary: { label: string; to: string };
  secondary: { label: string; to: string };
};

function Copy({ lang, eyebrow, title, body, main = false, primary, secondary }: CopyProps) {
  const H = main ? "h1" : "h2";
  const en = lang === "en";
  return (
    <div className={`container-editorial flex h-full flex-col pb-16 lg:justify-center lg:pb-20 ${main ? "justify-end" : "justify-center"}`}>
      <div className={main ? "max-w-[860px] lg:max-w-[56%]" : "max-w-[860px]"}>
        <div
          data-hero-in
          className={`${en ? "eyebrow" : "eyebrow-cjk"} mb-6 flex items-center gap-3 ${main ? "max-md:hidden" : ""}`}
          style={{ color: "rgba(243,241,235,0.85)" }}
        >
          <span aria-hidden className="block h-px w-8" style={{ background: "var(--of-yellow)" }} />
          {eyebrow}
        </div>
        <H
          data-hero-title
          className="m-0"
          style={{
            color: "var(--of-bg)",
            fontFamily: en ? "var(--of-font-sans)" : "var(--of-font-cjk)",
            fontWeight: en ? 800 : 700,
            fontSize: en
              ? "clamp(2.3rem, min(6.2vw, 9svh), 6rem)"
              : "clamp(2rem, min(5vw, 8svh), 4.75rem)",
            lineHeight: en ? 0.95 : 1.12,
            letterSpacing: en ? "-0.04em" : "-0.01em",
          }}
        >
          {title}
        </H>
        <p
          data-hero-in
          className={`mt-6 max-w-[600px] text-[17px] leading-[1.7] max-md:mt-3 max-md:text-base max-md:[@media(max-height:700px)]:hidden ${main ? "max-md:line-clamp-2 max-md:leading-[1.5]" : ""}`}
          style={{ color: "rgba(243,241,235,0.88)" }}
        >
          {body}
        </p>
        <div data-hero-in className={`mt-8 flex flex-wrap gap-3.5 ${main ? "max-md:mt-5" : ""}`}>
          <Link to={primary.to} className="btn btn-primary">
            {primary.label} <ArrowRight />
          </Link>
          <Link to={secondary.to} className="btn btn-secondary-inverse max-sm:hidden!">
            {secondary.label} <ArrowRight />
          </Link>
        </div>
      </div>
    </div>
  );
}

const Em = ({ lang, children }: { lang: Lang; children: React.ReactNode }) =>
  lang === "en" ? (
    <em className="serif-em" style={{ color: "var(--of-yellow)", fontWeight: 400 }}>
      {children}
    </em>
  ) : (
    <span className="serif-em-cjk" style={{ color: "var(--of-yellow)" }}>
      {children}
    </span>
  );

function buildSlides(lang: Lang): HeroSlide[] {
  const cta = CTA[lang];
  if (lang === "en") {
    return [
      {
        kind: "designed",
        canvas: "none",
        bg: <BlueprintSlide lang={lang} />,
        reveal: "fade",
        textFx: "chars",
        content: (
          <Copy
            main
            lang={lang}
            eyebrow="OCEANICFLO CONSTRUCTION · RICHMOND, BC · EST. 2009"
            title={
              <>
                Building <Em lang={lang}>structured</Em>
                <br />
                construction outcomes.
              </>
            }
            body="Integrated project delivery, design + build, general contracting, construction management and project management, run by one coordinated team."
            primary={{ label: cta.discuss, to: "/contact" }}
            secondary={{ label: cta.exploreServices, to: "/services" }}
          />
        ),
      },
      {
        kind: "photo",
        src: IMAGES.hero,
        alt: "Oceanicflo construction site with tower cranes at dusk",
        reveal: "shutters",
        textFx: "blur",
        content: (
          <Copy
            lang={lang}
            eyebrow="01 · ON SITE"
            title={
              <>
                From drawings
                <br />
                to <Em lang={lang}>structure.</Em>
              </>
            }
            body="Labour, materials, equipment and subcontractors coordinated on site, phase by phase, with one point of accountability."
            primary={{ label: cta.exploreServices, to: "/services" }}
            secondary={{ label: cta.viewWork, to: "/projects" }}
          />
        ),
      },
      {
        kind: "photo",
        src: IMAGES.gallery[0],
        alt: "Residential tower delivered by Oceanicflo",
        reveal: "circle",
        textFx: "lines",
        content: (
          <Copy
            lang={lang}
            eyebrow="02 · SELECTED WORK"
            title={
              <>
                Recent work,
                <br />
                <Em lang={lang}>delivered.</Em>
              </>
            }
            body="Projects across specialized industrial, commercial, residential and institutional contexts in British Columbia."
            primary={{ label: cta.viewWork, to: "/projects" }}
            secondary={{ label: cta.learnAbout, to: "/about" }}
          />
        ),
      },
      {
        kind: "photo",
        src: IMAGES.gallery[3],
        alt: "Stone-clad residence delivered by Oceanicflo",
        reveal: "diagonal",
        textFx: "words",
        content: (
          <Copy
            lang={lang}
            eyebrow="03 · OWNERS & DEVELOPERS"
            title={
              <>
                Have a project
                <br />
                <Em lang={lang}>in mind?</Em>
              </>
            }
            body="Send us what you have today. We follow up on scope, requirements and next steps."
            primary={{ label: cta.discuss, to: "/contact" }}
            secondary={{ label: cta.exploreServices, to: "/services" }}
          />
        ),
      },
    ];
  }
  return [
    {
      kind: "designed",
      canvas: "none",
        bg: <BlueprintSlide lang={lang} />,
      reveal: "fade",
      textFx: "chars",
      content: (
        <Copy
          main
          lang={lang}
          eyebrow="OCEANICFLO · 卑詩省列治文 · 創立於 2009"
          title={
            <>
              以結構化的方式
              <br />
              <Em lang={lang}>有條理地</Em>完成施工。
            </>
          }
          body="整合式專案交付、設計與施工整合、總承包、施工管理及專案管理，由同一個協調團隊負責。"
          primary={{ label: cta.discuss, to: "/zh/contact" }}
          secondary={{ label: cta.exploreServices, to: "/zh/services" }}
        />
      ),
    },
    {
      kind: "photo",
      src: IMAGES.hero,
      alt: "Oceanicflo 施工現場與塔吊",
      reveal: "shutters",
      textFx: "blur",
      content: (
        <Copy
          lang={lang}
          eyebrow="01 · 施工現場"
          title={
            <>
              從設計圖面
              <br />到<Em lang={lang}>實際結構</Em>。
            </>
          }
          body="人工、材料、設備及分包商在現場逐階段協調執行，由單一窗口負責。"
          primary={{ label: cta.exploreServices, to: "/zh/services" }}
          secondary={{ label: cta.viewWork, to: "/zh/projects" }}
        />
      ),
    },
    {
      kind: "photo",
      src: IMAGES.gallery[0],
      alt: "Oceanicflo 完成的住宅大樓",
      reveal: "circle",
      textFx: "lines",
      content: (
        <Copy
          lang={lang}
          eyebrow="02 · 精選專案"
          title={
            <>
              近期完成的
              <br />
              <Em lang={lang}>專案作品</Em>。
            </>
          }
          body="涵蓋卑詩省專業工業、商業、住宅及機構等專案類型。"
          primary={{ label: cta.viewWork, to: "/zh/projects" }}
          secondary={{ label: cta.learnAbout, to: "/zh/about" }}
        />
      ),
    },
    {
      kind: "photo",
      src: IMAGES.gallery[3],
      alt: "Oceanicflo 完成的石材外牆住宅",
      reveal: "diagonal",
      textFx: "words",
      content: (
        <Copy
          lang={lang}
          eyebrow="03 · 業主與開發商"
          title={
            <>
              有專案
              <br />
              <Em lang={lang}>想討論？</Em>
            </>
          }
          body="請將目前可提供的資料寄給我們，我們將就需求、範圍及下一步與您聯絡。"
          primary={{ label: cta.discuss, to: "/zh/contact" }}
          secondary={{ label: cta.exploreServices, to: "/zh/services" }}
        />
      ),
    },
  ];
}

export function HeroSlider({ lang }: { lang: Lang }) {
  return (
    <HeroStage
      slides={buildSlides(lang)}
      className={`${HERO_H}`}
      overlay="linear-gradient(90deg, rgba(17,18,20,0.84) 0%, rgba(17,18,20,0.6) 50%, rgba(17,18,20,0.38) 100%)"
      designedBg="radial-gradient(110% 90% at 78% 40%, #26282b 0%, #16171a 55%, #0d0e10 100%)"
      canvasColor="#edcd20"
      accent="#edcd20"
    />
  );
}
