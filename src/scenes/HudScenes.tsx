import React from "react";
import { AbsoluteFill, interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Clouds, LightRays, Moon, Rain, Stars, Sun } from "../components/nature";
import { Ant, Bird } from "../components/objects";
import { usePhraseFrameOr } from "../lib/voice";
import { bodyFont, colors, titleFont } from "../theme";
import { clamp, type SceneProps } from "./common";
import { Birds, Grass, Jar, Palm, SheCamel, Twinkle } from "./ShalihScenes";

// Kisah Nabi Hud & kaum 'Ad (QS. Al-A'raf: 65–72, Hud: 50–60, Al-Ahqaf: 21–25, Al-Haqqah: 6–8, Fussilat: 15).
// Adab (CLAUDE.md): Nabi Hud, kaum 'Ad, orang beriman, Nabi Muhammad, dan Aisyah TIDAK digambar (tanpa wajah, tubuh,
// siluet, bayangan, tangan). Yang digambar: bukit pasir, tiang & bangunan tinggi, kebun, ternak, awan, angin, hujan,
// dan rumah kosong. Azab cukup lewat awan, garis angin, dan lembah yang sepi. Tanpa jasad maupun batang yang rebah.
// Tanpa zoom/geser kamera: yang bergerak hanya benda dan ornamen.

type Mood = "day" | "dawn" | "dusk" | "night" | "cloudy" | "quiet";

const SKY: Record<Mood, string> = {
  day: "linear-gradient(#7CCBF2, #FFF3D6 72%)",
  dawn: "linear-gradient(#F7B7A3, #FFE6A8 60%, #FFF6D8 78%)",
  dusk: "linear-gradient(#5E5B9A, #E88D67 58%, #FFD08F 76%)",
  night: "linear-gradient(#10163F, #3E4A8C 78%)",
  cloudy: "linear-gradient(#6E7F98, #C9C9C4 78%)",
  quiet: "linear-gradient(#B7CAD6, #F0E4CC 74%)",
};
// [bukit jauh, bukit tengah, bukit dekat]
const DUNE: Record<Mood, [string, string, string]> = {
  day: ["#F0C584", "#E8B26A", "#F6D79C"],
  dawn: ["#EDB384", "#E2A06C", "#F5CC98"],
  dusk: ["#B9745C", "#A2604F", "#C98A68"],
  night: ["#4A4C82", "#3C3E70", "#575992"],
  cloudy: ["#B7A58A", "#A59274", "#C6B596"],
  quiet: ["#DDC7A2", "#D0B68C", "#E8D6B4"],
};
const STONE: Record<Mood, [string, string, string]> = {
  day: ["#FBEBCB", "#E6C894", "#B98F57"],
  dawn: ["#FBE0C0", "#E3B98A", "#AD7B52"],
  dusk: ["#D49A7C", "#B57760", "#744640"],
  night: ["#7D80B8", "#62659E", "#353766"],
  cloudy: ["#CFC3AC", "#B3A488", "#7B6D56"],
  quiet: ["#E9DCC2", "#CDBA96", "#97845F"],
};

const Sky: React.FC<{ mood: Mood; seed: string }> = ({ mood, seed }) => (
  <>
    <AbsoluteFill style={{ background: SKY[mood] }} />
    {mood === "night" ? (
      <>
        <Stars count={110} seed={seed} />
        <Moon x={1560} y={220} r={84} />
      </>
    ) : null}
    {mood === "day" ? <Sun x={1650} y={200} r={82} /> : null}
    {mood === "dawn" ? <Sun x={1120} y={560} r={130} color="#FFD56B" /> : null}
    {mood === "dusk" ? <Sun x={1540} y={470} r={110} color="#FFB870" /> : null}
    {mood === "day" || mood === "dawn" || mood === "quiet" ? (
      <Clouds count={3} speed={0.35} seed={seed} maxY={160} color={mood === "dawn" ? "#FFE3D2" : "#FFFFFF"} />
    ) : null}
  </>
);

const Dunes: React.FC<{ mood: Mood; layer: "back" | "front" }> = ({ mood, layer }) => {
  const [a, b, c] = DUNE[mood];
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
      {layer === "back" ? (
        <>
          <path d="M0 640 C260 470 460 560 700 610 C980 470 1220 480 1480 600 C1660 520 1800 540 1920 590 L1920 1080 L0 1080 Z" fill={a} />
          <path d="M0 720 C300 610 620 690 900 700 C1200 620 1540 640 1920 720 L1920 1080 L0 1080 Z" fill={b} />
        </>
      ) : (
        <>
          <path d="M0 830 C380 730 760 800 1080 812 C1420 740 1700 770 1920 826 L1920 1080 L0 1080 Z" fill={c} />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${120 + i * 560} ${880 + i * 24} q90 -22 180 0 t180 0`} stroke={b} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.6} />
          ))}
        </>
      )}
    </svg>
  );
};

// Tiang tinggi bergaris (QS. Al-Fajr: 7), tanpa hiasan sosok
const Pillar: React.FC<{ x: number; base: number; h: number; w?: number; mood: Mood; grow?: number }> = ({ x, base, h, w = 92, mood, grow = 1 }) => {
  const [light, mid, dark] = STONE[mood];
  const hh = h * grow;
  return (
    <div style={{ position: "absolute", left: x, top: base - hh, width: w, height: hh }}>
      <div style={{ position: "absolute", left: -16, top: 0, width: w + 32, height: 30, borderRadius: 8, background: mid, borderBottom: `6px solid ${dark}` }} />
      <div style={{ position: "absolute", left: 0, top: 30, width: w, bottom: 24, background: `linear-gradient(90deg, ${light}, ${mid} 70%, ${dark})` }} />
      {[0.25, 0.5, 0.75].map((f) => (
        <div key={f} style={{ position: "absolute", left: w * f - 3, top: 44, width: 6, bottom: 34, borderRadius: 3, background: dark, opacity: 0.25 }} />
      ))}
      <div style={{ position: "absolute", left: -20, bottom: 0, width: w + 40, height: 28, borderRadius: 8, background: mid, borderTop: `6px solid ${light}` }} />
    </div>
  );
};

// Bangunan tinggi bertingkat dengan pintu dan jendela lengkung
const Tower: React.FC<{ x: number; base: number; w: number; h: number; mood: Mood; lit?: boolean; dome?: boolean }> = ({ x, base, w, h, mood, lit, dome }) => {
  const [light, mid, dark] = STONE[mood];
  const win = lit ? "#FFD98A" : dark;
  return (
    <svg width={w} height={h + 90} viewBox={`0 0 ${w} ${h + 90}`} style={{ position: "absolute", left: x, top: base - h - 90, overflow: "visible" }}>
      {dome ? <path d={`M${w * 0.18} 92 C${w * 0.18} 10 ${w * 0.82} 10 ${w * 0.82} 92 Z`} fill={mid} /> : null}
      <rect x={0} y={90} width={w} height={h} fill={light} />
      <rect x={w * 0.76} y={90} width={w * 0.24} height={h} fill={mid} />
      {new Array(Math.floor(w / 44)).fill(0).map((_, i) => (
        <rect key={i} x={6 + i * 44} y={68} width={28} height={26} fill={i * 44 > w * 0.72 ? mid : light} />
      ))}
      <rect x={-8} y={90} width={w + 16} height={16} fill={dark} opacity={0.5} />
      {[0, 1].map((r) =>
        [0.26, 0.6].map((f) => (
          <path
            key={`${r}${f}`}
            d={`M${w * f - 16} ${190 + r * 110} v-34 a16 18 0 0 1 32 0 v34 Z`}
            fill={win}
            opacity={h > 220 + r * 110 ? 1 : 0}
          />
        )),
      )}
      <path d={`M${w * 0.44 - 30} ${h + 90} v-70 a30 34 0 0 1 60 0 v70 Z`} fill={lit ? "#FFC76B" : dark} />
    </svg>
  );
};

const AdCity: React.FC<{ mood: Mood; lit?: boolean }> = ({ mood, lit }) => (
  <>
    <Tower x={470} base={790} w={210} h={300} mood={mood} lit={lit} />
    <Pillar x={730} base={800} h={450} mood={mood} />
    <Tower x={870} base={796} w={280} h={390} mood={mood} lit={lit} dome />
    <Pillar x={1200} base={800} h={450} mood={mood} />
    <Tower x={1340} base={790} w={220} h={270} mood={mood} lit={lit} />
    <Pillar x={1610} base={796} h={350} w={76} mood={mood} />
  </>
);

// Garis angin melengkung. dir 1 = ke kanan (dari barat ke timur)
const WindLines: React.FC<{ n?: number; seed: string; speed?: number; top?: number; height?: number; color?: string; curl?: boolean }> = ({
  n = 14,
  seed,
  speed = 14,
  top = 180,
  height = 640,
  color = "#FFFFFF",
  curl = true,
}) => {
  const frame = useCurrentFrame();
  return (
    <>
      {new Array(n).fill(0).map((_, i) => {
        const len = 260 + random(`${seed}l${i}`) * 260;
        const x = ((frame * speed * (0.7 + random(`${seed}s${i}`) * 0.6) + random(`${seed}x${i}`) * 2700) % 2700) - 600;
        const y = top + random(`${seed}y${i}`) * height + Math.sin(frame / 12 + i) * 10;
        return (
          <svg key={i} width={len + 80} height={110} style={{ position: "absolute", left: x, top: y, overflow: "visible", opacity: 0.45 + random(`${seed}o${i}`) * 0.4 }}>
            <path
              d={`M0 60 C${len * 0.3} 30 ${len * 0.6} 84 ${len} 56 ${curl && i % 3 === 0 ? `c70 -16 56 -66 18 -54 c-26 10 -10 38 14 28` : ""}`}
              stroke={color}
              strokeWidth={8}
              fill="none"
              strokeLinecap="round"
            />
          </svg>
        );
      })}
    </>
  );
};

const Sand: React.FC<{ n?: number; seed: string; color?: string }> = ({ n = 40, seed, color = "#F3DDB0" }) => {
  const frame = useCurrentFrame();
  return (
    <>
      {new Array(n).fill(0).map((_, i) => {
        const x = ((frame * (9 + random(`${seed}v${i}`) * 12) + random(`${seed}x${i}`) * 2100) % 2100) - 90;
        const s = 7 + random(`${seed}r${i}`) * 10;
        return <div key={i} style={{ position: "absolute", left: x, top: 420 + random(`${seed}y${i}`) * 440 + Math.sin(frame / 9 + i) * 16, width: s * 1.8, height: s, borderRadius: s, background: color, opacity: 0.75 }} />;
      })}
    </>
  );
};

// Awan besar abu-abu yang bergulung
const BigCloud: React.FC<{ x: number; y: number; w?: number; tone?: "grey" | "soft" }> = ({ x, y, w = 1200, tone = "grey" }) => {
  const frame = useCurrentFrame();
  const [top, mid, low] = tone === "grey" ? ["#A7B2C3", "#8694A9", "#64728A"] : ["#E4EBF2", "#C6D2DF", "#9FB0C4"];
  const puffs: [number, number, number][] = [
    [150, 250, 120],
    [290, 170, 150],
    [470, 120, 175],
    [680, 130, 180],
    [870, 180, 155],
    [1030, 255, 120],
  ];
  return (
    <svg width={w} height={w * 0.36} viewBox="0 0 1180 425" style={{ position: "absolute", left: x, top: y, overflow: "visible" }}>
      {puffs.map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy + Math.sin(frame / 22 + i * 1.3) * 9} r={r} fill={top} />
      ))}
      {puffs.map(([cx, cy, r], i) => (
        <circle key={`m${i}`} cx={cx + 12} cy={cy + 58 + Math.sin(frame / 22 + i * 1.3) * 9} r={r * 0.86} fill={mid} />
      ))}
      <rect x={50} y={250} width={1080} height={150} rx={75} fill={mid} />
      <rect x={90} y={322} width={1000} height={82} rx={41} fill={low} />
    </svg>
  );
};

// ---------- Lembah Al-Ahqaf (siang / senja / malam / fajar / sepi) ----------

export const AdValleyScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const v = scene.visual;
  const mood: Mood = v === "adValleyDusk" ? "dusk" : v === "adNight" ? "night" : v === "adDawn" ? "dawn" : v === "adQuiet" ? "quiet" : "day";
  return (
    <AbsoluteFill>
      <Sky mood={mood} seed={`hv${mood}`} />
      {mood === "dawn" ? <LightRays color="rgba(255,240,180,0.45)" /> : null}
      <Dunes mood={mood} layer="back" />
      <AdCity mood={mood} lit={mood === "dusk" || mood === "night"} />
      <Dunes mood={mood} layer="front" />
      {mood === "day" ? (
        <>
          <Palm x={250} y={440} s={0.95} seed="av1" />
          <Palm x={1640} y={440} s={0.9} seed="av2" />
          <Jar x={690} y={680} s={0.6} />
          <Jar x={1170} y={690} s={0.55} color="#D98B4F" />
          <Birds />
        </>
      ) : null}
      {mood === "dawn" ? (
        <>
          <Birds n={4} top={170} />
          <Twinkle seed="avd" n={10} top={180} height={300} color="#FFFFFF" />
        </>
      ) : null}
      {mood === "night" ? (
        <>
          <LightRays color="rgba(255,235,170,0.12)" />
          {new Array(20).fill(0).map((_, i) => {
            const t = ((frame * 0.9 + i * 23) % 260) / 260;
            return (
              <div key={i} style={{ position: "absolute", left: 420 + random(`an${i}`) * 1240 + Math.sin(frame / 22 + i) * 20, top: 780 - t * 620, width: 13, height: 13, borderRadius: "50%", background: "#FFE9A8", boxShadow: "0 0 18px 6px rgba(255,225,140,0.7)", opacity: Math.sin(t * Math.PI) }} />
            );
          })}
        </>
      ) : null}
      {mood === "dusk" ? <Twinkle seed="avk" n={7} color="#FFE3B0" top={120} height={170} /> : null}
      {mood === "quiet"
        ? new Array(9).fill(0).map((_, i) => (
            <div key={i} style={{ position: "absolute", left: ((frame * 3 + i * 240) % 2100) - 160, top: 690 + (i % 4) * 44, width: 150, height: 6, borderRadius: 3, background: "rgba(255,255,255,0.6)" }} />
          ))
        : null}
    </AbsoluteFill>
  );
};

// ---------- Kuat & besar: balok batu raksasa tersusun (tanpa sosok) ----------

export const AdStrongScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [light, mid, dark] = STONE.day;
  const blocks: [number, number][] = [
    [560, 0],
    [800, 0],
    [1040, 0],
    [1280, 0],
    [680, 1],
    [920, 1],
    [1160, 1],
    [800, 2],
    [1040, 2],
    [920, 3],
  ];
  return (
    <AbsoluteFill>
      <Sky mood="day" seed="as" />
      <Dunes mood="day" layer="back" />
      <Pillar x={370} base={830} h={560} w={110} mood="day" />
      <Pillar x={1630} base={830} h={560} w={110} mood="day" />
      <Dunes mood="day" layer="front" />
      {blocks.map(([x, row], i) => {
        const p = spring({ frame: frame - 4 - i * 6, fps, config: { damping: 13 } });
        return (
          <div key={i} style={{ position: "absolute", left: x, top: 706 - row * 142 - (1 - p) * 420, width: 228, height: 134, borderRadius: 16, background: `linear-gradient(${light}, ${mid})`, border: `6px solid ${dark}`, opacity: Math.min(1, p * 2) }}>
            <div style={{ position: "absolute", left: 24, top: 26, width: 70, height: 8, borderRadius: 4, background: dark, opacity: 0.3 }} />
            <div style={{ position: "absolute", right: 30, bottom: 26, width: 54, height: 8, borderRadius: 4, background: dark, opacity: 0.3 }} />
          </div>
        );
      })}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const t = ((frame + i * 14) % 70) / 70;
        return <div key={i} style={{ position: "absolute", left: 540 + i * 170, top: 810 - t * 50, width: 60 + t * 50, height: 36, borderRadius: 40, background: "#FFF1D0", opacity: (1 - t) * 0.6 }} />;
      })}
      <Birds n={2} top={130} />
    </AbsoluteFill>
  );
};

// ---------- Kebun, mata air, dan ternak ----------

const Sheep: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 0 }) => {
  const frame = useCurrentFrame();
  const eat = interpolate(Math.sin(frame / 20 + k), [-0.2, 0.6], [0, 20], clamp);
  return (
    <svg width={230} height={180} viewBox="0 0 230 180" style={{ position: "absolute", left: x, top: y, scale: `${s}`, transformOrigin: "50% 100%", overflow: "visible" }}>
      {[78, 104, 150, 174].map((lx) => (
        <rect key={lx} x={lx} y={122} width={13} height={48} rx={6} fill="#6B4A3A" />
      ))}
      {[
        [90, 84, 40],
        [126, 68, 44],
        [164, 84, 40],
        [104, 108, 36],
        [150, 110, 36],
      ].map(([cx, cy, r]) => (
        <circle key={`${cx}${cy}`} cx={cx} cy={cy} r={r} fill="#FFFDF6" />
      ))}
      <g style={{ translate: `0px ${eat}px` }}>
        <ellipse cx={50} cy={86} rx={30} ry={25} fill="#7B5745" />
        <ellipse cx={74} cy={72} rx={16} ry={8} fill="#6B4A3A" transform="rotate(28 74 72)" />
        <circle cx={62} cy={60} r={17} fill="#FFFDF6" />
        <circle cx={42} cy={82} r={5} fill="#FFFFFF" />
        <circle cx={41} cy={83} r={3} fill={colors.ink} />
      </g>
    </svg>
  );
};

export const AdGardenScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky mood="day" seed="ag" />
      <Dunes mood="day" layer="back" />
      <div style={{ position: "absolute", left: -120, top: 640, width: 2160, height: 560, borderRadius: "42% 42% 0 0", background: "#9BD17B" }} />
      <Palm x={330} y={300} s={1.05} seed="ag1" />
      <Palm x={560} y={350} s={0.85} seed="ag2" />
      <Palm x={1540} y={300} s={1.05} seed="ag3" />
      {/* mata air mengalir */}
      <svg width={760} height={250} viewBox="0 0 760 250" style={{ position: "absolute", left: 660, top: 620 }}>
        <ellipse cx={380} cy={110} rx={340} ry={80} fill="#E3CB97" />
        <ellipse cx={380} cy={106} rx={310} ry={66} fill="#4FB4DA" />
        {[0, 1, 2, 3].map((i) => {
          const t = ((frame + i * 25) % 100) / 100;
          return <ellipse key={i} cx={380} cy={106} rx={24 + t * 260} ry={6 + t * 54} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={(1 - t) * 0.7} />;
        })}
      </svg>
      <Grass y={790} n={60} seed="agg" />
      <Sheep x={470} y={650} k={0} />
      <Sheep x={1330} y={640} k={1.4} s={1.1} />
      <Sheep x={1090} y={760} k={2.7} s={0.95} />
      <div style={{ position: "absolute", left: 860, top: 372 }}>
        <SheCamel w={340} headDown={0.2} />
      </div>
      {[440, 760, 1000, 1500, 1690].map((x, i) => (
        <div key={x} style={{ position: "absolute", left: x, top: 840 + (i % 2) * 26, width: 34, height: 34, borderRadius: "50%", background: ["#FF8FB1", "#FFC94A", "#B9A7F5", "#FF7A59", "#FFFFFF"][i], boxShadow: "inset 0 0 0 9px rgba(255,255,255,0.45)", scale: `${1 + Math.sin(frame / 12 + i) * 0.1}` }} />
      ))}
      <Twinkle seed="ag" n={10} left={700} top={650} width={660} height={120} color="#FFFFFF" />
      <Birds n={2} />
    </AbsoluteFill>
  );
};

// ---------- Tiang-tiang tinggi tumbuh ke langit ----------

export const AdPillarsScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      <Sky mood="day" seed="ap" />
      <LightRays color="rgba(255,240,180,0.35)" />
      <Dunes mood="day" layer="back" />
      {[380, 580, 780, 980, 1180, 1380, 1580].map((x, i) => (
        <Pillar key={x} x={x} base={850} h={[520, 590, 650, 690, 650, 590, 520][i]} w={104} mood="day" grow={spring({ frame: frame - Math.abs(3 - i) * 7, fps, config: { damping: 15 } })} />
      ))}
      <Dunes mood="day" layer="front" />
      <Twinkle seed="ap" n={14} left={380} top={140} width={1300} height={380} />
      <Birds n={3} top={120} />
    </AbsoluteFill>
  );
};

// ---------- Istana & benteng di tanah tinggi ----------

export const AdPalaceScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const [light, mid, dark] = STONE.dusk;
  return (
    <AbsoluteFill>
      <Sky mood="dusk" seed="al" />
      <Dunes mood="dusk" layer="back" />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <path d="M330 1000 C520 700 640 590 780 580 L1240 580 C1400 600 1520 720 1720 1000 Z" fill="#8E5349" />
        <path d="M520 860 C700 770 1300 770 1540 860 M620 740 C800 680 1200 680 1420 740" stroke="#6E3E3B" strokeWidth={9} fill="none" opacity={0.6} />
      </svg>
      <Tower x={800} base={600} w={130} h={250} mood="dusk" lit />
      <Tower x={920} base={600} w={210} h={340} mood="dusk" lit dome />
      <Tower x={1120} base={600} w={130} h={250} mood="dusk" lit />
      {/* benteng di kaki bukit */}
      <svg width={1100} height={170} viewBox="0 0 1100 170" style={{ position: "absolute", left: 470, top: 690 }}>
        {new Array(14).fill(0).map((_, i) => (
          <rect key={i} x={10 + i * 78} y={0} width={48} height={40} fill={mid} />
        ))}
        <rect x={0} y={34} width={1100} height={136} fill={mid} />
        <rect x={0} y={34} width={1100} height={14} fill={light} opacity={0.6} />
        {[0, 1].map((r) => new Array(12).fill(0).map((_, i) => <rect key={`${r}${i}`} x={20 + i * 90 + r * 40} y={70 + r * 44} width={60} height={26} rx={6} fill={dark} opacity={0.22} />))}
        <path d="M505 170 v-64 a45 48 0 0 1 90 0 v64 Z" fill={dark} />
      </svg>
      <Dunes mood="dusk" layer="front" />
      {/* bendera kecil di puncak */}
      {[865, 1185].map((x, i) => (
        <svg key={x} width={90} height={110} viewBox="0 0 90 110" style={{ position: "absolute", left: x - 6, top: 226, overflow: "visible" }}>
          <rect x={0} y={0} width={7} height={110} fill={dark} />
          <path d={`M7 6 Q30 ${-4 + Math.sin(frame / 7 + i) * 9} 48 10 T84 12 L84 44 Q60 ${50 + Math.sin(frame / 7 + i) * 9} 46 42 T7 42 Z`} fill="#E9B44C" />
        </svg>
      ))}
      <Twinkle seed="al" n={6} color="#FFE3B0" top={110} height={150} />
    </AbsoluteFill>
  );
};

// ---------- Jalan di lembah: ajakan yang tulus (jalan & papan arah cahaya, tanpa sosok) ----------

export const AdPathScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky mood="dawn" seed="apt" />
      <LightRays color="rgba(255,245,200,0.5)" />
      <Dunes mood="dawn" layer="back" />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <path d="M640 1080 C760 940 1240 900 1180 800 C1130 730 960 740 1050 660 C1080 630 1110 620 1120 600 L1140 600 C1140 640 1130 660 1110 690 C1080 740 1330 740 1370 830 C1400 930 1120 960 1080 1080 Z" fill="#FFF3CF" />
      </svg>
      {new Array(12).fill(0).map((_, i) => {
        const t = i / 11;
        const on = 0.5 + 0.5 * Math.sin(frame / 10 - i * 0.7);
        return <div key={i} style={{ position: "absolute", left: [620, 760, 900, 1070, 1150, 1090, 960, 1000, 1010, 1060, 1080, 1100][i] + (i % 2 ? 210 * (1 - t) : 0), top: 900 - t * 310, width: 22 - t * 12, height: 22 - t * 12, borderRadius: "50%", background: "#FFC94A", boxShadow: "0 0 22px 8px rgba(255,210,100,0.8)", opacity: 0.35 + on * 0.65 }} />;
      })}
      <Palm x={420} y={390} s={0.95} seed="pt1" />
      <Palm x={1490} y={380} s={1} seed="pt2" />
      <Tower x={1660} base={760} w={150} h={210} mood="dawn" />
      <Grass y={800} n={26} seed="ptg" left={380} width={420} />
      <Grass y={800} n={26} seed="pth" left={1440} width={440} />
      <Birds n={3} top={150} />
    </AbsoluteFill>
  );
};

// ---------- Hujan rahmat: tanah kering menjadi hijau ----------

export const RainGiftScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const green = interpolate(frame, [20, 110], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#9CC9E4, #EAF6EE 76%)" }} />
      <svg width={1200} height={620} viewBox="0 0 1200 620" style={{ position: "absolute", left: 400, top: 190, opacity: 0.55 }}>
        {["#F28C8C", "#F7C46C", "#F6EB8B", "#8FD6A0", "#83BDF0", "#B7A1EA"].map((c, i) => (
          <path key={c} d={`M${40 + i * 24} 600 A${560 - i * 24} ${560 - i * 24} 0 0 1 ${1160 - i * 24} 600`} stroke={c} strokeWidth={24} fill="none" strokeDasharray={1800} strokeDashoffset={1800 * (1 - interpolate(frame, [40, 130], [0, 1], clamp))} />
        ))}
      </svg>
      <BigCloud x={330} y={40} w={640} tone="soft" />
      <BigCloud x={980} y={20} w={720} tone="soft" />
      <Rain count={70} opacity={0.5} />
      <div style={{ position: "absolute", left: -200, top: 640, width: 2320, height: 640, borderRadius: "50% 50% 0 0", background: "#D9B27A" }} />
      <div style={{ position: "absolute", left: -200, top: 640, width: 2320, height: 640, borderRadius: "50% 50% 0 0", background: "#8CCB74", opacity: green }} />
      {new Array(10).fill(0).map((_, i) => {
        const g = spring({ frame: frame - 18 - i * 7, fps, config: { damping: 11 } });
        return (
          <svg key={i} width={150} height={190} viewBox="0 0 150 190" style={{ position: "absolute", left: 370 + i * 135, top: 560 + (i % 3) * 55, scale: `${g}`, transformOrigin: "50% 100%", rotate: `${Math.sin(frame / 18 + i) * 3}deg` }}>
            <path d="M75 190 C72 140 78 90 75 50" stroke={colors.leafDark} strokeWidth={9} fill="none" strokeLinecap="round" />
            <path d="M75 110 C30 112 18 76 24 60 C58 60 78 82 75 110 Z" fill={colors.leaf} />
            <path d="M75 84 C120 84 132 46 126 32 C92 34 72 56 75 84 Z" fill="#58B65C" />
            <circle cx={75} cy={42} r={19} fill={["#FFC94A", "#FF8FB1", "#B9A7F5"][i % 3]} />
            <circle cx={75} cy={42} r={8} fill="#FFF6D5" />
          </svg>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- Semut, burung, unta: semua dalam kekuasaan Allah ----------

const Medallion: React.FC<{ x: number; on: number; bg: string; title: string; children: React.ReactNode }> = ({ x, on, bg, title, children }) => (
  <div style={{ position: "absolute", left: x, top: 230, width: 410, scale: `${on}` }}>
    <div style={{ position: "relative", width: 410, height: 410, borderRadius: "50%", background: bg, border: "12px solid #FFF6D5", boxShadow: "0 0 50px 12px rgba(255,225,140,0.5)", overflow: "hidden" }}>{children}</div>
    <div style={{ margin: "18px auto 0", width: 260, textAlign: "center", background: "#FFF6D5", borderRadius: 999, fontFamily: titleFont, fontWeight: 700, fontSize: 50, color: colors.ink, padding: "4px 0" }}>{title}</div>
  </div>
);

export const CreaturesScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = usePhraseFrameOr("semut yang kecil", 15);
  const b = usePhraseFrameOr("burung yang terbang", 40);
  const c = usePhraseFrameOr("unta yang besar", 65);
  const pop = (d: number) => spring({ frame: frame - d, fps, config: { damping: 11 } });
  return (
    <AbsoluteFill>
      <Sky mood="night" seed="cr" />
      <LightRays color="rgba(255,235,170,0.16)" />
      <Dunes mood="night" layer="back" />
      <Dunes mood="night" layer="front" />
      <Twinkle seed="cr" n={14} left={340} top={90} width={1450} height={600} color="#FFE9A8" />
      <Medallion x={370} on={pop(a)} bg="linear-gradient(#CDEBC2, #E3BE85 62%)" title="Semut">
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ position: "absolute", left: ((i * 170 + frame * 1.6) % 510) - 110, top: 200 + (i % 2) * 44 }}>
            <Ant size={130} walk={frame + i * 4} carrying={i === 1} />
          </div>
        ))}
      </Medallion>
      <Medallion x={850} on={pop(b)} bg="linear-gradient(#8FD3F4, #FFF3D6)" title="Burung">
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ position: "absolute", left: 40 + i * 110, top: 90 + i * 76 + Math.sin(frame / 10 + i * 2) * 16 }}>
            <Bird size={120} flap={frame / 3 + i} color={["#FF9FB8", "#5FA8D8", "#F2A65A"][i]} />
          </div>
        ))}
      </Medallion>
      <Medallion x={1330} on={pop(c)} bg="linear-gradient(#FFE0A8, #F2CF92 70%)" title="Unta">
        <div style={{ position: "absolute", left: 30, top: 60 }}>
          <SheCamel w={350} headDown={0.12 + Math.sin(frame / 18) * 0.08} />
        </div>
      </Medallion>
    </AbsoluteFill>
  );
};

// ---------- Awan besar datang, lalu menutupi lembah ----------

export const CloudComingScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const over = scene.visual === "cloudOver";
  const slideIn = over ? 0 : interpolate(frame, [0, 150], [-760, 0], clamp);
  const q = usePhraseFrameOr("Benarkah itu", 0);
  const no = usePhraseFrameOr("Ternyata, bukan", 60);
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: over ? SKY.cloudy : SKY.day }} />
      {over ? null : (
        <>
          <Sun x={1660} y={200} r={80} />
          <AbsoluteFill style={{ background: SKY.cloudy, opacity: interpolate(frame, [30, 160], [0, 0.6], clamp) }} />
        </>
      )}
      <Dunes mood={over ? "cloudy" : "day"} layer="back" />
      <AdCity mood={over ? "cloudy" : "day"} />
      <BigCloud x={-60 + slideIn} y={60} w={1240} />
      {over ? <BigCloud x={830} y={30} w={1240} /> : null}
      <Dunes mood={over ? "cloudy" : "day"} layer="front" />
      <WindLines n={over ? 6 : 4} seed="cc" speed={6} top={560} height={240} />
      {over ? (
        <div style={{ position: "absolute", left: 760, top: 470, width: 560, textAlign: "center", scale: `${spring({ frame: frame - Math.max(q, 0) - 6, fps, config: { damping: 10 } })}` }}>
          <div style={{ display: "inline-block", background: "#FFFBF0", border: `10px solid ${frame >= no ? colors.maroon : "#3F7C9E"}`, borderRadius: 50, padding: "14px 54px", fontFamily: titleFont, fontWeight: 700, fontSize: 96, color: frame >= no ? colors.maroon : "#2F5F7A" }}>
            {frame >= no ? "Bukan hujan!" : "Hujan?"}
          </div>
        </div>
      ) : (
        <Birds n={2} top={300} />
      )}
    </AbsoluteFill>
  );
};

// ---------- Tanda angin: tak terlihat, tapi terasa (daun, kain, pasir) ----------

export const WindSignsScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = usePhraseFrameOr("Angin!", 110);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#8FA6BC, #E3DCCB 78%)" }} />
      <BigCloud x={240} y={-70} w={900} />
      <BigCloud x={1050} y={-90} w={940} />
      <Dunes mood="cloudy" layer="back" />
      <Palm x={330} y={390} s={1.05} seed="ws1" />
      <Palm x={1650} y={400} s={1} seed="ws2" />
      <Dunes mood="cloudy" layer="front" />
      {/* tali jemuran kain berkibar */}
      <svg width={860} height={380} viewBox="0 0 860 380" style={{ position: "absolute", left: 660, top: 470, overflow: "visible" }}>
        <rect x={20} y={0} width={18} height={360} rx={8} fill="#7A5232" />
        <rect x={822} y={0} width={18} height={360} rx={8} fill="#7A5232" />
        <path d="M30 20 Q430 60 830 20" stroke="#5B4030" strokeWidth={6} fill="none" />
        {[0, 1, 2, 3].map((i) => {
          const x = 90 + i * 180;
          const w1 = Math.sin(frame / 5 + i) * 26;
          return <path key={i} d={`M${x} 38 L${x + 130} 40 Q${x + 190 + w1} 110 ${x + 200 + w1} 190 Q${x + 130 + w1} ${170 + w1 / 2} ${x + 66 + w1} 196 Q${x + 34} 110 ${x} 38 Z`} fill={["#FF9FB8", "#FFC94A", "#7EC4CF", "#B9A7F5"][i]} />;
        })}
      </svg>
      {new Array(18).fill(0).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: ((frame * (8 + (i % 5)) + i * 170) % 2100) - 60, top: 260 + random(`wl${i}`) * 520 + Math.sin(frame / 8 + i) * 30, width: 36, height: 18, borderRadius: "100% 0", background: i % 2 ? colors.leaf : "#C99A4B", rotate: `${frame * 7 + i * 40}deg` }} />
      ))}
      <WindLines n={14} seed="ws" speed={13} />
      <div style={{ position: "absolute", left: 760, top: 200, width: 640, textAlign: "center", scale: `${spring({ frame: frame - at, fps, config: { damping: 9 } })}`, fontFamily: titleFont, fontWeight: 700, fontSize: 170, color: "#2F5F7A", textShadow: "7px 7px 0 #FFFFFF, -4px -4px 0 #FFFFFF" }}>
        Angin!
      </div>
    </AbsoluteFill>
  );
};

// ---------- Angin di lembah (dilunakkan: hanya pasir & garis angin) ----------

export const WindValleyScene: React.FC<SceneProps> = () => (
  <AbsoluteFill>
    <AbsoluteFill style={{ background: "linear-gradient(#7588A0, #D3CAB6 78%)" }} />
    <BigCloud x={-80} y={-110} w={1100} />
    <BigCloud x={860} y={-130} w={1180} />
    <Dunes mood="cloudy" layer="back" />
    <AdCity mood="cloudy" />
    <AbsoluteFill style={{ background: "linear-gradient(rgba(230,214,180,0) 40%, rgba(230,214,180,0.6))" }} />
    <Dunes mood="cloudy" layer="front" />
    <Sand seed="wv" n={46} />
    <WindLines n={18} seed="wv" speed={17} />
  </AbsoluteFill>
);

// ---------- Tujuh malam & delapan hari ----------

export const WindDaysScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const nights = usePhraseFrameOr("tujuh malam", 20);
  const days = usePhraseFrameOr("delapan hari", 50);
  const row = (count: number, start: number, night: boolean, top: number) => (
    <div style={{ position: "absolute", left: 380, top, width: 1420, display: "flex", justifyContent: "center", gap: 22 }}>
      {new Array(count).fill(0).map((_, i) => (
        <div key={i} style={{ position: "relative", width: 146, height: 146, borderRadius: 34, background: night ? "linear-gradient(#1A2358, #45508F)" : "linear-gradient(#9AD6F5, #FFF1CF)", border: "7px solid #FFFBF0", scale: `${spring({ frame: frame - start - i * 4, fps, config: { damping: 11 } })}`, boxShadow: "0 10px 20px rgba(0,0,0,0.2)" }}>
          {night ? (
            <svg width={132} height={132} viewBox="0 0 132 132">
              <path d="M84 26 A44 44 0 1 0 104 92 A36 36 0 0 1 84 26 Z" fill="#FFF3C4" />
            </svg>
          ) : (
            <svg width={132} height={132} viewBox="0 0 132 132">
              <circle cx={66} cy={66} r={28} fill={colors.gold} />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((d) => (
                <rect key={d} x={62} y={16} width={8} height={16} rx={4} fill={colors.gold} transform={`rotate(${d + frame} 66 66)`} />
              ))}
            </svg>
          )}
          <div style={{ position: "absolute", right: 8, bottom: 2, fontFamily: titleFont, fontWeight: 700, fontSize: 44, color: night ? "#FFFFFF" : colors.ink }}>{i + 1}</div>
        </div>
      ))}
    </div>
  );
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#7C90A8, #D9D0BC 80%)" }} />
      <Dunes mood="cloudy" layer="back" />
      <Dunes mood="cloudy" layer="front" />
      <WindLines n={12} seed="wd" speed={12} />
      {row(7, nights, true, 210)}
      <div style={{ position: "absolute", left: 380, top: 372, width: 1420, textAlign: "center", fontFamily: titleFont, fontWeight: 700, fontSize: 58, color: "#FFFFFF", textShadow: "0 4px 0 #3E4F66", opacity: interpolate(frame, [nights, nights + 12], [0, 1], clamp) }}>7 malam</div>
      {row(8, days, false, 500)}
      <div style={{ position: "absolute", left: 380, top: 662, width: 1420, textAlign: "center", fontFamily: titleFont, fontWeight: 700, fontSize: 58, color: "#FFFFFF", textShadow: "0 4px 0 #3E4F66", opacity: interpolate(frame, [days, days + 12], [0, 1], clamp) }}>8 hari</div>
    </AbsoluteFill>
  );
};

// ---------- Angin dabur: dari barat ----------

export const WestWindScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = usePhraseFrameOr("angin dabur", 60);
  const pop = spring({ frame: frame - at, fps, config: { damping: 11 } });
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#F4E3BC, #E3C48C)" }} />
      {/* garis peta pasir */}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M0 ${190 + i * 130} C480 ${110 + i * 130} 1000 ${270 + i * 130} 1920 ${170 + i * 130}`} stroke="#C79E5E" strokeWidth={5} strokeDasharray="4 26" strokeLinecap="round" fill="none" opacity={0.6} />
        ))}
      </svg>
      {/* mata angin */}
      <svg width={520} height={520} viewBox="-260 -260 520 520" style={{ position: "absolute", left: 830, top: 190 }}>
        <circle r={236} fill="#FFFBF0" stroke="#A8763E" strokeWidth={14} />
        <circle r={184} fill="none" stroke="#D9B27A" strokeWidth={5} strokeDasharray="6 16" />
        {[0, 90, 180, 270].map((d) => (
          <path key={d} d="M0 -150 L26 -26 L0 0 L-26 -26 Z" fill={d === 270 ? "#3F7C9E" : "#D9B27A"} transform={`rotate(${d})`} />
        ))}
        <circle r={20} fill={colors.maroon} />
        {(
          [
            ["Utara", 0, -188],
            ["Selatan", 0, 214],
          ] as const
        ).map(([t, x, y]) => (
          <text key={t} x={x} y={y} textAnchor="middle" fontFamily={bodyFont} fontWeight={800} fontSize={36} fill={colors.ink}>
            {t}
          </text>
        ))}
      </svg>
      <div style={{ position: "absolute", left: 590, top: 400, fontFamily: titleFont, fontWeight: 700, fontSize: 84, color: "#2F5F7A", scale: `${pop}` }}>Barat</div>
      <div style={{ position: "absolute", left: 1400, top: 400, fontFamily: titleFont, fontWeight: 700, fontSize: 84, color: "#A8763E" }}>Timur</div>
      <WindLines n={12} seed="ww" speed={11} top={230} height={520} color="#5FA3C7" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 736, textAlign: "center", scale: `${pop}` }}>
        <span style={{ display: "inline-block", marginLeft: 260, background: "#3F7C9E", color: "#FFFFFF", borderRadius: 999, padding: "8px 48px", fontFamily: titleFont, fontWeight: 700, fontSize: 60 }}>Angin dabur</span>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Selamat: lembah hijau, pelangi pagi, jejak menuju cahaya (tanpa sosok) ----------

export const AdSafeScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky mood="dawn" seed="sf" />
      <LightRays color="rgba(255,245,200,0.55)" />
      <Dunes mood="dawn" layer="back" />
      <div style={{ position: "absolute", left: -160, top: 690, width: 2240, height: 560, borderRadius: "46% 46% 0 0", background: "#A6D987" }} />
      <Palm x={400} y={360} s={1} seed="sf1" />
      <Palm x={1560} y={350} s={1.05} seed="sf2" />
      <Grass y={780} n={64} seed="sfg" />
      {[520, 700, 900, 1120, 1340, 1500].map((x, i) => (
        <svg key={x} width={90} height={120} viewBox="0 0 90 120" style={{ position: "absolute", left: x, top: 720 + (i % 2) * 40, transformOrigin: "50% 100%", rotate: `${Math.sin(frame / 16 + i) * 5}deg` }}>
          <path d="M45 120 L45 50" stroke={colors.leafDark} strokeWidth={7} />
          {[0, 72, 144, 216, 288].map((d) => (
            <ellipse key={d} cx={45} cy={24} rx={12} ry={18} fill={["#FF8FB1", "#FFC94A", "#B9A7F5"][i % 3]} transform={`rotate(${d} 45 42)`} />
          ))}
          <circle cx={45} cy={42} r={11} fill="#FFF6D5" />
        </svg>
      ))}
      <Birds n={4} top={150} />
      <Twinkle seed="sf" n={16} left={380} top={170} width={1400} height={480} color="#FFFFFF" />
    </AbsoluteFill>
  );
};

// ---------- Jendela: langit mendung, lalu hujan turun ----------

export const WindowScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const rain = scene.visual === "windowRain";
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#EBD3AC, #D9B583)" }} />
      {[0, 1, 2, 3, 4, 5].map((r) =>
        [0, 1, 2, 3, 4, 5, 6].map((c) => (
          <div key={`${r}${c}`} style={{ position: "absolute", left: c * 300 - (r % 2) * 150, top: r * 150, width: 292, height: 142, borderRadius: 14, border: "4px solid rgba(150,104,58,0.16)" }} />
        )),
      )}
      {/* jendela lengkung */}
      <div style={{ position: "absolute", left: 660, top: 110, width: 820, height: 680, borderRadius: "410px 410px 20px 20px", border: "30px solid #9A6233", background: rain ? "linear-gradient(#A9CBE0, #E6F3EA)" : SKY.cloudy, overflow: "hidden", boxShadow: "0 18px 40px rgba(80,40,10,0.35)" }}>
        <BigCloud x={-140 + Math.sin(frame / 40) * 30} y={30} w={680} tone={rain ? "soft" : "grey"} />
        <BigCloud x={330 + Math.sin(frame / 34 + 2) * 30} y={90} w={640} tone={rain ? "soft" : "grey"} />
        {rain
          ? new Array(34).fill(0).map((_, i) => {
              const t = ((frame * 2.6 + i * 31) % 110) / 110;
              return <div key={i} style={{ position: "absolute", left: random(`rw${i}`) * 760, top: 260 + t * 420, width: 7, height: 30, borderRadius: 6, background: "#5FB1DB", opacity: 0.8 }} />;
            })
          : null}
        <div style={{ position: "absolute", left: -60, top: 500, width: 900, height: 260, borderRadius: "50% 50% 0 0", background: rain ? "#8CCB74" : "#B7A07A" }} />
        <div style={{ position: "absolute", left: 60, top: 250 }}>
          <Palm x={0} y={0} s={0.75} seed="wn1" />
        </div>
        <div style={{ position: "absolute", left: 450, top: 270 }}>
          <Palm x={0} y={0} s={0.7} seed="wn2" />
        </div>
      </div>
      <div style={{ position: "absolute", left: 610, top: 780, width: 920, height: 36, borderRadius: 14, background: "#7F4E27" }} />
      {/* lentera & tanaman di dalam rumah */}
      <div style={{ position: "absolute", left: 480, top: 0, width: 6, height: 200, background: "#7A5232" }} />
      <svg width={130} height={190} viewBox="0 0 130 190" style={{ position: "absolute", left: 418, top: 190, rotate: `${Math.sin(frame / 22) * 4}deg`, transformOrigin: "50% 0" }}>
        <path d="M65 0 L105 40 L25 40 Z" fill="#A8763E" />
        <rect x={30} y={40} width={70} height={104} rx={16} fill="#FFE3A0" stroke="#A8763E" strokeWidth={9} />
        <ellipse cx={65} cy={100} rx={13} ry={24 + Math.sin(frame / 4) * 3} fill="#FF9F45" />
        <rect x={22} y={144} width={86} height={16} rx={8} fill="#A8763E" />
      </svg>
      <Jar x={1580} y={630} s={1.1} />
      {rain ? <Twinkle seed="wr" n={12} left={680} top={180} width={760} height={420} color="#FFFFFF" /> : null}
    </AbsoluteFill>
  );
};

// ---------- Rumah saat angin kencang ----------

export const WindHomeScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const lean = 9 + Math.sin(frame / 7) * 5;
  const tree = (x: number, s: number) => (
    <svg key={x} width={260} height={400} viewBox="0 0 260 400" style={{ position: "absolute", left: x, top: 420, scale: `${s}`, transformOrigin: "50% 100%", rotate: `${lean}deg`, overflow: "visible" }}>
      <rect x={116} y={200} width={28} height={200} rx={12} fill="#8A5E36" />
      <circle cx={130} cy={130} r={100} fill={colors.leaf} />
      <circle cx={70} cy={180} r={66} fill={colors.leafDark} />
      <circle cx={190} cy={180} r={66} fill="#58B65C" />
    </svg>
  );
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#8FB0CC, #E8EBDD 78%)" }} />
      <Clouds count={7} speed={3} seed="wh" maxY={220} color="#DCE4EC" />
      <div style={{ position: "absolute", left: -120, top: 740, width: 2160, height: 500, borderRadius: "40% 40% 0 0", background: "#97CC7B" }} />
      {tree(430, 0.95)}
      {tree(1530, 1.05)}
      {/* rumah hangat, jendela menyala */}
      <svg width={620} height={520} viewBox="0 0 620 520" style={{ position: "absolute", left: 800, top: 300 }}>
        <rect x={70} y={210} width={480} height={300} rx={12} fill="#FFF1D6" />
        <path d="M20 226 L310 30 L600 226 Z" fill="#C2544A" />
        <path d="M20 226 L310 30 L600 226" stroke="#8E3A36" strokeWidth={14} fill="none" strokeLinejoin="round" />
        <rect x={256} y={330} width={108} height={180} rx={54} fill="#8A5E36" />
        <circle cx={340} cy={430} r={8} fill={colors.gold} />
        {[120, 410].map((x) => (
          <g key={x}>
            <rect x={x} y={280} width={90} height={100} rx={14} fill="#FFD98A" stroke="#8A5E36" strokeWidth={9} />
            <path d={`M${x + 45} 280 V380 M${x} 330 H${x + 90}`} stroke="#8A5E36" strokeWidth={6} />
          </g>
        ))}
      </svg>
      <Grass y={850} n={60} seed="whg" />
      {new Array(16).fill(0).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: ((frame * (9 + (i % 4)) + i * 190) % 2100) - 60, top: 260 + random(`hl${i}`) * 540 + Math.sin(frame / 8 + i) * 26, width: 34, height: 17, borderRadius: "100% 0", background: i % 2 ? colors.leafDark : "#E0A04B", rotate: `${frame * 7 + i * 40}deg` }} />
      ))}
      <WindLines n={12} seed="wh" speed={12} />
    </AbsoluteFill>
  );
};

// Ilustrasi kecil untuk intro & judul Shorts (art "cloud"), kanvas 1000 x 470
export const CloudArt: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 1000, height: 470 }}>
      <div style={{ position: "absolute", left: 60, top: 370, width: 880, height: 100, borderRadius: "50%", background: "#F2CF92" }} />
      <Pillar x={250} base={420} h={150} w={44} mood="day" />
      <Pillar x={700} base={420} h={150} w={44} mood="day" />
      <Tower x={420} base={426} w={150} h={110} mood="day" />
      <div style={{ translate: `${Math.sin(frame / 26) * 26}px 0px` }}>
        <BigCloud x={140} y={10} w={720} />
      </div>
      <div style={{ position: "absolute", left: 450, top: 60, width: 100, textAlign: "center", fontFamily: titleFont, fontWeight: 700, fontSize: 170, lineHeight: 1, color: "#FFFFFF", textShadow: "5px 5px 0 #4C5B73", scale: `${1 + Math.sin(frame / 9) * 0.08}` }}>?</div>
    </div>
  );
};
