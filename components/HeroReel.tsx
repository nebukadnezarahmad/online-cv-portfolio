"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { asset } from "@/lib/paths";

const scenes = [
  { label: "Desain", eyebrow: "01 / ARAH VISUAL", title: "Ide menjadi bentuk." },
  { label: "Website", eyebrow: "02 / PRODUK DIGITAL", title: "Bentuk menjadi fungsi." },
  { label: "Cerita", eyebrow: "03 / KONTEN & CERITA", title: "Fungsi menjadi cerita." },
] as const;

const duration = 5400;

function SceneVisual({ index }: { index: number }) {
  if (index === 0) {
    return (
      <>
        <span className="hero-scene-word" aria-hidden="true">CREATE</span>
        <span className="hero-scene-card hero-scene-card--felsius" aria-hidden="true">
          <Image src={asset("assets/felsius.webp")} alt="" fill sizes="220px" priority />
        </span>
        <span className="hero-scene-card hero-scene-card--sigap" aria-hidden="true">
          <Image src={asset("assets/sigap-preview.jpg")} alt="" fill sizes="300px" priority />
        </span>
        <Image
          className="hero-scene-person"
          src={asset("assets/profile.webp")}
          alt=""
          width={1155}
          height={775}
          priority
        />
      </>
    );
  }

  if (index === 1) {
    return (
      <>
        <span className="hero-scene-word" aria-hidden="true">BUILD</span>
        <span className="hero-scene-browser hero-scene-browser--main" aria-hidden="true">
          <Image src={asset("assets/sigap-preview.jpg")} alt="" fill sizes="600px" />
        </span>
        <span className="hero-scene-browser hero-scene-browser--secondary" aria-hidden="true">
          <Image src={asset("assets/youthrangerindonesia-preview.jpg")} alt="" fill sizes="260px" />
        </span>
      </>
    );
  }

  return (
    <>
      <Image
        className="hero-scene-photo"
        src={asset("assets/photography-culture.webp")}
        alt=""
        fill
        sizes="(max-width: 700px) 100vw, 600px"
      />
      <span className="hero-scene-word" aria-hidden="true">STORY</span>
      <span className="hero-scene-card hero-scene-card--festival" aria-hidden="true">
        <Image src={asset("assets/rukun.webp")} alt="" fill sizes="240px" />
      </span>
      <span className="hero-scene-card hero-scene-card--film" aria-hidden="true">
        <Image src={asset("assets/videography.webp")} alt="" fill sizes="260px" />
      </span>
    </>
  );
}

export default function HeroReel() {
  const reel = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(true);
  const [inView, setInView] = useState(true);
  const reduce = useReducedMotion();

  useEffect(() => {
    const update = () => setVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", update);
    update();
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.08 },
    );
    if (reel.current) observer.observe(reel.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !visible || !inView || reduce) return;
    const timer = window.setInterval(() => {
      setActive((value) => (value + 1) % scenes.length);
    }, duration);
    return () => window.clearInterval(timer);
  }, [playing, visible, inView, reduce, active]);

  const scene = scenes[active];
  const moving = playing && visible && inView && !reduce;

  return (
    <div ref={reel} className={`hero-artboard hero-artboard--${active}`} data-motion={moving ? "play" : "pause"} role="group" aria-label="Cuplikan karya Nebukadnezar Ahmad">
      <AnimatePresence initial={false} mode="sync">
        <motion.div
          key={active}
          className={`hero-reel-scene hero-reel-scene--${active}`}
          initial={reduce ? false : { opacity: 0, x: 70, scale: 1.06, rotate: 2 }}
          animate={{ opacity: 1, x: 0, scale: 1, rotate: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, x: -65, scale: 0.95, rotate: -2 }}
          transition={{ duration: reduce ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <SceneVisual index={active} />
        </motion.div>
      </AnimatePresence>

      <div className="hero-reel-top" aria-hidden="true">
        <span>Desain · Digital · Cerita</span>
        <span>{scene.eyebrow}</span>
      </div>

      <div className="hero-reel-bottom">
        <p>{scene.title}</p>
        <div className="hero-reel-controls" aria-label="Pilih cuplikan karya">
          {scenes.map((item, index) => (
            <button
              type="button"
              key={item.label}
              className="hero-reel-step"
              aria-label={`Tampilkan ${item.label}`}
              aria-pressed={active === index}
              onClick={() => setActive(index)}
            >
              <span className="hero-reel-track">
                {active === index && <span key={`${index}-${moving}`} className={`hero-reel-progress${moving ? " is-playing" : ""}`} />}
              </span>
              <span>{`0${index + 1} ${item.label}`}</span>
            </button>
          ))}
          {!reduce && (
            <button
              type="button"
              className="hero-reel-toggle"
              aria-label={playing ? "Jeda cuplikan karya" : "Putar cuplikan karya"}
              onClick={() => setPlaying((value) => !value)}
            >
              {playing ? "Ⅱ" : "▶"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
