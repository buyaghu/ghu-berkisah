import React from "react";
import { AbsoluteFill, interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Clouds, LightRays, Moon, Stars, Sun } from "../components/nature";
import { Bird } from "../components/objects";
import { usePhraseFrameOr } from "../lib/voice";
import { bodyFont, colors, titleFont } from "../theme";
import { clamp, type SceneProps } from "./common";

// Kisah Nabi Shalih & unta betina (QS. Al-A'raf: 73–79, Hud: 61–68, Asy-Syu'ara: 141–159, Asy-Syams: 11–15).
// Adab (CLAUDE.md): Nabi Shalih, kaum Tsamud, orang beriman, Nabi Muhammad, dan sahabat TIDAK digambar
// (tanpa wajah, tubuh, siluet, bayangan, tangan). Yang digambar: gunung batu berukir, kebun, mata air, unta betina,
// sumur, kendi, papan giliran, langit. Unta tidak pernah digambar disakiti: setelah dibunuh, cukup sumur yang sepi.
// Tanpa zoom/geser kamera: yang bergerak hanya benda dan ornamen.

type Mood = "day" | "dusk" | "quiet" | "rumble" | "night" | "cloudy";

const SKY: Record<Mood, string> = {
  day: "linear-gradient(#8FD3F4, #FFF0D0 70%)",
  dusk: "linear-gradient(#7E6BA8, #F2A06B 55%, #FFD59A 75%)",
  quiet: "linear-gradient(#B9C3CF, #EBDCC2 72%)",
  rumble: "linear-gradient(#6D7391, #C9AE93 75%)",
  night: "linear-gradient(#141A4A, #45508F 75%)",
  cloudy: "linear-gradient(#8593AC, #D9CFBE 75%)",
};
const ROCK: Record<Mood, [string, string, string]> = {
  day: ["#D98E5F", "#C2744A", "#8A4A2C"],
  dusk: ["#B06A55", "#955248", "#5E2F30"],
  quiet: ["#C9A58A", "#B28D73", "#6E5242"],
  rumble: ["#A98873", "#92725F", "#54403A"],
  night: ["#5A5480", "#484370", "#2B2850"],
  cloudy: ["#B98D70", "#A2775C", "#65463A"],
};
const SAND: Record<Mood, string> = {
  day: "#F2CF92",
  dusk: "#C98F66",
  quiet: "#D8C09B",
  rumble: "#AF967A",
  night: "#4B4A78",
  cloudy: "#CDB48E",
};

// ---------- Ornamen ----------

export const Twinkle: React.FC<{ n?: number; seed: string; color?: string; left?: number; top?: number; width?: number; height?: number }> = ({
  n = 10,
  seed,
  color = colors.gold,
  left = 300,
  top = 140,
  width = 1400,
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

export const Birds: React.FC<{ n?: number; top?: number }> = ({ n = 3, top = 150 }) => {
  const frame = useCurrentFrame();
  return (
    <>
      {new Array(n).fill(0).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: ((frame * 2.2 + i * 640) % 2100) - 120, top: top + i * 55 + Math.sin(frame / 14 + i) * 12 }}>
          <Bird size={64} flap={frame / 3 + i} />
        </div>
      ))}
    </>
  );
};

export const Backdrop: React.FC<{ mood: Mood; seed: string }> = ({ mood, seed }) => (
  <>
    <AbsoluteFill style={{ background: SKY[mood] }} />
    {mood === "night" ? (
      <>
        <Stars count={90} seed={seed} />
        <Moon x={1540} y={230} r={80} />
      </>
    ) : (
      <>
        {mood === "day" ? <Sun x={1640} y={210} r={80} /> : null}
        {mood === "dusk" ? <Sun x={1560} y={440} r={110} color="#FFC27A" /> : null}
        <Clouds
          count={mood === "cloudy" || mood === "rumble" ? 7 : 3}
          speed={0.35}
          seed={seed}
          maxY={220}
          color={mood === "cloudy" || mood === "rumble" ? "#A9B0C0" : mood === "dusk" ? "#F7C7A6" : "#FFFFFF"}
        />
      </>
    )}
  </>
);

// Rumah yang dipahat di tebing: bingkai bertangga, dua tiang, dan pintu (tanpa hiasan sosok)
const CarvedDoor: React.FC<{ x: number; y: number; w: number; mood: Mood; reveal?: number; lit?: boolean }> = ({ x, y, w, mood, reveal = 1, lit }) => {
  const [light, , dark] = ROCK[mood];
  const id = `cd${x}-${y}-${mood}`;
  return (
    <svg width={w} height={w * 1.35} viewBox="0 0 200 270" style={{ position: "absolute", left: x, top: y }}>
      <defs>
        <clipPath id={id}>
          <rect x={0} y={0} width={200} height={270 * reveal} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <rect x={6} y={10} width={188} height={260} fill={light} stroke={dark} strokeWidth={4} />
        {/* hiasan bertangga di atas */}
        <path d="M6 62 L40 62 L40 46 L64 46 L64 30 L136 30 L136 46 L160 46 L160 62 L194 62" fill="none" stroke={dark} strokeWidth={6} />
        <rect x={6} y={74} width={188} height={12} fill={dark} opacity={0.35} />
        <rect x={22} y={92} width={22} height={178} fill={dark} opacity={0.3} />
        <rect x={156} y={92} width={22} height={178} fill={dark} opacity={0.3} />
        <path d="M58 120 L100 94 L142 120 Z" fill={dark} opacity={0.45} />
        <rect x={68} y={128} width={64} height={142} fill={lit ? "#FFD98A" : dark} />
      </g>
    </svg>
  );
};

const Cliff: React.FC<{ mood: Mood }> = ({ mood }) => {
  const [a, b, c] = ROCK[mood];
  return (
    <svg width={1920} height={760} style={{ position: "absolute", left: 0, top: 160 }}>
      <path d="M0 260 C120 120 260 150 330 230 C420 90 620 40 740 150 C860 20 1080 10 1190 130 C1310 40 1500 60 1570 190 C1680 110 1840 150 1920 260 L1920 760 L0 760 Z" fill={b} />
      <path d="M0 420 C160 300 330 340 430 250 C600 130 760 260 880 190 C1040 90 1230 180 1340 250 C1500 200 1700 300 1920 380 L1920 760 L0 760 Z" fill={a} />
      {[330, 410, 500].map((y, i) => (
        <path key={y} d={`M0 ${y + 90} C400 ${y + 20} 900 ${y + 80} 1920 ${y + 50}`} stroke={c} strokeWidth={5} opacity={0.16 + i * 0.03} fill="none" />
      ))}
    </svg>
  );
};

export const Palm: React.FC<{ x: number; y: number; s?: number; seed: string; fruit?: boolean }> = ({ x, y, s = 1, seed, fruit = true }) => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame / 24 + random(seed) * 6) * 2.4;
  return (
    <svg width={300} height={420} viewBox="0 0 300 420" style={{ position: "absolute", left: x, top: y, scale: `${s}`, transformOrigin: "50% 100%", rotate: `${sway}deg`, overflow: "visible" }}>
      <path d="M140 420 C132 320 142 220 150 130 L166 130 C160 220 158 320 172 420 Z" fill="#9A6A3C" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M${140 + i} ${390 - i * 44} L${168 - i} ${384 - i * 44}`} stroke="#7A4F2A" strokeWidth={5} />
      ))}
      {[-150, -110, -60, 60, 110, 150].map((d, i) => (
        <path key={d} d={`M158 130 Q${158 + d * 0.6} ${50 + Math.abs(d) * 0.1} ${158 + d} ${120 + Math.abs(d) * 0.35} Q${158 + d * 0.5} ${96} 158 130 Z`} fill={i % 2 ? colors.leaf : colors.leafDark} />
      ))}
      <path d="M158 130 Q130 50 110 24 Q160 50 160 130 Z" fill={colors.leaf} />
      <path d="M158 130 Q190 50 210 28 Q176 70 164 130 Z" fill={colors.leafDark} />
      {fruit
        ? [
            [136, 148],
            [148, 160],
            [168, 160],
            [180, 148],
            [158, 150],
          ].map(([cx, cy]) => <circle key={`${cx}${cy}`} cx={cx} cy={cy} r={9} fill="#B4572E" />)
        : null}
    </svg>
  );
};

// Unta betina, menghadap ke kiri. headDown 0..1 = menunduk (makan / minum)
export const SheCamel: React.FC<{ w?: number; headDown?: number; walk?: number }> = ({ w = 600, headDown = 0, walk = 0 }) => {
  const frame = useCurrentFrame();
  const blink = frame % 95 < 5;
  const tail = Math.sin(frame / 12) * 10;
  const coat = "#D9A566";
  const shade = "#BE8748";
  const leg = (x: number, phase: number, color: string) => (
    <g key={x} style={{ transformOrigin: `${x + 14}px 330px`, rotate: `${Math.sin(walk + phase) * 9 * (walk ? 1 : 0)}deg` }}>
      <path d={`M${x} 320 L${x + 32} 320 L${x + 25} 420 L${x + 25} 492 L${x + 5} 492 L${x + 5} 420 Z`} fill={color} />
      <ellipse cx={x + 14} cy={418} rx={14} ry={12} fill={color} />
      <rect x={x - 4} y={486} width={36} height={16} rx={8} fill="#8A5E33" />
    </g>
  );
  return (
    <svg width={w} height={w * 0.86} viewBox="0 0 600 516" style={{ overflow: "visible" }}>
      {/* ekor */}
      <g style={{ transformOrigin: "512px 250px", rotate: `${tail}deg` }}>
        <path d="M508 240 C540 270 540 320 530 350" stroke={shade} strokeWidth={12} fill="none" strokeLinecap="round" />
        <ellipse cx={529} cy={358} rx={11} ry={20} fill="#8A5E33" />
      </g>
      {leg(262, 1.6, shade)}
      {leg(440, 3.1, shade)}
      {/* leher & kepala: berputar di pangkal leher */}
      <g style={{ transformOrigin: "232px 268px", rotate: `${-headDown * 62}deg` }}>
        <path d="M206 320 C150 300 138 220 142 130 L188 118 C190 190 214 220 280 236 Z" fill={coat} />
        <g style={{ transformOrigin: "160px 116px", rotate: `${headDown * 38}deg` }}>
          <path d="M180 66 C196 78 198 122 176 134 C150 146 96 142 78 130 C62 118 70 98 90 94 C116 88 140 62 180 66 Z" fill={coat} />
          <path d="M80 118 C92 126 108 126 120 122" stroke="#8A5E33" strokeWidth={4} fill="none" strokeLinecap="round" />
          <ellipse cx={84} cy={106} rx={4} ry={3} fill="#8A5E33" />
          <ellipse cx={186} cy={62} rx={9} ry={16} fill={shade} transform="rotate(28 186 62)" />
          {blink ? (
            <path d="M136 92 Q145 98 154 92" stroke={colors.ink} strokeWidth={4} fill="none" strokeLinecap="round" />
          ) : (
            <>
              <circle cx={145} cy={92} r={9} fill={colors.ink} />
              <circle cx={142} cy={89} r={3} fill="#FFFFFF" />
            </>
          )}
          <path d="M132 82 L126 76 M140 79 L137 71 M149 79 L150 71" stroke={colors.ink} strokeWidth={3} strokeLinecap="round" />
          <circle cx={122} cy={112} r={9} fill="#F0A888" opacity={0.6} />
        </g>
      </g>
      {/* badan & satu punuk */}
      <path d="M206 262 C220 214 280 216 310 204 C330 130 400 120 424 196 C470 206 520 224 520 280 C520 340 460 360 370 360 C280 360 196 350 206 262 Z" fill={coat} />
      <path d="M330 176 C350 138 396 138 412 180 C388 162 356 164 330 176 Z" fill={shade} opacity={0.6} />
      <path d="M236 330 C300 356 430 358 494 324 C460 352 420 360 370 360 C310 360 262 354 236 330 Z" fill={shade} opacity={0.6} />
      {leg(228, 0, coat)}
      {leg(468, 4.7, coat)}
    </svg>
  );
};

const Shadow: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: 34, borderRadius: "50%", background: "rgba(90,50,20,0.2)" }} />
);

// Sumur batu. water = permukaan air berkilau di bibir sumur
const StoneWell: React.FC<{ x: number; y: number; s?: number; dim?: boolean }> = ({ x, y, s = 1, dim }) => {
  const frame = useCurrentFrame();
  return (
    <svg width={420} height={300} viewBox="0 0 420 300" style={{ position: "absolute", left: x, top: y, scale: `${s}`, transformOrigin: "50% 100%", overflow: "visible" }}>
      <path d="M20 90 L36 270 Q210 320 384 270 L400 90 Z" fill={dim ? "#A79A88" : "#C4B196"} />
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3, 4].map((c) => (
          <rect key={`${r}${c}`} x={36 + c * 72 + (r % 2) * 14} y={128 + r * 48} width={60} height={36} rx={10} fill={dim ? "#93866F" : ["#B09B7C", "#D4C3A8", "#BBA687"][(r + c) % 3]} />
        )),
      )}
      <ellipse cx={210} cy={90} rx={192} ry={52} fill={dim ? "#8E826F" : "#A8936F"} />
      <ellipse cx={210} cy={92} rx={158} ry={38} fill={dim ? "#4F6C80" : "#4FB4DA"} />
      {[0, 1, 2].map((i) => {
        const t = ((frame + i * 26) % 78) / 78;
        return <ellipse key={i} cx={210} cy={92} rx={20 + t * 120} ry={6 + t * 28} fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={(1 - t) * (dim ? 0.3 : 0.8)} />;
      })}
    </svg>
  );
};

export const Jar: React.FC<{ x: number; y: number; s?: number; color?: string }> = ({ x, y, s = 1, color = "#C8693A" }) => (
  <svg width={130} height={180} viewBox="0 0 130 180" style={{ position: "absolute", left: x, top: y, scale: `${s}`, transformOrigin: "50% 100%" }}>
    <path d="M42 10 L88 10 L84 44 C126 66 128 130 92 176 L38 176 C2 130 4 66 46 44 Z" fill={color} />
    <ellipse cx={65} cy={12} rx={25} ry={8} fill="#7A3A1E" />
    <path d="M18 96 Q65 116 112 96" stroke="#FFE1B0" strokeWidth={7} fill="none" />
    <path d="M22 114 Q65 134 108 114" stroke="#7A3A1E" strokeWidth={4} fill="none" />
  </svg>
);

export const Grass: React.FC<{ y: number; n?: number; seed: string; left?: number; width?: number }> = ({ y, n = 40, seed, left = 0, width = 1920 }) => {
  const frame = useCurrentFrame();
  return (
    <svg width={1920} height={120} style={{ position: "absolute", left: 0, top: y, overflow: "visible" }}>
      {new Array(n).fill(0).map((_, i) => {
        const x = left + random(`${seed}${i}`) * width;
        const yy = random(`${seed}y${i}`) * 90;
        const s = Math.sin(frame / 15 + i) * 5;
        return <path key={i} d={`M${x} ${yy + 30} Q${x - 8 + s} ${yy + 12} ${x - 14 + s} ${yy} M${x} ${yy + 30} Q${x + s} ${yy + 8} ${x + 2 + s} ${yy - 8} M${x} ${yy + 30} Q${x + 8 + s} ${yy + 12} ${x + 15 + s} ${yy + 2}`} stroke={i % 3 ? "#4FA34F" : "#7CC05A"} strokeWidth={5} fill="none" strokeLinecap="round" />;
      })}
    </svg>
  );
};

// ---------- Negeri kaum Tsamud (siang / senja / sepi / gemuruh) ----------

export const RockCityScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const mood: Mood = scene.visual === "rockCityDusk" ? "dusk" : scene.visual === "rockQuiet" ? "quiet" : scene.visual === "rockRumble" ? "rumble" : "day";
  // Getaran kecil hanya pada tebing (bukan kamera), pelan supaya tidak menakutkan
  const jitter = mood === "rumble" ? Math.sin(frame * 1.1) * 5 * interpolate(frame, [0, 15, 100, 140], [0, 1, 1, 0.2], clamp) : 0;
  const lit = mood === "dusk";
  return (
    <AbsoluteFill>
      <Backdrop mood={mood} seed={`rc${mood}`} />
      <div style={{ position: "absolute", inset: 0, translate: `${jitter}px 0px` }}>
        <Cliff mood={mood} />
        <CarvedDoor x={470} y={500} w={190} mood={mood} lit={lit} />
        <CarvedDoor x={740} y={430} w={250} mood={mood} lit={lit} />
        <CarvedDoor x={1080} y={450} w={230} mood={mood} />
        <CarvedDoor x={1400} y={510} w={180} mood={mood} lit={lit} />
      </div>
      <div style={{ position: "absolute", left: 0, top: 750, width: 1920, height: 330, background: SAND[mood] }} />
      {mood === "day" ? (
        <>
          <Palm x={200} y={420} s={0.95} seed="rcp1" />
          <Palm x={1610} y={400} s={1.05} seed="rcp2" />
          <Birds />
          <Jar x={1010} y={640} s={0.7} />
          <Jar x={680} y={650} s={0.6} color="#D98B4F" />
        </>
      ) : null}
      {mood === "dusk" ? <Twinkle seed="rcd" n={6} color="#FFE3B0" top={120} height={160} /> : null}
      {mood === "quiet"
        ? new Array(9).fill(0).map((_, i) => (
            <div key={i} style={{ position: "absolute", left: ((frame * 4 + i * 240) % 2000) - 100, top: 640 + (i % 4) * 46, width: 150, height: 6, borderRadius: 3, background: "rgba(255,255,255,0.55)" }} />
          ))
        : null}
      {mood === "rumble" ? (
        <>
          {[0, 1, 2, 3].map((i) => {
            const t = ((frame + i * 22) % 88) / 88;
            return <div key={i} style={{ position: "absolute", left: 1000 - t * 700, top: 300 - t * 260, width: t * 1400, height: t * 520, borderRadius: "50%", border: "6px solid rgba(255,255,255,0.55)", opacity: 1 - t }} />;
          })}
          {new Array(16).fill(0).map((_, i) => {
            const t = ((frame * 1.4 + i * 17) % 110) / 110;
            return <div key={i} style={{ position: "absolute", left: 300 + random(`rd${i}`) * 1400, top: 780 - t * 160, width: 70, height: 70, borderRadius: "50%", background: "#E3CDAA", opacity: (1 - t) * 0.6 }} />;
          })}
        </>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------- Memahat gunung: pintu berukir muncul dari atas ke bawah ----------

export const RockCarveScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const reveal = (d: number) => interpolate(frame, [d, d + 70], [0, 1], clamp);
  const doors = [
    { x: 460, y: 320, w: 300, d: 6 },
    { x: 860, y: 260, w: 350, d: 24 },
    { x: 1320, y: 330, w: 290, d: 44 },
  ];
  return (
    <AbsoluteFill>
      <Backdrop mood="day" seed="rcv" />
      <div style={{ position: "absolute", left: 0, top: 170, width: 1920, height: 640, background: "linear-gradient(#DD9566, #C2744A)", borderRadius: "240px 340px 0 0" }} />
      {[0, 1, 2, 3].map((i) => (
        <div key={i} style={{ position: "absolute", left: 0, top: 290 + i * 120, width: 1920, height: 8, background: "#8A4A2C", opacity: 0.14 }} />
      ))}
      {doors.map((d) => (
        <React.Fragment key={d.x}>
          <CarvedDoor x={d.x} y={d.y} w={d.w} mood="day" reveal={reveal(d.d)} />
          {/* serpihan & debu batu di garis pahatan */}
          {reveal(d.d) > 0 && reveal(d.d) < 1
            ? new Array(9).fill(0).map((_, i) => {
                const t = ((frame * 2 + i * 11) % 40) / 40;
                return (
                  <div
                    key={i}
                    style={{
                      position: "absolute",
                      left: d.x + random(`ch${d.x}${i}`) * d.w,
                      top: d.y + d.w * 1.35 * reveal(d.d) + t * 90,
                      width: 14,
                      height: 12,
                      borderRadius: 4,
                      background: "#F3C49C",
                      opacity: 1 - t,
                      rotate: `${frame * 9 + i * 50}deg`,
                    }}
                  />
                );
              })
            : null}
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: 0, top: 725, width: 1920, height: 355, background: SAND.day }} />
      <Twinkle seed="rcv" n={9} top={220} height={380} color="#FFF3C4" />
      <Jar x={790} y={600} s={0.75} />
      <Jar x={1215} y={610} s={0.7} color="#D98B4F" />
    </AbsoluteFill>
  );
};

// ---------- Kebun & mata air ----------

export const OasisScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const cloudy = scene.visual === "cloudOasis";
  const mood: Mood = cloudy ? "cloudy" : "day";
  return (
    <AbsoluteFill>
      <Backdrop mood={mood} seed="oa" />
      <Cliff mood={mood} />
      <div style={{ position: "absolute", left: 0, top: 640, width: 1920, height: 440, background: cloudy ? "#8FA773" : "#9CD07A", borderRadius: "300px 200px 0 0" }} />
      <Palm x={360} y={280} s={1.05} seed="oa1" />
      <Palm x={620} y={330} s={0.85} seed="oa2" />
      <Palm x={1360} y={300} s={0.95} seed="oa3" />
      <Palm x={1590} y={260} s={1.12} seed="oa4" />
      {/* mata air */}
      <svg width={900} height={280} viewBox="0 0 900 280" style={{ position: "absolute", left: 600, top: 640 }}>
        <ellipse cx={450} cy={130} rx={400} ry={92} fill={cloudy ? "#A99A80" : "#E3CB97"} />
        <ellipse cx={450} cy={126} rx={366} ry={76} fill={cloudy ? "#5F8CA6" : "#4FB4DA"} />
        {[0, 1, 2, 3].map((i) => {
          const t = ((frame + i * 25) % 100) / 100;
          return <ellipse key={i} cx={450} cy={126} rx={30 + t * 300} ry={8 + t * 60} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={(1 - t) * 0.7} />;
        })}
      </svg>
      {/* tanaman kecil */}
      <Grass y={880} n={36} seed="oag" />
      {cloudy
        ? null
        : [430, 560, 1520, 1650, 1760].map((x, i) => (
            <div key={x} style={{ position: "absolute", left: x, top: 800 + (i % 2) * 40, width: 34, height: 34, borderRadius: "50%", background: ["#FF8FB1", "#FFC94A", "#B9A7F5", "#FF7A59", "#FFFFFF"][i], boxShadow: "inset 0 0 0 9px rgba(255,255,255,0.45)", scale: `${1 + Math.sin(frame / 12 + i) * 0.1}` }} />
          ))}
      {cloudy ? null : (
        <>
          <Twinkle seed="oa" n={12} left={650} top={640} width={760} height={150} color="#FFFFFF" />
          <Birds n={2} />
        </>
      )}
    </AbsoluteFill>
  );
};

// ---------- Tanah yang dimakmurkan: tunas tumbuh ----------

export const SproutLandScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      <Backdrop mood="day" seed="sl" />
      <LightRays color="rgba(255,240,180,0.35)" />
      <div style={{ position: "absolute", left: -200, top: 560, width: 2320, height: 700, borderRadius: "50% 50% 0 0", background: "#B98350" }} />
      {[0, 1, 2].map((r) => (
        <div key={r} style={{ position: "absolute", left: 200 - r * 100, top: 690 + r * 90, width: 1520 + r * 200, height: 16, borderRadius: 8, background: "#8E5E35", opacity: 0.5 }} />
      ))}
      {new Array(9).fill(0).map((_, i) => {
        const g = spring({ frame: frame - 12 - i * 8, fps, config: { damping: 11 } });
        const x = 420 + i * 145;
        const y = 660 + (i % 3) * 60;
        return (
          <svg key={i} width={150} height={190} viewBox="0 0 150 190" style={{ position: "absolute", left: x - 75, top: y - 160, scale: `${g}`, transformOrigin: "50% 100%", rotate: `${Math.sin(frame / 18 + i) * 3}deg` }}>
            <path d="M75 190 C72 140 78 90 75 50" stroke={colors.leafDark} strokeWidth={9} fill="none" strokeLinecap="round" />
            <path d="M75 110 C30 112 18 76 24 60 C58 60 78 82 75 110 Z" fill={colors.leaf} />
            <path d="M75 84 C120 84 132 46 126 32 C92 34 72 56 75 84 Z" fill="#58B65C" />
            {i % 2 ? <circle cx={75} cy={40} r={17} fill={["#FFC94A", "#FF8FB1"][i % 4 === 1 ? 0 : 1]} /> : null}
          </svg>
        );
      })}
      <Birds n={2} />
    </AbsoluteFill>
  );
};

// ---------- Malam berbintang: Allah itu dekat ----------

export const NearNightScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Backdrop mood="night" seed="nn" />
      <LightRays color="rgba(255,235,170,0.16)" />
      <Cliff mood="night" />
      <CarvedDoor x={560} y={500} w={190} mood="night" lit />
      <CarvedDoor x={880} y={470} w={220} mood="night" lit />
      <CarvedDoor x={1240} y={510} w={180} mood="night" lit />
      <div style={{ position: "absolute", left: 0, top: 740, width: 1920, height: 340, background: SAND.night }} />
      {/* kilau naik pelan ke langit */}
      {new Array(22).fill(0).map((_, i) => {
        const t = ((frame * 0.9 + i * 23) % 260) / 260;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 420 + random(`nn${i}`) * 1200 + Math.sin(frame / 22 + i) * 20,
              top: 760 - t * 620,
              width: 13,
              height: 13,
              borderRadius: "50%",
              background: "#FFE9A8",
              boxShadow: "0 0 18px 6px rgba(255,225,140,0.7)",
              opacity: Math.sin(t * Math.PI),
            }}
          />
        );
      })}
      <Palm x={1560} y={410} s={0.9} seed="nnp" fruit={false} />
    </AbsoluteFill>
  );
};

// ---------- Unta betina di padang ----------

export const CamelScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const eating = scene.visual === "camelMeadow";
  const enter = spring({ frame, fps, config: { damping: 18, stiffness: 50 } });
  const down = eating ? interpolate(Math.sin(frame / 22 - 1.2), [-0.4, 0.4], [0, 1], clamp) : 0;
  return (
    <AbsoluteFill>
      <Backdrop mood="day" seed="cm" />
      <Cliff mood="day" />
      <div style={{ position: "absolute", left: -100, top: 650, width: 2120, height: 500, borderRadius: "40% 40% 0 0", background: eating ? "#9CD07A" : SAND.day }} />
      {eating ? (
        <Palm x={1500} y={300} s={1.05} seed="cm1" />
      ) : (
        <>
          <LightRays color="rgba(255,240,180,0.4)" />
          <div style={{ position: "absolute", left: 620, top: 170, width: 820, height: 700, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,240,180,0.9), rgba(255,240,180,0) 68%)", scale: `${1 + Math.sin(frame / 20) * 0.04}` }} />
        </>
      )}
      <Shadow x={810} y={808} w={440} />
      <div style={{ position: "absolute", left: 660 + (eating ? 0 : (1 - enter) * 500), top: 270 }}>
        <SheCamel w={660} headDown={down} walk={eating || enter > 0.97 ? 0 : frame / 5} />
      </div>
      {eating ? <Grass y={790} n={70} seed="cmg" /> : <Twinkle seed="cm" n={16} left={560} top={200} width={900} height={480} />}
      <Birds n={2} />
      {/* kupu-kupu */}
      {eating
        ? [0, 1, 2].map((i) => (
            <svg key={i} width={54} height={44} viewBox="0 0 54 44" style={{ position: "absolute", left: 480 + i * 430 + Math.sin(frame / 20 + i * 2) * 70, top: 560 + Math.cos(frame / 16 + i) * 46 }}>
              <g style={{ transformOrigin: "27px 22px", scale: `${0.5 + Math.abs(Math.sin(frame / 4 + i)) * 0.5} 1` }}>
                <ellipse cx={14} cy={18} rx={13} ry={16} fill={["#FF8FB1", "#B9A7F5", "#FFC94A"][i]} />
                <ellipse cx={40} cy={18} rx={13} ry={16} fill={["#FF8FB1", "#B9A7F5", "#FFC94A"][i]} />
              </g>
              <rect x={25} y={6} width={5} height={32} rx={2} fill={colors.ink} />
            </svg>
          ))
        : null}
    </AbsoluteFill>
  );
};

// ---------- Sumur: unta minum / kendi kaum / sepi / sumur Al-Hijr ----------

export const ShalihWellScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const v = scene.visual;
  const mood: Mood = v === "wellEmpty" ? "cloudy" : v === "wellOld" ? "quiet" : "day";
  const down = v === "camelWell" ? interpolate(frame, [12, 45], [0, 1], clamp) * (0.94 + Math.sin(frame / 8) * 0.04) : 0;
  return (
    <AbsoluteFill>
      <Backdrop mood={mood} seed={`w${v}`} />
      <Cliff mood={mood} />
      <CarvedDoor x={420} y={490} w={170} mood={mood} />
      <CarvedDoor x={1500} y={500} w={170} mood={mood} />
      <div style={{ position: "absolute", left: 0, top: 720, width: 1920, height: 360, background: SAND[mood] }} />
      {v === "camelWell" ? (
        <>
          <Palm x={1560} y={340} seed="wp" />
          <Shadow x={1040} y={842} w={430} />
          <div style={{ position: "absolute", left: 890, top: 300 }}>
            <SheCamel w={660} headDown={down} />
          </div>
          <StoneWell x={560} y={580} />
          {/* percikan air saat minum */}
          {down > 0.8
            ? new Array(8).fill(0).map((_, i) => {
                const t = ((frame * 1.6 + i * 9) % 44) / 44;
                return <div key={i} style={{ position: "absolute", left: 770 + (random(`dr${i}`) - 0.5) * 220 * t * 1.4, top: 660 - Math.sin(t * Math.PI) * 90, width: 14, height: 18, borderRadius: "50%", background: "#8FDBF5", opacity: 1 - t }} />;
              })
            : null}
        </>
      ) : null}
      {v === "wellJars" ? (
        <>
          <Palm x={1580} y={330} seed="wj" />
          <StoneWell x={820} y={560} s={1.1} />
          {[0, 1, 2, 3, 4].map((i) => {
            const p = spring({ frame: frame - i * 7, fps, config: { damping: 10 } });
            return (
              <div key={i} style={{ position: "absolute", left: [560, 690, 1270, 1400, 1520][i], top: 660 + (1 - p) * 120, opacity: p }}>
                <Jar x={0} y={0} color={["#C8693A", "#D98B4F", "#B5653A", "#E0A05E", "#C8693A"][i]} />
              </div>
            );
          })}
          <Twinkle seed="wj" n={10} left={840} top={560} width={400} height={130} color="#FFFFFF" />
        </>
      ) : null}
      {v === "wellEmpty" ? (
        <>
          <StoneWell x={800} y={570} s={1.05} dim />
          {/* tetes gerimis pelan & daun kering: tempat unta kini kosong */}
          {new Array(12).fill(0).map((_, i) => {
            const t = ((frame * 0.8 + i * 26) % 300) / 300;
            return <div key={i} style={{ position: "absolute", left: 420 + random(`lf${i}`) * 1200 - t * 130, top: 260 + t * 560, width: 26, height: 14, borderRadius: "50%", background: "#A98B5A", rotate: `${frame * 2 + i * 40}deg`, opacity: Math.sin(t * Math.PI) }} />;
          })}
        </>
      ) : null}
      {v === "wellOld" ? (
        <>
          <LightRays color="rgba(255,245,210,0.4)" />
          <Palm x={1240} y={330} s={0.95} seed="wo" />
          <StoneWell x={780} y={565} s={1.05} />
          {/* timba kayu naik turun */}
          <div style={{ position: "absolute", left: 984, top: 260, width: 8, height: 300 + Math.sin(frame / 24) * 60, background: "#8A6A3A" }} />
          <div style={{ position: "absolute", left: 938, top: 550 + Math.sin(frame / 24) * 60, width: 100, height: 80, borderRadius: "10px 10px 26px 26px", background: "#9A6233", border: "6px solid #6E4222" }} />
          <div style={{ position: "absolute", left: 780, top: 246, width: 420, height: 26, borderRadius: 12, background: "#8A5E36" }} />
          <div style={{ position: "absolute", left: 790, top: 260, width: 24, height: 400, background: "#7A5232" }} />
          <div style={{ position: "absolute", left: 1166, top: 260, width: 24, height: 400, background: "#7A5232" }} />
          <Twinkle seed="wo" n={8} left={780} top={600} width={420} height={120} color="#FFFFFF" />
        </>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------- Papan giliran minum ----------

const TurnCard: React.FC<{ x: number; on: number; active: boolean; title: string; children: React.ReactNode }> = ({ x, on, active, title, children }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: 210,
      width: 560,
      height: 560,
      borderRadius: 50,
      background: "#FFFBF0",
      border: `12px solid ${active ? colors.gold : "#D9B27A"}`,
      boxShadow: active ? `0 0 60px 16px rgba(255,201,74,0.7)` : "0 16px 30px rgba(0,0,0,0.18)",
      scale: `${on}`,
      overflow: "hidden",
    }}
  >
    <div style={{ height: 100, background: active ? colors.gold : "#EBD3A6", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titleFont, fontWeight: 700, fontSize: 54, color: colors.ink }}>
      {title}
    </div>
    <div style={{ position: "relative", height: 448 }}>{children}</div>
  </div>
);

export const TurnBoardScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const second = usePhraseFrameOr("kaum Tsamud punya", 60);
  const both = usePhraseFrameOr("pada hari yang", second + 70);
  const pop = (d: number) => spring({ frame: frame - d, fps, config: { damping: 11 } });
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#BFE6F7, #FFF2D6 60%, #F2CF92 60%)" }} />
      <Clouds count={3} speed={0.35} seed="tb" maxY={120} />
      <TurnCard x={390} on={pop(4)} active={frame < second || frame > both} title="Giliran unta">
        <div style={{ position: "absolute", left: 100, top: 26 }}>
          <SheCamel w={440} headDown={0.9 + Math.sin(frame / 9) * 0.05} />
        </div>
        <div style={{ position: "absolute", left: -10, top: 250, scale: "0.62", transformOrigin: "0 0" }}>
          <StoneWell x={0} y={0} />
        </div>
      </TurnCard>
      <TurnCard x={1040} on={pop(second)} active={frame >= second} title="Giliran kaum">
        <div style={{ position: "absolute", left: 40, top: 200, scale: "0.72", transformOrigin: "0 0" }}>
          <StoneWell x={0} y={0} />
        </div>
        <Jar x={350} y={190} s={0.95} />
        <Jar x={420} y={220} s={0.8} color="#E0A05E" />
      </TurnCard>
      <div style={{ position: "absolute", left: 905, top: 430, width: 180, textAlign: "center", fontSize: 110, color: colors.maroon, fontFamily: bodyFont, fontWeight: 900, scale: `${pop(both)}` }}>⇄</div>
    </AbsoluteFill>
  );
};

// ---------- Tiga hari ----------

export const ThreeDaysScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = usePhraseFrameOr("tiga hari", 60);
  return (
    <AbsoluteFill>
      <Backdrop mood="dusk" seed="td" />
      <Cliff mood="dusk" />
      <div style={{ position: "absolute", left: 0, top: 750, width: 1920, height: 330, background: SAND.dusk }} />
      {[1, 2, 3].map((d, i) => {
        const p = spring({ frame: frame - Math.max(0, at - 30) - i * 16, fps, config: { damping: 11 } });
        return (
          <div key={d} style={{ position: "absolute", left: 480 + i * 360, top: 330, width: 290, height: 320, borderRadius: 40, background: "#FFF8E8", border: "10px solid #8A4A2C", scale: `${p}`, rotate: `${Math.sin(frame / 26 + i) * 2}deg`, textAlign: "center", fontFamily: titleFont, color: colors.ink, boxShadow: "0 16px 30px rgba(0,0,0,0.25)" }}>
            <div style={{ background: "#C2744A", color: "#FFFFFF", fontSize: 50, fontWeight: 600, borderRadius: "28px 28px 0 0", padding: "8px 0" }}>Hari</div>
            <div style={{ fontSize: 170, fontWeight: 700, lineHeight: 1.25 }}>{d}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- Menyayangi hewan ----------

const Cat: React.FC<{ w?: number; dip?: number }> = ({ w = 380, dip = 0 }) => {
  const frame = useCurrentFrame();
  const blink = frame % 80 < 5;
  return (
    <svg width={w} height={w} viewBox="0 0 300 300" style={{ overflow: "visible" }}>
      <path d={`M226 250 C290 250 ${292 + Math.sin(frame / 10) * 10} 190 ${270 + Math.sin(frame / 10) * 16} 150`} stroke="#F2A65A" strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d="M86 280 C70 180 110 140 160 140 C220 140 246 200 236 280 Z" fill="#F6B26B" />
      <path d="M126 280 C122 230 134 200 158 200 C184 200 194 230 190 280 Z" fill="#FFF1DC" />
      <ellipse cx={118} cy={280} rx={26} ry={13} fill="#FFF1DC" />
      <ellipse cx={198} cy={280} rx={26} ry={13} fill="#FFF1DC" />
      <g style={{ translate: `0px ${dip * 26}px` }}>
        <path d="M92 76 L96 20 L134 50 Z M224 76 L220 20 L182 50 Z" fill="#F2A65A" />
        <path d="M102 58 L104 36 L120 50 Z M214 58 L212 36 L196 50 Z" fill="#FFC4C4" />
        <ellipse cx={158} cy={98} rx={74} ry={60} fill="#F6B26B" />
        <path d="M150 40 L150 62 M158 38 L158 66 M166 40 L166 62" stroke="#D98A3E" strokeWidth={6} strokeLinecap="round" />
        <ellipse cx={158} cy={122} rx={34} ry={24} fill="#FFF1DC" />
        {blink || dip > 0.5 ? (
          <path d="M116 96 Q128 104 140 96 M176 96 Q188 104 200 96" stroke={colors.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
        ) : (
          <>
            <circle cx={128} cy={94} r={11} fill={colors.ink} />
            <circle cx={188} cy={94} r={11} fill={colors.ink} />
            <circle cx={131} cy={90} r={4} fill="#FFFFFF" />
            <circle cx={191} cy={90} r={4} fill="#FFFFFF" />
          </>
        )}
        <path d="M151 110 L165 110 L158 118 Z" fill="#E77C7C" />
        <path d="M158 118 Q150 130 142 124 M158 118 Q166 130 174 124" stroke={colors.ink} strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M96 112 L64 106 M96 122 L66 126 M220 112 L252 106 M220 122 L250 126" stroke="#B9793A" strokeWidth={4} strokeLinecap="round" />
      </g>
    </svg>
  );
};

export const PetCareScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const bowlAt = usePhraseFrameOr("semangkuk air", 20);
  const bowl = spring({ frame: frame - bowlAt, fps, config: { damping: 11 } });
  const dip = interpolate(frame, [bowlAt + 30, bowlAt + 50], [0, 1], clamp) * (0.7 + 0.3 * Math.sin(frame / 7));
  return (
    <AbsoluteFill>
      <Backdrop mood="day" seed="pc" />
      <div style={{ position: "absolute", left: -100, top: 620, width: 2120, height: 560, borderRadius: "40% 40% 0 0", background: "#9CD07A" }} />
      {/* pagar taman */}
      {new Array(12).fill(0).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: 60 + i * 160, top: 500, width: 44, height: 190, borderRadius: "22px 22px 0 0", background: "#FFFFFF", boxShadow: "inset -8px 0 0 #E6E0D4" }} />
      ))}
      <div style={{ position: "absolute", left: 0, top: 560, width: 1920, height: 24, background: "#FFFFFF" }} />
      <Grass y={720} n={50} seed="pcg" />
      <div style={{ position: "absolute", left: 840, top: 420 }}>
        <Cat w={420} dip={dip} />
      </div>
      <div style={{ position: "absolute", left: 960, top: 760, scale: `${bowl}`, transformOrigin: "50% 100%" }}>
        <svg width={230} height={100} viewBox="0 0 230 100">
          <path d="M8 26 L34 90 Q115 106 196 90 L222 26 Z" fill="#6FB7E8" />
          <ellipse cx={115} cy={26} rx={107} ry={22} fill="#4A93C6" />
          <ellipse cx={115} cy={28} rx={90} ry={16} fill="#BDEBFB" />
        </svg>
      </div>
      {/* burung kecil di rumput */}
      {[0, 1].map((i) => (
        <div key={i} style={{ position: "absolute", left: 560 + i * 840, top: 720 - Math.abs(Math.sin(frame / 9 + i)) * 26 }}>
          <Bird size={96} flap={frame / 6 + i} color={i ? "#FF9FB8" : "#7CC6F2"} />
        </div>
      ))}
      {/* hati kecil naik */}
      {new Array(8).fill(0).map((_, i) => {
        const t = ((frame + i * 19) % 150) / 150;
        return (
          <div key={i} style={{ position: "absolute", left: 830 + random(`ht${i}`) * 440, top: 480 - t * 320, fontSize: 52, color: colors.pink, opacity: Math.sin(t * Math.PI) }}>
            ♥
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- Ayunan: sabar menunggu giliran ----------

export const SwingTurnScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const angle = Math.sin(frame / 17) * 20;
  return (
    <AbsoluteFill>
      <Backdrop mood="day" seed="sw" />
      <div style={{ position: "absolute", left: -100, top: 640, width: 2120, height: 540, borderRadius: "40% 40% 0 0", background: "#9CD07A" }} />
      <svg width={900} height={700} viewBox="0 0 900 700" style={{ position: "absolute", left: 560, top: 180, overflow: "visible" }}>
        <path d="M120 660 L200 40 L280 660 M620 660 L700 40 L780 660" stroke="#E76F51" strokeWidth={24} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x={180} y={24} width={540} height={28} rx={14} fill="#C2543A" />
        <g style={{ transformOrigin: "450px 40px", rotate: `${angle}deg` }}>
          <path d="M370 44 L370 480 M530 44 L530 480" stroke="#8A6A3A" strokeWidth={10} />
          <rect x={340} y={474} width={220} height={30} rx={14} fill="#FFC94A" />
          {/* boneka kelinci di ayunan */}
          <ellipse cx={450} cy={420} rx={46} ry={54} fill="#F7E3EC" />
          <circle cx={450} cy={340} r={42} fill="#F7E3EC" />
          <ellipse cx={430} cy={276} rx={13} ry={38} fill="#F7E3EC" />
          <ellipse cx={470} cy={276} rx={13} ry={38} fill="#F7E3EC" />
          <circle cx={436} cy={336} r={5} fill={colors.ink} />
          <circle cx={464} cy={336} r={5} fill={colors.ink} />
          <path d="M442 354 Q450 362 458 354" stroke={colors.ink} strokeWidth={4} fill="none" />
        </g>
      </svg>
      {/* mainan lain menunggu giliran dengan rapi */}
      {["1", "2", "3"].map((n, i) => (
        <div key={n} style={{ position: "absolute", left: 1410 + i * 130, top: 740 - Math.abs(Math.sin(frame / 14 + i)) * 10, width: 104, height: 104, borderRadius: 22, background: ["#7EC4CF", "#FF8FB1", "#B9A7F5"][i], color: "#FFFFFF", fontFamily: titleFont, fontWeight: 700, fontSize: 70, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "inset 0 -10px 0 rgba(0,0,0,0.14)" }}>
          {n}
        </div>
      ))}
      <Grass y={830} n={40} seed="swg" />
      <Birds n={2} top={120} />
    </AbsoluteFill>
  );
};

// Ilustrasi kecil untuk intro & judul Shorts (art "camel"), kanvas 1000 x 470
export const CamelArt: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 1000, height: 470 }}>
      <div style={{ position: "absolute", left: 40, top: 340, width: 920, height: 130, borderRadius: "50%", background: "#F2CF92" }} />
      <div style={{ position: "absolute", left: 390, top: 10 }}>
        <SheCamel w={500} headDown={0.9 + Math.sin(frame / 9) * 0.05} />
      </div>
      <div style={{ position: "absolute", left: 110, top: 200, scale: "0.8", transformOrigin: "0 0" }}>
        <StoneWell x={0} y={0} />
      </div>
      <Twinkle seed="ca" n={6} left={120} top={20} width={760} height={200} />
    </div>
  );
};
