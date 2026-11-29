"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function AnimationShell({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const element = root.current!;
    const media = gsap.matchMedia();
    media.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        desktop: "(min-width:1100px) and (pointer:fine)",
      },
      (context) => {
        const { motion: enabled, desktop } = context.conditions!;
        if (!enabled) return;
        const intro = gsap.timeline({
          defaults: { duration: 1.1, ease: "power3.out" },
        });
        intro
          .from(".hero .intro", { y: 20, opacity: 0 }, 0)
          .from(
            ".hero-line",
            { yPercent: 105, rotation: 3, opacity: 0, stagger: 0.12 },
            0.1,
          )
          .from(
            ".hero-role, .hero-summary, .hero-actions, .hero-social",
            { y: 25, opacity: 0, stagger: 0.08 },
            0.35,
          )
          .from(
            ".portrait-entrance",
            { y: 70, rotation: 4, scale: 0.92, opacity: 0, duration: 1.35 },
            0.18,
          );
        if (desktop) {
          const hero = element.querySelector<HTMLElement>(".hero");
          const board = element.querySelector<HTMLElement>(".hero-artboard");
          if (hero && board) {
            const boardCenter = () => {
              const rect = board.getBoundingClientRect();
              const heroRect = hero.getBoundingClientRect();
              return {
                x: window.innerWidth / 2 - (rect.left + rect.width / 2) + Number(gsap.getProperty(board, "x")),
                y: window.innerHeight / 2 - (rect.top + rect.height / 2 - heroRect.top) + Number(gsap.getProperty(board, "y")),
              };
            };
            gsap.timeline({
              scrollTrigger: {
                trigger: ".hero-scroll",
                start: "top top",
                end: "bottom bottom",
                scrub: 0.8,
                invalidateOnRefresh: true,
              },
            })
              .to(".hero-copy", { autoAlpha: 0, y: -75, duration: 0.4 }, 0.06)
              .to(".profile-visual figcaption", { autoAlpha: 0, y: 25, duration: 0.3 }, 0.08)
              .to(board, {
                x: () => boardCenter().x,
                y: () => boardCenter().y,
                scale: () => Math.max(window.innerWidth / board.offsetWidth, window.innerHeight / board.offsetHeight) * 1.025,
                borderRadius: 0,
                ease: "none",
                duration: 0.88,
              }, 0)
              .to(".hero-scroll-message", { autoAlpha: 1, y: 0, duration: 0.23 }, 0.71);
          }
        }
        gsap.to(".reading-progress span", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: element,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.2,
          },
        });
        gsap.fromTo(
          ".summary-words > span",
          { color: "#69809a" },
          {
            color: "#151718",
            stagger: 0.075,
            ease: "none",
            scrollTrigger: {
              trigger: ".about-copy > p:first-child",
              start: "top 95%",
              end: "center 55%",
              scrub: 0.2,
            },
          },
        );
        gsap.from(".skill-ribbon-track", {
          xPercent: -15,
          ease: "none",
          scrollTrigger: {
            trigger: ".skill-ribbon",
            start: "top bottom",
            end: "center center",
            scrub: 0.2,
          },
        });
        const reveals = element.querySelectorAll<HTMLElement>(
          ".section-heading:not(#pengalaman .section-heading), .about-work-card, .education-card, .skills-grid > article, .work-card, .award-list > article, .contact-intro",
        );
        reveals.forEach((target) => {
          gsap.from(target, {
            y: desktop ? 60 : 28,
            opacity: 0.55,
            ease: "none",
            scrollTrigger: {
              trigger: target,
              start: "top 95%",
              end: "center 55%",
              scrub: 0.2,
              once: true,
              onLeave: (self) => {
                self.animation?.progress(1);
              },
            },
          });
        });
        const imageContainers =
          element.querySelectorAll<HTMLElement>(".work-image");
        if (desktop)
          imageContainers.forEach((target) =>
            gsap.fromTo(
              target.querySelector("img"),
              { scale: 1.08 },
              {
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: target,
                  start: "top bottom",
                  end: "center 55%",
                  scrub: 0.2,
                },
              },
            ),
          );
        gsap.from(".contact-intro h2", {
          y: 48,
          ease: "none",
          scrollTrigger: {
            trigger: ".contact-intro h2",
            start: "top 95%",
            end: "center 55%",
            scrub: 0.2,
            once: true,
            onLeave: (self) => {
              self.animation?.progress(1);
            },
          },
        });
      },
      root,
    );
    const focus = (event: FocusEvent) => {
      const node = event.target as HTMLElement;
      const container = node.closest(
        ".work-card, .education-card, .skills-grid > article, .contact-intro",
      );
      if (container) {
        gsap.killTweensOf(container);
        gsap.set(container, { clearProps: "opacity,transform" });
      }
    };
    element.addEventListener("focusin", focus);
    let mounted = true;
    const refresh = () => {
      if (mounted) ScrollTrigger.refresh();
    };
    window.addEventListener("load", refresh, { once: true });
    element.addEventListener("toggle", refresh, true);
    document.fonts.ready.then(refresh);
    const timer = setTimeout(refresh, 300);
    return () => {
      mounted = false;
      clearTimeout(timer);
      media.revert();
      element.removeEventListener("focusin", focus);
      window.removeEventListener("load", refresh);
      element.removeEventListener("toggle", refresh, true);
    };
  }, []);
  return <div ref={root}>{children}</div>;
}
