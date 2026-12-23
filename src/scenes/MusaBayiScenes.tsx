import React from "react";
import { AbsoluteFill, interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Clouds, LightRays, Moon, Stars, Sun } from "../components/nature";
import { Bird, Footprint } from "../components/objects";
import { colors } from "../theme";
import { clamp, type SceneProps } from "./common";

// Kisah Nabi Musa saat bayi (QS. Al-Qashash: 4, 7–13; Thaha: 37–40).
// Adab (CLAUDE.md): Nabi Musa TIDAK digambar, juga saat bayi. PETI SELALU TERTUTUP. Ibu & saudari beliau,
// Fir'aun, istrinya, dan manusia lain juga tidak digambar (tanpa wajah, tubuh, siluet, bayangan, tangan).
// Yang digambar: sungai, alang-alang, teratai, bebek, peti tertutup, rumah kecil, istana, sarang burung,
// jejak kaki, cahaya. Tanpa zoom/geser kamera: yang bergerak hanya benda dan ornamen.

type Tone = "day" | "night" | "dawn";

const SKY: Record<Tone, string> = {
  day: "linear-gradient(#7EC8F0, #EAF7E4 70%)",
  night: "linear-gradient(#141A4A, #3A4488 70%)",
  dawn: "linear-gradient(#8FA6E0, #FFC79A 45%, #FFE9B8 70%)",
};
const WATER: Record<Tone, [string, string, string]> = {
  day: ["#7FD3EA", "#3FAFD0", "#2A8FB8"],
  night: ["#3C5AA6", "#2C4488", "#1F3270"],
  dawn: ["#A8CFE8", "#6FB0D0", "#4A8FB8"],
};
const BANK: Record<Tone, string> = { day: "#8CCB6A", night: "#2F5A56", dawn: "#A9C46C" };

// ---------- Ornamen ----------

const Twinkle: React.FC<{ n?: number; seed: string; color?: string; left?: number; top?: number; width?: number; height?: number }> = ({
  n = 10,
  seed,
  color = colors.gold,
  left = 200,
  top = 100,
  width = 1500,
  height = 450,
}) => {
  const frame = useCurrentFrame();
  return (
    <>
      {new Array(n).fill(0).map((_, i) => {
        const tw = 0.5 + 0.5 * Math.sin(frame / 9 + i * 1.7);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: left + random(`${seed}x${i}`) * width,
              top: top + random(`${seed}y${i}`) * height,
              fontSize: 34,
              color,
              opacity: tw,
              scale: `${0.6 + tw * 0.6}`,
            }}
          >
            ✦
          </div>
        );
      })}
    </>
  );
};

const SkyBack: React.FC<{ tone: Tone; seed: string }> = ({ tone, seed }) => (
  <>
    <AbsoluteFill style={{ background: SKY[tone] }} />
    {tone === "night" ? (
      <>
        <Stars count={80} seed={seed} />
        <Moon x={1560} y={190} r={80} />
      </>
    ) : (
      <>
        <Sun x={1600} y={tone === "dawn" ? 330 : 180} r={90} color={tone === "dawn" ? "#FFD27A" : undefined} />
        <Clouds count={3} speed={0.35} seed={seed} maxY={210} />
      </>
    )}
  </>
);

// Sungai yang mengalir ke kanan: garis kilau bergerak
const River: React.FC<{ tone: Tone; top: number; height: number }> = ({ tone, top, height }) => {
  const frame = useCurrentFrame();
  const [a, b, c] = WATER[tone];
  const w = (k: number, y: number, amp: number) => {
    const pts: string[] = [];
    for (let x = 0; x <= 1920; x += 40) pts.push(`${x},${y + Math.sin(x / 90 - frame / 14 + k) * amp}`);
    return `0,${height} ${pts.join(" ")} 1920,${height}`;
  };
  return (
    <svg width={1920} height={height} style={{ position: "absolute", left: 0, top }}>
      <polygon points={w(0, 14, 7)} fill={a} />
      <polygon points={w(2, height * 0.3, 8)} fill={b} />
      <polygon points={w(4, height * 0.65, 9)} fill={c} />
      {new Array(16).fill(0).map((_, i) => (
        <rect
          key={i}
          x={((frame * (1.6 + (i % 3) * 0.5) + i * 190) % 2150) - 120}
          y={36 + random(`rv${i}`) * (height - 60)}
          width={50 + (i % 4) * 22}
          height={6}
          rx={3}
          fill="#FFFFFF"
          opacity={tone === "night" ? 0.3 : 0.55}
        />
      ))}
    </svg>
  );
};

const Reeds: React.FC<{ x: number; y: number; n?: number; seed: string; tone: Tone; h?: number }> = ({ x, y, n = 9, seed, tone, h = 240 }) => {
  const frame = useCurrentFrame();
  const stem = tone === "night" ? "#2E6B5A" : "#4FA05A";
  return (
    <div style={{ position: "absolute", left: x, top: y }}>
      {new Array(n).fill(0).map((_, i) => {
        const hh = h * (0.65 + random(`${seed}h${i}`) * 0.5);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: i * 24 + random(`${seed}x${i}`) * 14,
              top: -hh,
              width: 10,
              height: hh,
              borderRadius: "10px 10px 0 0",
              background: stem,
              transformOrigin: "50% 100%",
              rotate: `${(random(`${seed}r${i}`) - 0.5) * 16 + Math.sin(frame / 22 + i * 0.6) * 4}deg`,
            }}
          >
            {i % 2 === 0 && (
              <div style={{ position: "absolute", left: -7, top: -10, width: 24, height: 66, borderRadius: 14, background: tone === "night" ? "#5B4636" : "#9A6B3F" }} />
            )}
          </div>
        );
      })}
    </div>
  );
};

const Lotus: React.FC<{ x: number; y: number; size?: number; phase?: number }> = ({ x, y, size = 1, phase = 0 }) => {
  const frame = useCurrentFrame();
  return (
    <svg
      width={150}
      height={90}
      viewBox="0 0 150 90"
      style={{ position: "absolute", left: x, top: y + Math.sin(frame / 18 + phase) * 5, scale: `${size}`, overflow: "visible" }}
    >
      <ellipse cx={75} cy={70} rx={70} ry={16} fill="#4FA05A" />
      {[-46, -24, 0, 24, 46].map((r) => (
        <ellipse key={r} cx={75} cy={42} rx={13} ry={30} fill={Math.abs(r) > 30 ? "#F7A1C4" : "#FFD3E1"} transform={`rotate(${r} 75 68)`} />
      ))}
      <circle cx={75} cy={58} r={9} fill={colors.gold} />
    </svg>
  );
};

const Duck: React.FC<{ size?: number; small?: boolean }> = ({ size = 130, small }) => (
  <svg width={size} height={size * 0.75} viewBox="0 0 120 90" style={{ overflow: "visible" }}>
    <path d="M8 50 Q18 80 58 80 Q98 80 98 52 Q70 60 50 46 Q28 38 8 50 Z" fill={small ? "#FFE07A" : "#FFFFFF"} />
    <ellipse cx={48} cy={58} rx={22} ry={12} fill={small ? "#F5C842" : "#DDE6EE"} />
    <circle cx={88} cy={36} r={19} fill={small ? "#FFE07A" : "#3E9E72"} />
    <circle cx={94} cy={32} r={4} fill={colors.ink} />
    <path d="M104 36 L122 41 L104 47 Z" fill="#FF9A1F" />
  </svg>
);

// Induk bebek dan anak-anaknya (gambaran kasih sayang, bukan tokoh kisah)
const DuckFamily: React.FC<{ y: number; from: number; speed?: number }> = ({ y, from, speed = 0.7 }) => {
  const frame = useCurrentFrame();
  const x = from + frame * speed;
  return (
    <>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} style={{ position: "absolute", left: x - (i ? 60 + i * 72 : 0), top: y + (i ? 42 : 0) + Math.sin(frame / 10 + i) * 5 }}>
          <Duck size={i ? 62 : 130} small={i > 0} />
        </div>
      ))}
    </>
  );
};

const Palm: React.FC<{ x: number; y: number; h?: number; tone: Tone }> = ({ x, y, h = 300, tone }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: x, top: y - h }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 26, height: h, background: tone === "night" ? "#4A3A40" : "#8B5A2B", borderRadius: 12 }} />
      {[-165, -135, -95, -50, -15, 15].map((a, i) => (
        <div
          key={a}
          style={{
            position: "absolute",
            left: 13,
            top: -8,
            width: 150,
            height: 32,
            borderRadius: "0 60px 0 60px",
            background: tone === "night" ? "#2E6B5A" : i % 2 ? "#4FA05A" : "#5BAE5F",
            rotate: `${a + Math.sin(frame / 25 + i) * 4}deg`,
            transformOrigin: "0 50%",
          }}
        />
      ))}
    </div>
  );
};

// Peti kayu yang SELALU TERTUTUP. glow = cahaya lembut di sekelilingnya (tanda penjagaan Allah, bukan sosok)
export const Chest: React.FC<{ width?: number; glow?: number }> = ({ width = 420, glow = 0 }) => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame / 16) * 0.04;
  return (
    <div style={{ position: "relative", width, height: width * 0.6 }}>
      {glow > 0 && (
        <div
          style={{
            position: "absolute",
            left: -width * 0.45,
            top: -width * 0.55,
            width: width * 1.9,
            height: width * 1.6,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(255,240,180,0.85), rgba(255,225,130,0.35) 45%, transparent 68%)",
            opacity: glow,
            scale: `${pulse}`,
          }}
        />
      )}
      <svg width={width} height={width * 0.6} viewBox="0 0 420 252" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {/* badan */}
        <path d="M22 112 L398 112 L380 236 Q378 248 364 248 L56 248 Q42 248 40 236 Z" fill="#B5763E" stroke="#6E4323" strokeWidth={7} />
        {[150, 190].map((y) => (
          <line key={y} x1={34} y1={y} x2={386} y2={y} stroke="#6E4323" strokeWidth={4} opacity={0.5} />
        ))}
        {/* tutup melengkung, rapat */}
        <path d="M14 114 Q18 22 110 18 L310 18 Q402 22 406 114 Z" fill="#CB8B4E" stroke="#6E4323" strokeWidth={7} />
        <path d="M50 74 Q62 40 118 38 L302 38" stroke="#E8B47C" strokeWidth={8} fill="none" strokeLinecap="round" />
        <rect x={6} y={102} width={408} height={24} rx={10} fill="#8A5630" />
        {/* pita & kancing */}
        {[92, 296].map((x) => (
          <rect key={x} x={x} y={20} width={32} height={226} rx={6} fill="#E0A94A" opacity={0.95} />
        ))}
        <rect x={184} y={94} width={52} height={56} rx={12} fill="#E0A94A" stroke="#8A5E1E" strokeWidth={5} />
        <circle cx={210} cy={120} r={9} fill="#8A5E1E" />
      </svg>
    </div>
  );
};

// Peti terapung: mengapung naik-turun, bagian bawah terendam air
const FloatingChest: React.FC<{ x: number; y: number; width?: number; tone: Tone; glow?: number }> = ({ x, y, width = 420, tone, glow = 0 }) => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame / 20) * 9;
  return (
    <div style={{ position: "absolute", left: x, top: y + bob, rotate: `${Math.sin(frame / 28) * 2.2}deg` }}>
      <Chest width={width} glow={glow} />
      <svg width={width * 1.3} height={90} viewBox="0 0 546 90" style={{ position: "absolute", left: -width * 0.15, top: width * 0.47, overflow: "visible" }}>
        <path
          d={`M0 40 Q68 ${18 + Math.sin(frame / 9) * 8} 136 36 T273 36 T410 36 T546 40 L520 90 L26 90 Z`}
          fill={WATER[tone][1]}
        />
        <path d={`M20 40 Q90 ${22 + Math.sin(frame / 9) * 8} 150 38 T273 38 T400 38 T526 42`} stroke="#FFFFFF" strokeWidth={7} opacity={0.75} fill="none" strokeLinecap="round" />
      </svg>
    </div>
  );
};

// Rumah kecil di tepi sungai (bangunan saja). light = cahaya dari jendela & pintu
const SmallHouse: React.FC<{ x: number; y: number; tone: Tone; light: number }> = ({ x, y, tone, light }) => {
  const wall = tone === "night" ? "#9A7F78" : "#E9C893";
  const lamp = `rgba(255,214,120,${light})`;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 520, height: 340 }}>
      {light > 0 && (
        <div style={{ position: "absolute", left: -160, top: -140, width: 840, height: 640, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,226,150,0.6), transparent 65%)", opacity: light }} />
      )}
      <div style={{ position: "absolute", left: 0, top: 50, width: 520, height: 290, borderRadius: "18px 18px 0 0", background: wall }} />
      <div style={{ position: "absolute", left: -24, top: 26, width: 568, height: 40, borderRadius: 14, background: tone === "night" ? "#6E5450" : "#C99A5E" }} />
      {[30, 130, 230, 330, 430].map((k) => (
        <div key={k} style={{ position: "absolute", left: k + 10, top: 66, width: 22, height: 16, borderRadius: "0 0 10px 10px", background: "#8B5A2B" }} />
      ))}
      <div style={{ position: "absolute", left: 200, top: 150, width: 120, height: 190, borderRadius: "60px 60px 0 0", background: "#7A4A2A" }}>
        <div style={{ position: "absolute", inset: 10, borderRadius: "50px 50px 0 0", background: lamp }} />
      </div>
      {[60, 390].map((k) => (
        <div key={k} style={{ position: "absolute", left: k, top: 140, width: 74, height: 74, borderRadius: 14, background: "#5E4030" }}>
          <div style={{ position: "absolute", inset: 8, borderRadius: 8, background: lamp }} />
        </div>
      ))}
    </div>
  );
};

// Istana di tepi sungai: tiang, tangga, taman (tanpa orang)
const RiverPalace: React.FC<{ x: number; y: number; tone: Tone }> = ({ x, y, tone }) => {
  const frame = useCurrentFrame();
  const night = tone === "night";
  const wall = night ? "#6E6494" : "#FBE8BE";
  const trim = night ? "#54497A" : "#E0B566";
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 900, height: 470 }}>
      <div style={{ position: "absolute", left: 50, top: 0, width: 800, height: 60, borderRadius: 10, background: trim }} />
      <div style={{ position: "absolute", left: 80, top: 60, width: 740, height: 340, background: wall }} />
      {new Array(6).fill(0).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: 90 + i * 136, top: 60, width: 50, height: 340, borderRadius: 8, background: night ? "#8A80B4" : "#FFF7DF", boxShadow: "inset -12px 0 0 rgba(0,0,0,0.08)" }}>
          <div style={{ position: "absolute", left: -12, top: -4, width: 74, height: 30, borderRadius: 10, background: i % 2 ? "#3FA39A" : "#D9774A" }} />
        </div>
      ))}
      {new Array(5).fill(0).map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: 153 + i * 136,
            top: 150,
            width: 60,
            height: 120,
            borderRadius: "30px 30px 6px 6px",
            background: night ? `rgba(255,214,120,${0.75 + Math.sin(frame / 14 + i) * 0.15})` : "#8FB8C8",
          }}
        />
      ))}
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ position: "absolute", left: 40 - i * 30, top: 400 + i * 24, width: 820 + i * 60, height: 26, borderRadius: 6, background: i % 2 ? wall : trim }} />
      ))}
    </div>
  );
};

const Flowers: React.FC<{ y: number; n: number; seed: string; from?: number; to?: number }> = ({ y, n, seed, from = 420, to = 1860 }) => {
  const frame = useCurrentFrame();
  const palette = ["#FF8FB1", "#FFC94A", "#FFFFFF", "#B9A7F5"];
  return (
    <>
      {new Array(n).fill(0).map((_, i) => (
        <svg
          key={i}
          width={56}
          height={80}
          viewBox="0 0 56 80"
          style={{
            position: "absolute",
            left: from + (i / n) * (to - from) + random(`${seed}${i}`) * 40,
            top: y + random(`${seed}y${i}`) * 40,
            transformOrigin: "50% 100%",
            rotate: `${Math.sin(frame / 20 + i) * 6}deg`,
          }}
        >
          <rect x={25} y={34} width={6} height={46} rx={3} fill="#4FA05A" />
          {[0, 72, 144, 216, 288].map((r) => (
            <circle key={r} cx={28 + Math.cos((r * Math.PI) / 180) * 14} cy={26 + Math.sin((r * Math.PI) / 180) * 14} r={10} fill={palette[i % 4]} />
          ))}
          <circle cx={28} cy={26} r={8} fill="#F2A93B" />
        </svg>
      ))}
    </>
  );
};

const FlyingBirds: React.FC<{ n?: number; y?: number; seed: string }> = ({ n = 3, y = 230, seed }) => {
  const frame = useCurrentFrame();
  return (
    <>
      {new Array(n).fill(0).map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: ((frame * (1.8 + i * 0.3) + random(`${seed}${i}`) * 1900) % 2150) - 130,
            top: y + i * 70 + Math.sin(frame / 16 + i) * 18,
          }}
        >
          <Bird size={84} flap={frame / 3 + i} color={["#7CC6F2", "#FFB08A", "#A7D98B"][i % 3]} />
        </div>
      ))}
    </>
  );
};

// ---------- Adegan ----------

// Rumah kecil di tepi sungai: siang (riverHome), malam (riverHomeNight), bahagia & terang (homeReturn)
export const RiverHomeScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const tone: Tone = scene.visual === "riverHomeNight" ? "night" : "day";
  const happy = scene.visual === "homeReturn";
  const light = tone === "night" ? 0.85 + Math.sin(frame / 12) * 0.1 : happy ? interpolate(frame, [10, 60], [0, 1], clamp) : 0.35;
  return (
    <AbsoluteFill>
      <SkyBack tone={tone} seed={`rh${scene.visual}`} />
      {happy && <LightRays color="rgba(255,240,190,0.28)" />}
      <div style={{ position: "absolute", left: -200, top: 560, width: 2400, height: 420, borderRadius: "50% 50% 0 0", background: BANK[tone] }} />
      <Palm x={1360} y={640} h={330} tone={tone} />
      <Palm x={420} y={650} h={260} tone={tone} />
      <SmallHouse x={680} y={310} tone={tone} light={light} />
      {tone === "day" && <Flowers y={640} n={happy ? 16 : 9} seed={happy ? "hr" : "rh"} />}
      <River tone={tone} top={750} height={330} />
      <Reeds x={120} y={790} seed="rhA" tone={tone} />
      <Reeds x={1560} y={800} n={11} seed="rhB" tone={tone} />
      {tone === "day" && <DuckFamily y={800} from={happy ? 760 : 620} />}
      {tone === "day" && <FlyingBirds seed="rhb" n={happy ? 4 : 2} />}
      <Twinkle n={happy ? 16 : 8} seed="rht" color={tone === "night" ? "#FFF4C2" : colors.gold} />
      {happy &&
        [0, 1, 2, 3, 4].map((i) => {
          // hati kecil naik dari atap rumah
          const p = ((frame + i * 34) % 170) / 170;
          return (
            <svg key={i} width={60} height={54} viewBox="0 0 60 54" style={{ position: "absolute", left: 760 + i * 90 + Math.sin(frame / 14 + i) * 14, top: 330 - p * 240, opacity: Math.sin(p * Math.PI) }}>
              <path d="M30 52 C4 32 2 12 16 6 C24 3 29 9 30 14 C31 9 36 3 44 6 C58 12 56 32 30 52 Z" fill="#FF7FA5" />
            </svg>
          );
        })}
    </AbsoluteFill>
  );
};

// Induk burung menjaga sarang: gambaran kasih sayang (bukan tokoh kisah)
export const NestCareScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const hop = Math.abs(Math.sin(frame / 14)) * 10;
  return (
    <AbsoluteFill>
      <SkyBack tone="day" seed="nest" />
      <LightRays color="rgba(255,240,190,0.25)" />
      <div style={{ position: "absolute", left: -200, top: 780, width: 2400, height: 500, borderRadius: "50% 50% 0 0", background: BANK.day }} />
      {/* dahan */}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <path d="M1920 760 Q1500 640 1100 640 Q800 640 520 580" stroke="#8B5A2B" strokeWidth={46} fill="none" strokeLinecap="round" />
        <path d="M1500 660 Q1420 520 1330 430" stroke="#8B5A2B" strokeWidth={24} fill="none" strokeLinecap="round" />
      </svg>
      {new Array(22).fill(0).map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: i < 15 ? 520 + i * 92 : 1280 + (i - 15) * 46,
            top: i < 15 ? 540 + Math.sin(i * 2.2) * 26 + (i > 9 ? (i - 9) * 14 : 0) : 400 + (i - 15) * 28,
            width: 88,
            height: 44,
            borderRadius: "0 60px 0 60px",
            background: i % 2 ? "#5BAE5F" : "#7CCB6F",
            rotate: `${(i * 47) % 120 - 60 + Math.sin(frame / 20 + i) * 6}deg`,
          }}
        />
      ))}
      {/* sarang dengan telur */}
      <div style={{ position: "absolute", left: 800, top: 440 }}>
        <svg width={360} height={220} viewBox="0 0 360 220" style={{ overflow: "visible" }}>
          {[110, 180, 250].map((x, i) => (
            <ellipse key={x} cx={x} cy={88} rx={36} ry={46} fill={["#CFE9F5", "#FFE9C9", "#E3DAF9"][i]} />
          ))}
          <path d="M20 90 Q180 130 340 90 Q330 210 180 214 Q30 210 20 90 Z" fill="#A87242" />
          {new Array(16).fill(0).map((_, i) => (
            <path key={i} d={`M${34 + i * 19} ${112 + (i % 3) * 12} q30 ${i % 2 ? 26 : -8} 62 ${8 + (i % 4) * 9}`} stroke={i % 2 ? "#7A4E28" : "#D3A067"} strokeWidth={6} fill="none" strokeLinecap="round" />
          ))}
        </svg>
      </div>
      <div style={{ position: "absolute", left: 1090, top: 330 - hop, scale: "-1 1" }}>
        <Bird size={230} flap={Math.sin(frame / 18) * 0.8} color="#FFB08A" />
      </div>
      <FlyingBirds seed="nst" n={2} y={170} />
      <Twinkle n={12} seed="nst" left={620} width={800} top={220} height={360} />
    </AbsoluteFill>
  );
};

// Peti tertutup di tepi sungai, di antara alang-alang; perlahan mulai terapung
export const ChestReedsScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const drift = interpolate(frame, [40, 320], [0, 170], clamp);
  return (
    <AbsoluteFill>
      <SkyBack tone="dawn" seed="cr" />
      <div style={{ position: "absolute", left: -300, top: 520, width: 1500, height: 420, borderRadius: "50%", background: BANK.dawn }} />
      <div style={{ position: "absolute", left: 1100, top: 560, width: 1200, height: 320, borderRadius: "50%", background: "#93B25C" }} />
      <Palm x={330} y={600} h={300} tone="dawn" />
      <River tone="dawn" top={650} height={430} />
      <Reeds x={420} y={730} n={12} seed="crA" tone="dawn" h={300} />
      <FloatingChest x={760 + drift} y={520} tone="dawn" glow={0.75} />
      <Reeds x={200} y={880} n={10} seed="crB" tone="dawn" h={260} />
      <Reeds x={1480} y={840} n={13} seed="crC" tone="dawn" h={290} />
      <Lotus x={1240} y={800} phase={1} />
      <Lotus x={620} y={840} size={0.8} phase={2} />
      <Twinkle n={12} seed="crt" color="#FFF8D8" top={200} height={380} />
    </AbsoluteFill>
  );
};

// Peti tertutup terapung mengikuti arus (siang / malam)
export const ChestRiverScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const tone: Tone = scene.visual === "chestRiverNight" ? "night" : "day";
  const x = 560 + frame * 0.75;
  return (
    <AbsoluteFill>
      <SkyBack tone={tone} seed={`cv${tone}`} />
      <LightRays color={tone === "night" ? "rgba(200,215,255,0.12)" : "rgba(255,240,190,0.25)"} />
      <div style={{ position: "absolute", left: -250, top: 440, width: 1300, height: 360, borderRadius: "50%", background: BANK[tone] }} />
      <div style={{ position: "absolute", left: 800, top: 460, width: 1500, height: 340, borderRadius: "50%", background: tone === "night" ? "#28504E" : "#7ABF62" }} />
      <Palm x={260} y={520} h={240} tone={tone} />
      <Palm x={1480} y={530} h={270} tone={tone} />
      <Reeds x={760} y={590} n={8} seed="cvA" tone={tone} h={150} />
      <Reeds x={1150} y={590} n={8} seed="cvB" tone={tone} h={160} />
      <River tone={tone} top={570} height={510} />
      <FloatingChest x={x} y={510} tone={tone} glow={tone === "night" ? 1 : 0.7} />
      <Lotus x={420} y={760} phase={1} size={0.9} />
      <Lotus x={1500} y={740} phase={3} />
      {tone === "day" ? <DuckFamily y={800} from={1040} speed={0.9} /> : null}
      {tone === "day" && <FlyingBirds seed="cvb" n={3} y={180} />}
      <Twinkle n={14} seed={`cvt${tone}`} color="#FFF4C2" top={130} height={360} />
    </AbsoluteFill>
  );
};

// Peti hanyut sampai ke tepi istana
export const ChestPalaceScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [0, 170], [-80, 560], { ...clamp, easing: (t) => 1 - (1 - t) * (1 - t) });
  return (
    <AbsoluteFill>
      <SkyBack tone="day" seed="cp" />
      <div style={{ position: "absolute", left: 500, top: 560, width: 1800, height: 360, borderRadius: "50% 0 0 0", background: BANK.day }} />
      <Palm x={860} y={640} h={280} tone="day" />
      <RiverPalace x={960} y={200} tone="day" />
      <River tone="day" top={690} height={390} />
      <Flowers y={640} n={10} seed="cpf" from={1000} to={1880} />
      <FloatingChest x={x} y={560} tone="day" glow={0.7} />
      <Reeds x={150} y={900} n={9} seed="cpA" tone="day" h={220} />
      <Lotus x={1200} y={800} phase={1} />
      <Lotus x={1480} y={840} phase={2} size={0.85} />
      <FlyingBirds seed="cpb" n={3} y={120} />
      <Twinkle n={10} seed="cpt" left={300} width={800} top={250} height={330} />
    </AbsoluteFill>
  );
};

// Taman istana siang (palaceGarden) / istana malam dengan jendela menyala (palaceNight). Tanpa orang.
export const PalaceGardenScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tone: Tone = scene.visual === "palaceNight" ? "night" : "day";
  const pop = spring({ frame: frame - 12, fps, config: { damping: 14 } });
  return (
    <AbsoluteFill>
      <SkyBack tone={tone} seed={`pg${tone}`} />
      <div style={{ position: "absolute", left: -200, top: 640, width: 2400, height: 500, background: BANK[tone] }} />
      <RiverPalace x={510} y={210} tone={tone} />
      <Palm x={350} y={700} h={330} tone={tone} />
      <Palm x={1540} y={700} h={350} tone={tone} />
      {/* kolam teratai */}
      <div style={{ position: "absolute", left: 560, top: 720, width: 800, height: 150, borderRadius: "50%", background: WATER[tone][1], border: `12px solid ${tone === "night" ? "#54497A" : "#E0B566"}` }} />
      {[0, 1, 2].map((i) => (
        <Lotus key={i} x={640 + i * 230} y={745 + (i % 2) * 24} phase={i * 2} size={0.85 * pop} />
      ))}
      {tone === "day" && <Flowers y={680} n={7} seed="pgA" from={60} to={500} />}
      {tone === "day" && <Flowers y={690} n={7} seed="pgB" from={1420} to={1860} />}
      {tone === "day" && <FlyingBirds seed="pgb" n={3} y={110} />}
      <Twinkle n={12} seed={`pgt${tone}`} color={tone === "night" ? "#FFF4C2" : colors.gold} height={360} />
    </AbsoluteFill>
  );
};

// Jejak kaki di tepi sungai mengikuti peti dari jauh (tanpa sosok)
export const BankStepsScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <SkyBack tone="day" seed="bs" />
      <div style={{ position: "absolute", left: -200, top: 430, width: 2400, height: 220, borderRadius: "50% 50% 0 0", background: "#7ABF62" }} />
      <Palm x={1560} y={520} h={230} tone="day" />
      <River tone="day" top={510} height={250} />
      <FloatingChest x={1080 + frame * 0.5} y={455} width={230} tone="day" glow={0.7} />
      <Lotus x={620} y={600} size={0.7} phase={1} />
      {/* tepian pasir dekat kita */}
      <div style={{ position: "absolute", left: -200, top: 700, width: 2400, height: 500, borderRadius: "40% 60% 0 0 / 12% 12% 0 0", background: colors.sand }} />
      {new Array(12).fill(0).map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: 330 + i * 92,
            top: 770 + (i % 2) * 44,
            opacity: interpolate(frame, [i * 11, i * 11 + 9], [0, 1], clamp),
            rotate: "88deg",
          }}
        >
          <Footprint flip={i % 2 === 1} size={42} />
        </div>
      ))}
      <Reeds x={210} y={770} n={9} seed="bsA" tone="day" h={260} />
      <Reeds x={840} y={760} n={7} seed="bsB" tone="day" h={190} />
      <Reeds x={1600} y={790} n={11} seed="bsC" tone="day" h={270} />
      <FlyingBirds seed="bsb" n={3} y={140} />
      <Twinkle n={8} seed="bst" left={1000} width={600} top={280} height={200} />
    </AbsoluteFill>
  );
};

// Fajar di sungai: matahari terbit & cahaya di atas air (janji Allah, harapan)
export const RiverDawnScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const sunY = interpolate(frame, [0, 200], [560, 380], clamp);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#8C9BE0, #FFB98A 50%, #FFE9B8 75%)" }} />
      <Clouds count={4} speed={0.3} seed="rd" maxY={230} color="#FFF1E2" />
      <Sun x={960} y={sunY} r={130} color="#FFD27A" />
      <LightRays color="rgba(255,238,180,0.35)" />
      <div style={{ position: "absolute", left: -300, top: 520, width: 1100, height: 330, borderRadius: "50%", background: "#8DB267" }} />
      <div style={{ position: "absolute", left: 1150, top: 520, width: 1200, height: 330, borderRadius: "50%", background: "#9BBE6C" }} />
      <Palm x={300} y={580} h={270} tone="dawn" />
      <Palm x={1620} y={590} h={290} tone="dawn" />
      <River tone="dawn" top={640} height={440} />
      {/* pantulan matahari */}
      {new Array(8).fill(0).map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: 960 - (150 - i * 6) + Math.sin(frame / 10 + i) * 16,
            top: 672 + i * 40,
            width: 300 - i * 12,
            height: 14,
            borderRadius: 7,
            background: "#FFE9A8",
            opacity: 0.75 - i * 0.06,
          }}
        />
      ))}
      <Reeds x={150} y={820} n={10} seed="rdA" tone="dawn" />
      <Reeds x={1540} y={830} n={11} seed="rdB" tone="dawn" />
      <Lotus x={560} y={780} phase={1} />
      <Lotus x={1260} y={800} phase={2} />
      <FlyingBirds seed="rdb" n={4} y={150} />
      <Twinkle n={12} seed="rdt" color="#FFFFFF" top={120} height={400} />
    </AbsoluteFill>
  );
};

// Ilustrasi pembuka: peti tertutup terapung di sungai
export const ChestArt: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 1000, height: 470 }}>
      <div style={{ position: "absolute", left: 0, top: 230, width: 1000, height: 230, borderRadius: 60, background: "linear-gradient(#7FD3EA, #2A8FB8)", overflow: "hidden" }}>
        {new Array(8).fill(0).map((_, i) => (
          <div key={i} style={{ position: "absolute", left: ((frame * 2 + i * 150) % 1200) - 100, top: 120 + (i % 3) * 34, width: 70, height: 6, borderRadius: 3, background: "rgba(255,255,255,0.6)" }} />
        ))}
      </div>
      <Reeds x={40} y={330} n={7} seed="arA" tone="day" h={200} />
      <Reeds x={790} y={330} n={7} seed="arB" tone="day" h={210} />
      <FloatingChest x={290} y={90} tone="day" glow={0.8} />
      <Lotus x={760} y={340} phase={1} size={0.9} />
    </div>
  );
};
