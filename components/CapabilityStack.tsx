"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { asset } from "@/lib/paths";
import { springs } from "@/lib/motion-tokens";

const capabilities = [
  {
    key: "visual",
    title: "Desain",
    promise: "Visual yang punya arah.",
    description:
      "Saya merancang identitas, publikasi, dan antarmuka yang mudah dikenali, lalu menjaga konsistensinya dari konsep sampai hasil akhir.",
    rows: [
      ["Fokus", "Identitas visual · UI/UX · desain publikasi"],
      ["Perangkat", "Figma · Photoshop · Illustrator · Canva"],
      ["Karya", "FELSIUS · Youth Ranger Indonesia · Rukun Festival"],
    ],
    href: "#karya",
    action: "Lihat karya desain",
    images: ["assets/felsius.webp", "assets/yri.webp", "assets/rukun.webp"],
  },
  {
    key: "web",
    title: "Website",
    promise: "Dari rancangan ke halaman yang hidup.",
    description:
      "Saya membangun website dan produk digital yang menghubungkan kebutuhan pengguna, struktur informasi, visual, serta interaksi yang jelas.",
    rows: [
      ["Fokus", "Riset UX · antarmuka · pengembangan web"],
      ["Proyek", "SIGAP · Portal Desa · Seketika"],
      ["Cara kerja", "Prototipe, uji, perbaiki, lalu rilis"],
    ],
    href: "#website",
    action: "Jelajahi website",
    images: ["assets/sigap-preview.jpg", "assets/youthrangerindonesia-preview.jpg"],
  },
  {
    key: "content",
    title: "Konten",
    promise: "Cerita yang bergerak bersama tim.",
    description:
      "Saya menyusun arah konten, memproduksi foto dan video, serta memimpin kolaborasi kreatif agar pesan sampai ke audiens yang tepat.",
    rows: [
      ["Fokus", "Strategi konten · foto · video · media sosial"],
      ["Perangkat", "Premiere Pro · After Effects · Lightroom · CapCut"],
      ["Hasil", "5 juta+ tayangan dalam dua bulan di YRI"],
    ],
    href: "#pengalaman",
    action: "Lihat pengalaman",
    images: [
      "assets/photography.webp",
      "assets/videography.webp",
      "assets/photography-culture.webp",
    ],
  },
] as const;

function InteractiveVisual({
  item,
  index,
}: {
  item: (typeof capabilities)[number];
  index: number;
}) {
  const [hovering, setHovering] = useState(false);
  const [selected, setSelected] = useState(false);
  const reduce = useReducedMotion();
  const spread = hovering || selected;

  return (
    <button
      className={`capability-visual capability-visual--${item.key}`}
      type="button"
      aria-label={`Gerakkan susunan karya ${item.title}`}
      aria-pressed={selected}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovering(true);
      }}
      onPointerLeave={() => setHovering(false)}
      onClick={() => setSelected((value) => !value)}
    >
      <span className="capability-visual-top" aria-hidden="true">
        <span>{item.key === "web" ? "LAPISAN ANTARMUKA" : item.key === "visual" ? "ARAH VISUAL" : "BINGKAI CERITA"}</span>
        <span>0{index + 1} / 03</span>
      </span>
      <span className="capability-art" aria-hidden="true">
        {item.images.map((source, imageIndex) => {
          const center = (item.images.length - 1) / 2;
          const offset = imageIndex - center;
          return (
            <motion.span
              className="capability-art-card"
              key={source}
              animate={{
                x: spread ? offset * 82 : offset * 16,
                y: spread ? Math.abs(offset) * 14 - 24 : Math.abs(offset) * 9,
                rotate: spread ? offset * 17 : offset * 7,
                scale: spread && imageIndex === Math.round(center) ? 1.04 : 1,
              }}
              transition={reduce ? { duration: 0 } : springs.gentle}
            >
              <Image src={asset(source)} alt="" fill sizes="(max-width: 700px) 45vw, 320px" />
            </motion.span>
          );
        })}
      </span>
      <span className="capability-visual-bottom" aria-hidden="true">
        <span className="capability-dot" /> Arahkan pointer atau tekan gambar
      </span>
    </button>
  );
}

export default function CapabilityStack() {
  return (
    <section className="capabilities" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <div className="capabilities-heading">
          <p className="eyebrow">Keahlian dalam praktik</p>
          <h2 id="skills-title">Yang saya kerjakan.</h2>
          <p>Tiga bidang yang saya hubungkan dalam setiap proyek.</p>
        </div>
        <div className="capabilities-stack">
          {capabilities.map((item, index) => (
            <article className={`capability-card capability-card--${item.key}`} key={item.key}>
              <div className="capability-copy">
                <div>
                  <h3>{item.title}</h3>
                  <p className="capability-promise">{item.promise}</p>
                </div>
                <div className="capability-detail">
                  <p className="capability-description">{item.description}</p>
                  <dl>
                    {item.rows.map(([label, value]) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <a className="capability-link" href={item.href}>
                    {item.action} <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
              <InteractiveVisual item={item} index={index} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
