import React from "react";
import { AbsoluteFill, interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Clouds, LightRays, Moon, Stars, Sun } from "../components/nature";
import { Bird } from "../components/objects";
import { colors, titleFont } from "../theme";
import { clamp, type SceneProps } from "./common";
import { BigFire } from "./IbrahimScenes";
import { Birds, Grass, Twinkle } from "./ShalihScenes";

// Kisah Nabi Adam (QS. Al-Baqarah: 30–38, Al-A'raf: 11–25, Thaha: 115–123).
// Adab (CLAUDE.md): Nabi Adam, Hawa, malaikat, dan Iblis TIDAK digambar dalam bentuk apa pun (tanpa wajah, tubuh,
// siluet, bayangan, tangan, atau lambang pengganti). Tanah digambar sebagai hamparan, bukan bentukan sosok.
// Surga hanya ilustrasi taman; pohon larangan polos tanpa buah karena jenisnya tidak disebut Al-Qur'an.
// Tanpa zoom/geser kamera: yang bergerak hanya benda dan ornamen.

const Hills: React.FC<{ c: [string, string, string]; top?: number }> = ({ c, top = 0 }) => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top, overflow: "visible" }}>
    <path d="M0 640 C260 500 520 560 760 620 C1040 480 1300 500 1520 600 C1700 540 1820 560 1920 600 L1920 1080 L0 1080 Z" fill={c[0]} />
    <path d="M0 740 C340 620 700 690 960 720 C1260 640 1600 660 1920 740 L1920 1080 L0 1080 Z" fill={c[1]} />
    <path d="M0 850 C420 760 800 820 1100 830 C1440 770 1720 790 1920 840 L1920 1080 L0 1080 Z" fill={c[2]} />
  </svg>
);

const Mountains: React.FC<{ c: string; snow?: string }> = ({ c, snow = "#FFFFFF" }) => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
    {[
      [420, 300, 330],
      [760, 220, 420],
      [1180, 290, 360],
      [1560, 240, 400],
    ].map(([x, y, w], i) => (
      <g key={i}>
        <path d={`M${x - w} 760 L${x} ${y} L${x + w} 760 Z`} fill={c} />
        <path d={`M${x - w * 0.2} ${y + (760 - y) * 0.2} L${x} ${y} L${x + w * 0.2} ${y + (760 - y) * 0.2} l-${w * 0.1} -18 l-${w * 0.1} 24 l-${w * 0.1} -24 Z`} fill={snow} />
      </g>
    ))}
  </svg>
);

// Pohon bulat rindang. Tanpa buah.
const RoundTree: React.FC<{ x: number; y: number; s?: number; tone?: "green" | "dusk" | "gold"; seed: string }> = ({ x, y, s = 1, tone = "green", seed }) => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame / 26 + random(seed) * 6) * 1.6;
  const [a, b, c] = tone === "green" ? ["#4FA856", "#6CC26C", "#93DA84"] : tone === "gold" ? ["#3F9A58", "#67C26B", "#B6E58A"] : ["#3D5B62", "#4D7273", "#6A9088"];
  return (
    <svg width={420} height={560} viewBox="0 0 420 560" style={{ position: "absolute", left: x, top: y, scale: `${s}`, transformOrigin: "50% 100%", overflow: "visible" }}>
      <path d="M182 560 C196 460 192 380 186 300 L234 300 C228 380 226 460 246 560 Z" fill={tone === "dusk" ? "#5B4047" : "#8C5A3C"} />
      <path d="M200 380 C170 350 140 340 120 320 M220 360 C250 330 280 325 300 300" stroke={tone === "dusk" ? "#5B4047" : "#8C5A3C"} strokeWidth={16} fill="none" strokeLinecap="round" />
      <g style={{ rotate: `${sway}deg`, transformOrigin: "210px 320px" }}>
        {[
          [110, 250, 92],
          [310, 250, 92],
          [210, 270, 100],
        ].map(([cx, cy, r]) => (
          <circle key={`${cx}${cy}`} cx={cx} cy={cy} r={r} fill={a} />
        ))}
        {[
          [140, 170, 92],
          [280, 170, 92],
          [210, 200, 96],
        ].map(([cx, cy, r]) => (
          <circle key={`${cx}${cy}`} cx={cx} cy={cy} r={r} fill={b} />
        ))}
        <circle cx={205} cy={104} r={80} fill={c} />
        {new Array(12).fill(0).map((_, i) => (
          <path key={i} d={`M${90 + random(`${seed}a${i}`) * 230} ${80 + random(`${seed}b${i}`) * 210} q14 -16 28 0`} stroke={a} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />
        ))}
      </g>
    </svg>
  );
};

const Flowers: React.FC<{ n?: number; y?: number; seed: string }> = ({ n = 13, y = 830, seed }) => {
  const frame = useCurrentFrame();
  return (
    <>
      {new Array(n).fill(0).map((_, i) => (
        <svg key={i} width={70} height={110} viewBox="0 0 70 110" style={{ position: "absolute", left: 340 + (i * 1540) / n + random(`${seed}${i}`) * 60, top: y + (i % 3) * 34, rotate: `${Math.sin(frame / 16 + i) * 6}deg`, transformOrigin: "50% 100%", overflow: "visible" }}>
          <path d="M35 110 V40" stroke={colors.leafDark} strokeWidth={7} strokeLinecap="round" />
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx={35} cy={16} rx={11} ry={17} fill={["#FF9FB8", "#FFC94A", "#FFFFFF", "#B9A7F5"][i % 4]} transform={`rotate(${a} 35 34)`} />
          ))}
          <circle cx={35} cy={34} r={10} fill={i % 4 === 1 ? "#FFFFFF" : "#FFD76A"} />
        </svg>
      ))}
    </>
  );
};

const River: React.FC<{ color?: string }> = ({ color = "#63C4E6" }) => {
  const frame = useCurrentFrame();
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
      <path d="M980 640 C1120 700 760 740 900 800 C1060 860 1560 850 1920 960 L1920 1080 L1060 1080 C900 980 560 880 660 790 C740 720 940 700 920 640 Z" fill={color} />
      {new Array(10).fill(0).map((_, i) => {
        const t = ((frame * 0.7 + i * 20) % 200) / 200;
        return <path key={i} d={`M${820 + t * 760 + (i % 3) * 70} ${790 + t * 210 + (i % 2) * 26} q26 -10 52 0`} stroke="#FFFFFF" strokeWidth={5} fill="none" strokeLinecap="round" opacity={Math.sin(t * Math.PI) * 0.8} />;
      })}
    </svg>
  );
};

const Glow: React.FC<{ n?: number; seed: string; color?: string }> = ({ n = 22, seed, color = "#FFE9A8" }) => {
  const frame = useCurrentFrame();
  return (
    <>
      {new Array(n).fill(0).map((_, i) => {
        const t = ((frame * 0.8 + i * 29) % 280) / 280;
        return <div key={i} style={{ position: "absolute", left: 340 + random(`${seed}${i}`) * 1480 + Math.sin(frame / 24 + i) * 18, top: 860 - t * 700, width: 10, height: 10, borderRadius: "50%", background: color, boxShadow: `0 0 16px 5px ${color}99`, opacity: Math.sin(t * Math.PI) * 0.9 }} />;
      })}
    </>
  );
};

const Leaf: React.FC<{ i: number; seed: string; color: string }> = ({ i, seed, color }) => {
  const frame = useCurrentFrame();
  const y = ((frame * (2.4 + random(`${seed}v${i}`) * 2) + random(`${seed}y${i}`) * 1100) % 1100) - 80;
  return (
    <svg width={56} height={40} viewBox="0 0 56 40" style={{ position: "absolute", left: 340 + random(`${seed}x${i}`) * 1480 + Math.sin(frame / 20 + i) * 46, top: y, rotate: `${Math.sin(frame / 16 + i) * 50 + i * 30}deg` }}>
      <path d="M2 20 C14 0 42 0 54 20 C42 40 14 40 2 20 Z" fill={color} />
      <path d="M6 20 H50" stroke="rgba(0,0,0,0.2)" strokeWidth={3} />
    </svg>
  );
};

// ---------- Bumi yang masih sepi: gunung, sungai, pohon, burung ----------

export const EarthEmptyScene: React.FC<SceneProps> = () => (
  <AbsoluteFill>
    <AbsoluteFill style={{ background: "linear-gradient(#86D0F4, #FFF4D9 70%)" }} />
    <Sun x={1650} y={190} r={84} />
    <Clouds count={4} speed={0.4} maxY={170} seed="ee" />
    <Mountains c="#8FB0CF" />
    <Hills c={["#A9D99A", "#8CCB7C", "#77BD68"]} />
    <River />
    <RoundTree x={330} y={330} s={0.8} seed="e1" />
    <RoundTree x={1470} y={290} s={0.86} seed="e2" />
    <RoundTree x={1210} y={260} s={0.58} seed="e3" />
    <Grass y={850} n={50} seed="eeg" />
    <Flowers seed="eef" n={11} y={870} />
    <Birds n={4} top={170} />
  </AbsoluteFill>
);

// ---------- Bola bumi ----------

export const EarthGlobeScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const shift = (frame * 0.9) % 900;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(circle at 56% 44%, #34418F, #0E1338 72%)" }} />
      <Stars count={130} seed="eg" />
      <div style={{ position: "absolute", left: 1075 - 360, top: 455 - 360, width: 720, height: 720, borderRadius: "50%", background: "rgba(140,210,255,0.16)" }} />
      <svg width={620} height={620} viewBox="0 0 620 620" style={{ position: "absolute", left: 765, top: 145 }}>
        <defs>
          <clipPath id="globe">
            <circle cx={310} cy={310} r={300} />
          </clipPath>
        </defs>
        <circle cx={310} cy={310} r={300} fill="#3FA6DB" />
        <g clipPath="url(#globe)">
          {[-900, 0, 900].map((o) => (
            <g key={o} transform={`translate(${o + shift} 0)`} fill="#7CCB6B">
              <path d="M60 130 C140 70 250 110 270 180 C280 240 190 250 200 320 C190 390 130 360 110 300 C60 260 20 190 60 130 Z" />
              <path d="M400 220 C480 150 620 180 650 260 C660 340 560 330 560 410 C540 500 450 480 440 400 C380 350 350 280 400 220 Z" />
              <path d="M700 90 C770 70 840 110 820 160 C780 200 700 180 700 90 Z" />
              <path d="M180 470 C250 440 350 470 340 520 C280 570 170 550 180 470 Z" />
            </g>
          ))}
          {[120, 300, 460].map((y, i) => (
            <rect key={y} x={((frame * 1.3 + i * 260) % 900) - 220} y={y} width={220} height={34} rx={17} fill="#FFFFFF" opacity={0.75} />
          ))}
          <path d="M310 10 A300 300 0 0 1 310 610 A380 380 0 0 0 310 10 Z" fill="#0E1338" opacity={0.18} />
        </g>
      </svg>
      <Twinkle seed="eg" n={14} left={380} top={110} width={1420} height={640} color="#FFE9A8" />
    </AbsoluteFill>
  );
};

// ---------- Hamparan tanah (bukan bentukan) ----------

export const SoilScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const layers = ["#D9A066", "#C07F4A", "#A4633A", "#7F4A2E"];
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#FFD9A0, #FFF3D6 60%)" }} />
      <LightRays color="rgba(255,245,200,0.55)" />
      <Clouds count={3} speed={0.3} maxY={130} seed="so" color="#FFF6E4" />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {layers.map((c, i) => {
          const g = spring({ frame: frame - i * 8, fps, config: { damping: 16 } });
          const y = 470 + i * 105 + (1 - g) * 300;
          return <path key={c} d={`M0 ${y + 30} C320 ${y - 30} 620 ${y + 50} 960 ${y + 10} C1300 ${y - 30} 1620 ${y + 40} 1920 ${y} L1920 1080 L0 1080 Z`} fill={c} />;
        })}
        {new Array(46).fill(0).map((_, i) => (
          <ellipse key={i} cx={random(`sx${i}`) * 1920} cy={560 + random(`sy${i}`) * 480} rx={8 + random(`sr${i}`) * 16} ry={6 + random(`sr${i}`) * 9} fill={i % 2 ? "#F2D3A2" : "#5F3722"} opacity={0.45} />
        ))}
      </svg>
      {new Array(9).fill(0).map((_, i) => {
        const g = spring({ frame: frame - 24 - i * 6, fps, config: { damping: 11 } });
        return (
          <svg key={i} width={90} height={100} viewBox="0 0 90 100" style={{ position: "absolute", left: 380 + i * 160, top: 392 + (i % 2) * 14, scale: `${g}`, transformOrigin: "50% 100%", overflow: "visible" }}>
            <path d="M45 100 V46" stroke={colors.leafDark} strokeWidth={8} strokeLinecap="round" />
            <path d="M45 60 C14 60 6 34 10 22 C36 22 48 40 45 60 Z" fill={colors.leaf} />
            <path d="M45 52 C76 52 84 26 80 14 C54 14 42 32 45 52 Z" fill="#7CCB6B" />
          </svg>
        );
      })}
      <Glow seed="so" color="#FFFFFF" n={16} />
    </AbsoluteFill>
  );
};

// ---------- Nama-nama benda ----------

const NAMES: { name: string; bg: string; art: (f: number) => React.ReactNode }[] = [
  { name: "Gunung", bg: "#CDE8F7", art: () => <path d="M20 170 L90 50 L130 110 L155 75 L210 170 Z" fill="#7E9CC0" /> },
  {
    name: "Bintang",
    bg: "#2F3A7E",
    art: (f) => <path d="M115 34 L134 88 L192 90 L146 124 L162 180 L115 146 L68 180 L84 124 L38 90 L96 88 Z" fill="#FFC94A" transform={`rotate(${Math.sin(f / 16) * 8} 115 110)`} />,
  },
  {
    name: "Pohon",
    bg: "#FFF1CE",
    art: () => (
      <>
        <rect x={103} y={110} width={24} height={74} rx={8} fill="#8C5A3C" />
        <circle cx={82} cy={96} r={42} fill="#4FA856" />
        <circle cx={148} cy={96} r={42} fill="#4FA856" />
        <circle cx={115} cy={66} r={46} fill="#6CC26C" />
      </>
    ),
  },
  {
    name: "Laut",
    bg: "#DDF4FB",
    art: (f) => (
      <>
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${16 + Math.sin(f / 14 + i) * 8} ${90 + i * 36} q25 -26 50 0 t50 0 t50 0 t50 0`} stroke={["#63C4E6", "#3FA6DB", "#1E86AE"][i]} strokeWidth={16} fill="none" strokeLinecap="round" />
        ))}
      </>
    ),
  },
  {
    name: "Bunga",
    bg: "#FFE3EC",
    art: (f) => (
      <g transform={`rotate(${Math.sin(f / 18) * 6} 115 180)`}>
        <rect x={110} y={100} width={10} height={84} rx={5} fill={colors.leafDark} />
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse key={a} cx={115} cy={52} rx={22} ry={32} fill="#FF8FB1" transform={`rotate(${a} 115 88)`} />
        ))}
        <circle cx={115} cy={88} r={18} fill="#FFD76A" />
      </g>
    ),
  },
  {
    name: "Matahari",
    bg: "#BFE6FA",
    art: (f) => (
      <g transform={`rotate(${f * 0.5} 115 110)`}>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <rect key={a} x={108} y={26} width={14} height={28} rx={7} fill="#FFB347" transform={`rotate(${a} 115 110)`} />
        ))}
        <circle cx={115} cy={110} r={44} fill="#FFC94A" />
      </g>
    ),
  },
];

export const NamesScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(circle at 55% 40%, #FFF8E4, #F9DDA8 75%)" }} />
      <LightRays color="rgba(255,255,255,0.5)" />
      {NAMES.map((n, i) => {
        const g = spring({ frame: frame - 6 - i * 13, fps, config: { damping: 11 } });
        return (
          <div key={n.name} style={{ position: "absolute", left: 420 + (i % 3) * 430, top: 172 + Math.floor(i / 3) * 312 + Math.sin(frame / 20 + i) * 8, width: 330, height: 292, borderRadius: 40, background: "#FFFFFF", boxShadow: "0 14px 26px rgba(120,80,20,0.22)", scale: `${g}`, textAlign: "center" }}>
            <div style={{ margin: "14px auto 0", width: 300, height: 192, borderRadius: 28, background: n.bg, overflow: "hidden" }}>
              <svg width={208} height={192} viewBox="0 0 230 212">{n.art(frame)}</svg>
            </div>
            <div style={{ fontFamily: titleFont, fontWeight: 700, fontSize: 56, color: colors.ink, marginTop: 2 }}>{n.name}</div>
          </div>
        );
      })}
      <Twinkle seed="nm" n={12} left={380} top={80} width={1420} height={720} />
    </AbsoluteFill>
  );
};

// ---------- Belajar: meja, buku, pensil, lampu ----------

export const LearnScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#BFE3F2, #EAF6F4)" }} />
      <div style={{ position: "absolute", left: 1180, top: 110, width: 440, height: 400, borderRadius: 30, border: "20px solid #FFFFFF", background: "linear-gradient(#7CCBF2, #FFF3D6)", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 250, top: 50, width: 90, height: 90, borderRadius: "50%", background: "#FFC94A", boxShadow: "0 0 40px #FFC94A" }} />
        <div style={{ position: "absolute", left: -40, top: 250, width: 520, height: 260, borderRadius: "50%", background: "#8CCB7C" }} />
        <div style={{ position: "absolute", left: 190, top: 0, width: 16, height: 400, background: "#FFFFFF" }} />
      </div>
      <div style={{ position: "absolute", left: 0, top: 760, width: 1920, height: 320, background: "#D9A066", borderTop: "16px solid #B97F47" }} />
      {/* tumpukan buku */}
      {["#E86A7A", "#4E8A4A", "#5B7FD1", "#F2A65A"].map((c, i) => (
        <div key={c} style={{ position: "absolute", left: 420 + (i % 2) * 22, top: 690 - i * 62, width: 300, height: 58, borderRadius: 12, background: c, borderRight: "22px solid #FFF8E6" }} />
      ))}
      {/* buku terbuka */}
      <svg width={620} height={260} viewBox="0 0 620 260" style={{ position: "absolute", left: 830, top: 560 }}>
        <path d="M310 60 C230 10 110 10 20 40 V220 C110 196 230 196 310 240 Z" fill="#FFFDF6" stroke="#4E8A4A" strokeWidth={10} />
        <path d="M310 60 C390 10 510 10 600 40 V220 C510 196 390 196 310 240 Z" fill="#FFF8E6" stroke="#4E8A4A" strokeWidth={10} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <path d={`M60 ${74 + i * 32} q100 -20 210 ${10 + i * 2}`} stroke="#C9B48A" strokeWidth={8} fill="none" strokeLinecap="round" />
            <path d={`M350 ${84 + i * 32} q100 -30 210 -10`} stroke="#C9B48A" strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray={220} strokeDashoffset={interpolate(frame, [10 + i * 16, 40 + i * 16], [220, 0], clamp)} />
          </g>
        ))}
      </svg>
      {/* pensil warna di gelas */}
      {["#FF8FB1", "#FFC94A", "#7CC6F2"].map((c, i) => (
        <div key={c} style={{ position: "absolute", left: 1562 + i * 34, top: 540 + (i % 2) * 20, width: 22, height: 170, background: c, borderRadius: "12px 12px 0 0", rotate: `${(i - 1) * 9}deg` }} />
      ))}
      <div style={{ position: "absolute", left: 1540, top: 640, width: 140, height: 140, borderRadius: "14px 14px 30px 30px", background: "#7E6BC9" }} />
      <Twinkle seed="ln" n={12} left={820} top={470} width={660} height={220} />
    </AbsoluteFill>
  );
};

// ---------- Langit indah: awan & bintang saja (tanpa makhluk) ----------

export const SalamSkyScene: React.FC<SceneProps> = () => (
  <AbsoluteFill>
    <AbsoluteFill style={{ background: "linear-gradient(#5E7FD0, #B9C8F4 48%, #FFE9C9 88%)" }} />
    <LightRays color="rgba(255,255,255,0.32)" />
    <Stars count={60} seed="ss" />
    <Clouds count={6} speed={0.35} maxY={620} seed="ss" />
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
      {[
        [0, 900, 230],
        [260, 930, 200],
        [560, 910, 240],
        [880, 950, 210],
        [1180, 915, 240],
        [1500, 940, 220],
        [1800, 905, 250],
      ].map(([x, y, r]) => (
        <circle key={x} cx={x} cy={y} r={r} fill="#FFFFFF" opacity={0.92} />
      ))}
    </svg>
    <Twinkle seed="ss" n={18} left={360} top={100} width={1440} height={560} color="#FFFFFF" />
  </AbsoluteFill>
);

// ---------- Rumah dengan salam di pintu ----------

export const SalamHomeScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const g = spring({ frame: frame - 12, fps, config: { damping: 10 } });
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#86D0F4, #FFF4D9 75%)" }} />
      <Sun x={1690} y={170} r={74} />
      <Clouds count={3} speed={0.4} maxY={130} seed="sh" />
      <Hills c={["#B6DFA6", "#98D088", "#7DC26E"]} />
      <Birds n={2} top={130} />
      <svg width={900} height={640} viewBox="0 0 900 640" style={{ position: "absolute", left: 650, top: 250 }}>
        <rect x={110} y={230} width={680} height={400} rx={14} fill="#FFF1D6" />
        <path d="M50 250 L450 30 L850 250 Z" fill="#C2566B" />
        <path d="M50 250 L450 30 L850 250" stroke="#9B3D52" strokeWidth={16} fill="none" strokeLinejoin="round" />
        <path d="M360 630 V400 a90 90 0 0 1 180 0 V630 Z" fill="#8C5A3C" />
        <path d="M380 630 V404 a70 70 0 0 1 140 0 V630 Z" fill="#A9714C" />
        <circle cx={500} cy={510} r={10} fill="#FFC94A" />
        {[170, 610].map((x) => (
          <g key={x}>
            <rect x={x} y={340} width={130} height={130} rx={16} fill="#8ED1EC" stroke="#FFFFFF" strokeWidth={12} />
            <path d={`M${x + 65} 340 v130 M${x} 405 h130`} stroke="#FFFFFF" strokeWidth={9} />
          </g>
        ))}
      </svg>
      <div style={{ position: "absolute", left: 760, top: 170, width: 680, textAlign: "center", scale: `${g}`, rotate: `${Math.sin(frame / 22) * 1.5}deg` }}>
        <div style={{ display: "inline-block", background: "#FFFFFF", border: "8px solid #4E8A4A", borderRadius: 50, padding: "12px 46px", fontFamily: titleFont, fontWeight: 700, fontSize: 74, color: "#2F6B3A" }}>Assalamu&apos;alaikum!</div>
      </div>
      <RoundTree x={340} y={350} s={0.82} seed="sh1" />
      <RoundTree x={1530} y={360} s={0.78} seed="sh2" />
      <Flowers seed="shf" n={12} y={860} />
    </AbsoluteFill>
  );
};

// ---------- Senja yang sepi (Iblis tidak digambar) ----------

export const DuskLandScene: React.FC<SceneProps> = () => (
  <AbsoluteFill>
    <AbsoluteFill style={{ background: "linear-gradient(#4F4A86, #C9748A 56%, #F6BE86 78%)" }} />
    <Sun x={1420} y={540} r={100} color="#FFB870" />
    <Clouds count={4} speed={0.3} maxY={260} seed="dl" color="#D9A3BE" />
    <Mountains c="#6A5A93" snow="#A58FC0" />
    <Hills c={["#7A5F86", "#664E76", "#523E64"]} />
    <Grass y={850} n={36} seed="dlg" />
    <Twinkle seed="dl" n={9} top={90} height={200} color="#FFE3B0" />
  </AbsoluteFill>
);

// ---------- Api dan tanah: dua bahan, sama-sama ciptaan Allah ----------

export const FireSoilScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = spring({ frame, fps, config: { damping: 12 } });
  const b = spring({ frame: frame - 40, fps, config: { damping: 12 } });
  const panel: React.CSSProperties = { position: "absolute", top: 172, width: 640, height: 590, borderRadius: 60, border: "12px solid #FFF6D5", overflow: "hidden", boxShadow: "0 18px 34px rgba(0,0,0,0.3)" };
  const tag: React.CSSProperties = { position: "absolute", left: 170, bottom: 24, width: 300, textAlign: "center", borderRadius: 999, background: "#FFF6D5", fontFamily: titleFont, fontWeight: 700, fontSize: 68, color: colors.ink };
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(circle at 56% 44%, #6C5B9C, #352C5E 80%)" }} />
      <Stars count={60} seed="fs" />
      <div style={{ ...panel, left: 390, background: "linear-gradient(#4A2A4F, #8A3F45)", scale: `${a}` }}>
        <div style={{ position: "absolute", left: 60, top: 60 }}>
          <BigFire width={500} cool={0} seed="fs" />
        </div>
        <div style={tag}>Api</div>
      </div>
      <div style={{ ...panel, left: 1130, background: "linear-gradient(#BFE6FA, #FFF3D6)", scale: `${b}` }}>
        <svg width={640} height={640} style={{ position: "absolute", left: 0, top: 0 }}>
          <path d="M0 330 C160 270 420 300 640 340 V640 H0 Z" fill="#C07F4A" />
          <path d="M0 440 C200 400 440 420 640 450 V640 H0 Z" fill="#A4633A" />
          {[120, 300, 480].map((x, i) => (
            <g key={x} transform={`translate(${x} ${300 - (i % 2) * 14}) rotate(${Math.sin(frame / 16 + i) * 5})`}>
              <path d="M0 20 V-60" stroke={colors.leafDark} strokeWidth={9} strokeLinecap="round" />
              <path d="M0 -30 C-40 -30 -46 -64 -42 -76 C-10 -76 2 -54 0 -30 Z" fill={colors.leaf} />
              <path d="M0 -42 C40 -42 46 -76 42 -88 C10 -88 -2 -66 0 -42 Z" fill="#7CCB6B" />
            </g>
          ))}
        </svg>
        <div style={tag}>Tanah</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Taman yang sangat indah ----------

export const ParadiseScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#9ADFEA, #FFF2C4 64%)" }} />
      <LightRays color="rgba(255,250,205,0.6)" />
      <Clouds count={4} speed={0.3} maxY={150} seed="pd" color="#FFF8EA" />
      <Hills c={["#B5E3A0", "#93D487", "#78C572"]} />
      <River color="#6FD0E8" />
      <RoundTree x={330} y={270} s={0.95} tone="gold" seed="p1" />
      <RoundTree x={650} y={230} s={0.64} tone="gold" seed="p2" />
      <RoundTree x={1120} y={220} s={0.66} tone="gold" seed="p3" />
      <RoundTree x={1460} y={260} s={0.98} tone="gold" seed="p4" />
      <Grass y={850} n={60} seed="pdg" />
      <Flowers seed="pdf" n={15} y={850} />
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ position: "absolute", left: ((frame * (2 + i * 0.5) + i * 620) % 2100) - 120, top: 190 + i * 74 + Math.sin(frame / 14 + i) * 20 }}>
          <Bird size={96} flap={frame / 3 + i} color={["#FF9FB8", "#5FA8D8", "#F2A65A"][i]} />
        </div>
      ))}
      <Twinkle seed="pd" n={20} left={360} top={120} width={1440} height={660} color="#FFFFFF" />
    </AbsoluteFill>
  );
};

// ---------- Satu pohon (siang) & saat dibisiki (senja). Polos tanpa buah. ----------

const LowFence: React.FC<{ x: number; y: number; w: number; tone: string }> = ({ x, y, w, tone }) => (
  <svg width={w} height={70} viewBox={`0 0 ${w} 70`} style={{ position: "absolute", left: x, top: y, overflow: "visible" }}>
    {new Array(Math.floor(w / 30)).fill(0).map((_, i) => (
      <circle key={i} cx={15 + i * 30} cy={36 - Math.sin((i / (w / 30)) * Math.PI) * -22} r={15} fill={i % 2 ? tone : "#FFFFFF"} />
    ))}
  </svg>
);

export const OneTreeScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const dusk = scene.visual === "treeDusk";
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: dusk ? "linear-gradient(#3F4578, #8C7BA8 60%, #D9B2A6 82%)" : "linear-gradient(#9ADFEA, #FFF2C4 68%)" }} />
      {dusk ? <Stars count={40} seed="ot" /> : <LightRays color="rgba(255,250,205,0.5)" />}
      <Clouds count={3} speed={0.3} maxY={140} seed="ot" color={dusk ? "#8E86B4" : "#FFF8EA"} />
      <Hills c={dusk ? ["#5E7A84", "#4D6A72", "#3E5960"] : ["#B5E3A0", "#93D487", "#78C572"]} />
      <div style={{ position: "absolute", left: 1085 - 330, top: 130, width: 660, height: 660, borderRadius: "50%", background: dusk ? "rgba(190,170,230,0.14)" : "rgba(255,246,190,0.6)", scale: `${1 + Math.sin(frame / 20) * 0.03}` }} />
      <RoundTree x={875} y={250} s={1.08} tone={dusk ? "dusk" : "gold"} seed="one" />
      <LowFence x={825} y={800} w={520} tone={dusk ? "#8C7BA8" : "#FF9FB8"} />
      <Grass y={850} n={46} seed="otg" />
      {dusk ? null : <Flowers seed="otf" n={11} y={880} />}
      {/* senja + daun tertiup; tanpa garis/lambang apa pun untuk bisikan setan (QC paket 17) */}
      {dusk ? new Array(12).fill(0).map((_, i) => <Leaf key={i} i={i} seed="otl" color={["#6A9088", "#8C7BA8", "#4D7273"][i % 3]} />) : null}
      <Twinkle seed="ot" n={dusk ? 6 : 14} left={740} top={130} width={700} height={560} color={dusk ? "#CFC4EA" : "#FFFFFF"} />
    </AbsoluteFill>
  );
};

// ---------- Daun-daun berguguran ----------

export const LeavesFallScene: React.FC<SceneProps> = () => (
  <AbsoluteFill>
    <AbsoluteFill style={{ background: "linear-gradient(#7FA9B5, #E6DDBE 76%)" }} />
    <Clouds count={4} speed={0.3} maxY={160} seed="lf" color="#DCE4E0" />
    <Hills c={["#9DBE93", "#86AD80", "#6F9A6E"]} />
    <RoundTree x={420} y={280} s={0.9} seed="lf1" />
    <RoundTree x={1420} y={260} s={0.95} seed="lf2" />
    <Grass y={850} n={46} seed="lfg" />
    {new Array(34).fill(0).map((_, i) => (
      <Leaf key={i} i={i} seed="lf" color={["#6CC26C", "#4FA856", "#A8D27A", "#D9C06A"][i % 4]} />
    ))}
  </AbsoluteFill>
);

// ---------- Malam yang tenang ----------

export const NightGlowScene: React.FC<SceneProps> = () => (
  <AbsoluteFill>
    <AbsoluteFill style={{ background: "linear-gradient(#111A4A, #47539A 76%)" }} />
    <Stars count={130} seed="ng" />
    <Moon x={1540} y={220} r={88} />
    <LightRays color="rgba(255,235,170,0.14)" />
    <Hills c={["#3E5A86", "#334D78", "#284066"]} />
    <RoundTree x={360} y={320} s={0.84} tone="dusk" seed="ng1" />
    <RoundTree x={1480} y={330} s={0.76} tone="dusk" seed="ng2" />
    <Grass y={850} n={46} seed="ngg" />
    <Glow seed="ng" n={26} />
  </AbsoluteFill>
);

// ---------- Gelas tumpah (contoh sehari-hari, tanpa sosok) ----------

export const SpillScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const spill = interpolate(frame, [30, 90], [0, 1], clamp);
  const tip = interpolate(frame, [18, 40], [0, 82], clamp);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#FFE7D0, #FFF6EA)" }} />
      {new Array(9).fill(0).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: i * 220, top: 0, width: 110, height: 660, background: "rgba(255,190,160,0.18)" }} />
      ))}
      <div style={{ position: "absolute", left: 560, top: 110, width: 360, height: 300, borderRadius: 26, border: "18px solid #FFFFFF", background: "linear-gradient(#7CCBF2, #CDEFC4)" }} />
      <div style={{ position: "absolute", left: 300, top: 640, width: 1560, height: 440, borderRadius: "40px 40px 0 0", background: "#C98B5A", borderTop: "18px solid #E0A878" }} />
      {/* genangan air */}
      <svg width={800} height={180} viewBox="0 0 800 180" style={{ position: "absolute", left: 940, top: 690, overflow: "visible" }}>
        <path d="M30 80 C120 10 320 30 430 50 C580 20 760 50 770 100 C760 160 560 150 430 140 C280 170 60 160 30 80 Z" fill="#7FD0EC" opacity={0.9} style={{ scale: `${spill}`, transformOrigin: "40px 80px" }} />
        <path d="M160 74 q60 -18 120 0 M460 90 q70 -18 140 4" stroke="#FFFFFF" strokeWidth={8} fill="none" strokeLinecap="round" opacity={spill * 0.8} />
      </svg>
      {/* gelas */}
      <svg width={170} height={230} viewBox="0 0 170 230" style={{ position: "absolute", left: 800, top: 500, rotate: `${tip}deg`, transformOrigin: "88% 96%", overflow: "visible" }}>
        <path d="M14 10 H156 L140 222 H30 Z" fill="rgba(200,236,250,0.75)" stroke="#FFFFFF" strokeWidth={10} strokeLinejoin="round" />
        <path d="M21 90 H149 L140 216 H31 Z" fill="#7FD0EC" opacity={1 - spill} />
      </svg>
      {/* kain lap siap dipakai */}
      <svg width={260} height={130} viewBox="0 0 260 130" style={{ position: "absolute", left: 470, top: 690 }}>
        <path d="M10 30 Q70 4 130 24 T250 26 L238 112 Q170 132 124 112 T18 112 Z" fill="#FF9FB8" />
        <path d="M30 52 Q120 34 226 50 M34 82 Q120 66 222 80" stroke="#FFFFFF" strokeWidth={8} fill="none" strokeLinecap="round" />
      </svg>
      <Twinkle seed="sp" n={6} left={440} top={620} width={330} height={120} />
    </AbsoluteFill>
  );
};

// ---------- Fajar penuh harapan ----------

export const DawnLightScene: React.FC<SceneProps> = () => (
  <AbsoluteFill>
    <AbsoluteFill style={{ background: "linear-gradient(#F4A9B4, #FFD79A 52%, #FFF4D0 78%)" }} />
    <Sun x={1080} y={560} r={150} color="#FFD56B" />
    <LightRays color="rgba(255,248,205,0.6)" />
    <Clouds count={4} speed={0.3} maxY={230} seed="dw" color="#FFE9DD" />
    <Hills c={["#C9D493", "#A9C97E", "#8ABB6C"]} />
    <RoundTree x={340} y={320} s={0.82} seed="dw1" />
    <RoundTree x={1500} y={320} s={0.8} seed="dw2" />
    <Grass y={850} n={50} seed="dwg" />
    <Birds n={4} top={170} />
    <Glow seed="dw" n={20} color="#FFFFFF" />
  </AbsoluteFill>
);

// ---------- Bunga bermekaran ----------

export const BloomScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#9ADFEA, #FFF6D8 74%)" }} />
      <LightRays color="rgba(255,250,205,0.6)" />
      <Clouds count={3} speed={0.35} maxY={150} seed="bm" />
      <Hills c={["#B5E3A0", "#93D487", "#78C572"]} />
      {new Array(11).fill(0).map((_, i) => {
        const g = spring({ frame: frame - 4 - i * 6, fps, config: { damping: 10 } });
        const h = 300 + (i % 3) * 70;
        const c = ["#FF8FB1", "#FFC94A", "#B9A7F5", "#FF9A6B"][i % 4];
        return (
          <svg key={i} width={200} height={h} viewBox={`0 0 200 ${h}`} style={{ position: "absolute", left: 360 + i * 130, top: 880 - h, scale: `${g}`, rotate: `${Math.sin(frame / 20 + i) * 3}deg`, transformOrigin: "50% 100%", overflow: "visible" }}>
            <path d={`M100 ${h} V90`} stroke={colors.leafDark} strokeWidth={11} strokeLinecap="round" />
            <path d={`M100 ${h - 70} C50 ${h - 70} 36 ${h - 116} 40 ${h - 130} C80 ${h - 130} 104 ${h - 104} 100 ${h - 70} Z`} fill={colors.leaf} />
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <ellipse key={a} cx={100} cy={42} rx={27} ry={42} fill={c} transform={`rotate(${a} 100 86)`} />
            ))}
            <circle cx={100} cy={86} r={25} fill="#FFF6D5" />
          </svg>
        );
      })}
      <Grass y={850} n={56} seed="bmg" />
      <Birds n={3} top={130} />
      <Twinkle seed="bm" n={18} left={360} top={110} width={1440} height={620} color="#FFFFFF" />
    </AbsoluteFill>
  );
};

// ---------- Jalan bercahaya: petunjuk Allah ----------

export const LightPathScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#26327A, #7B7FC0 56%, #FFD9A8 76%)" }} />
      <Stars count={90} seed="lp" />
      <LightRays color="rgba(255,240,190,0.3)" />
      <Hills c={["#6C8A9C", "#567A86", "#466A70"]} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <path d="M620 1080 C760 940 1260 920 1200 820 C1150 740 980 750 1060 660 L1110 660 C1060 740 1320 740 1370 830 C1420 940 1180 960 1120 1080 Z" fill="#FFF0C2" />
      </svg>
      {[
        [560, 880, 1],
        [1330, 900, 1],
        [900, 760, 0.72],
        [1400, 740, 0.72],
        [950, 640, 0.48],
        [1180, 620, 0.48],
      ].map(([x, y, s], i) => (
        <svg key={i} width={120} height={230} viewBox="0 0 120 230" style={{ position: "absolute", left: x - 60, top: y - 230, scale: `${s}`, transformOrigin: "50% 100%", overflow: "visible" }}>
          <circle cx={60} cy={60} r={76 + Math.sin(frame / 12 + i) * 6} fill="#FFE08A" opacity={0.25} />
          <rect x={54} y={90} width={12} height={140} rx={6} fill="#5B4636" />
          <path d="M30 34 H90 L80 98 H40 Z" fill="#FFF3C4" stroke="#5B4636" strokeWidth={8} strokeLinejoin="round" />
          <path d="M24 34 L60 6 L96 34 Z" fill="#5B4636" />
          <ellipse cx={60} cy={68} rx={10} ry={17 + Math.sin(frame / 5 + i) * 3} fill="#FFB347" />
        </svg>
      ))}
      <Glow seed="lp" n={22} />
    </AbsoluteFill>
  );
};

// ---------- Ilustrasi pembuka & layar judul Shorts (1000×470) ----------

export const TreeArt: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 1000, height: 470 }}>
      <div style={{ position: "absolute", left: 60, top: 380, width: 880, height: 90, borderRadius: "50%", background: "#93D487" }} />
      <div style={{ position: "absolute", left: 290, top: -10, width: 420, height: 420, borderRadius: "50%", background: "rgba(255,240,170,0.75)", scale: `${1 + Math.sin(frame / 18) * 0.04}` }} />
      <RoundTree x={290} y={-126} s={0.76} tone="gold" seed="art" />
      <div style={{ position: "absolute", left: 720, top: 90, width: 100, textAlign: "center", fontFamily: titleFont, fontWeight: 700, fontSize: 190, lineHeight: 1, color: "#FFFFFF", textShadow: "6px 6px 0 #4E8A4A", scale: `${1 + Math.sin(frame / 9) * 0.08}` }}>?</div>
    </div>
  );
};
