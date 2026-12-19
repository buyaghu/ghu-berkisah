import React from "react";
import { AbsoluteFill, interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Clouds, LightRays, Stars, Sun } from "../components/nature";
import { Bird } from "../components/objects";
import { colors } from "../theme";
import { clamp, type SceneProps } from "./common";

// Kisah Nabi Syu'aib (QS. Hud: 84–95, Al-A'raf: 85–93, Asy-Syu'ara: 176–191; Al-Muthaffifin: 1–3 sebagai pesan).
// Adab (CLAUDE.md): Nabi Syu'aib, kaum Madyan, orang beriman, dan manusia lain TIDAK digambar
// (tanpa wajah, tubuh, siluet, bayangan, tangan). Yang digambar hanya negeri & pepohonan, lapak kosong,
// timbangan, batu anak timbangan, takaran gandum, koin, pintu bercahaya, awan, dan kota yang sepi.
// Tanpa zoom/geser kamera: yang bergerak hanya ornamen (lengan timbangan, butir gandum, koin, kilau, burung, daun).

const Twinkle: React.FC<{ n?: number; seed: string; color?: string; top?: number; height?: number; left?: number; width?: number; size?: number }> = ({
  n = 10,
  seed,
  color = colors.gold,
  top = 100,
  height = 500,
  left = 480,
  width = 1300,
  size = 34,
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
              fontSize: size,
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

// ---------- Benda-benda ----------

// Timbangan dua piring. tilt: derajat kemiringan lengan (+ = piring kanan turun)
export const Scale: React.FC<{ x: number; y: number; tilt: number; size?: number; leftLoad?: React.ReactNode; rightLoad?: React.ReactNode; color?: string }> = ({
  x,
  y,
  tilt,
  size = 1,
  leftLoad,
  rightLoad,
  color = "#C9963F",
}) => {
  const arm = 300;
  const rad = (tilt * Math.PI) / 180;
  const dyL = -Math.sin(rad) * arm;
  const dyR = Math.sin(rad) * arm;
  const Pan: React.FC<{ px: number; py: number; load?: React.ReactNode }> = ({ px, py, load }) => (
    <div style={{ position: "absolute", left: px - 110, top: py }}>
      <svg width={220} height={200} viewBox="0 0 220 200" style={{ position: "absolute", left: 0, top: 0 }}>
        <line x1={110} y1={0} x2={20} y2={150} stroke="#8A6A3A" strokeWidth={4} />
        <line x1={110} y1={0} x2={200} y2={150} stroke="#8A6A3A" strokeWidth={4} />
        <path d="M5 150 Q110 210 215 150 Z" fill={color} stroke="#8A5E1E" strokeWidth={5} />
      </svg>
      <div style={{ position: "absolute", left: 0, top: 70, width: 220, height: 85, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>{load}</div>
    </div>
  );
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 0, height: 0, scale: `${size}`, transformOrigin: "0 0" }}>
      {/* tiang & alas */}
      <div style={{ position: "absolute", left: -18, top: 0, width: 36, height: 470, borderRadius: 12, background: "#8A5E1E" }} />
      <div style={{ position: "absolute", left: -150, top: 450, width: 300, height: 46, borderRadius: 20, background: "#6E4A2A" }} />
      <div style={{ position: "absolute", left: -34, top: -34, width: 68, height: 68, borderRadius: "50%", background: color, border: "6px solid #8A5E1E" }} />
      {/* lengan */}
      <div style={{ position: "absolute", left: -arm, top: -10, width: arm * 2, height: 20, borderRadius: 10, background: color, border: "4px solid #8A5E1E", rotate: `${tilt}deg` }} />
      {/* jarum */}
      <div style={{ position: "absolute", left: -5, top: -110, width: 10, height: 100, borderRadius: 5, background: "#8A5E1E", transformOrigin: "5px 100px", rotate: `${tilt}deg` }} />
      <Pan px={-arm * Math.cos(rad)} py={dyL} load={leftLoad} />
      <Pan px={arm * Math.cos(rad)} py={dyR} load={rightLoad} />
    </div>
  );
};

const Weight: React.FC<{ w?: number; label?: string; color?: string }> = ({ w = 90, label, color = "#5B6670" }) => (
  <div style={{ width: w, height: w * 0.8, borderRadius: `${w * 0.25}px ${w * 0.25}px 8px 8px`, background: color, color: "#fff", fontSize: w * 0.3, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "inset 0 -8px 0 rgba(0,0,0,0.2)" }}>
    {label}
  </div>
);

const GrainPile: React.FC<{ w?: number; h?: number; color?: string }> = ({ w = 150, h = 70, color = "#E9C46A" }) => (
  <svg width={w} height={h} viewBox="0 0 150 70">
    <path d="M5 70 Q75 -20 145 70 Z" fill={color} />
    {new Array(14).fill(0).map((_, i) => (
      <ellipse key={i} cx={25 + ((i * 37) % 100)} cy={35 + ((i * 13) % 30)} rx={5} ry={3} fill="#C99A3A" opacity={0.7} />
    ))}
  </svg>
);

const Coin: React.FC<{ size?: number }> = ({ size = 60 }) => (
  <svg width={size} height={size} viewBox="0 0 60 60">
    <circle cx={30} cy={30} r={27} fill="#FFC94A" stroke="#C98B1E" strokeWidth={4} />
    <circle cx={30} cy={30} r={17} fill="none" stroke="#E0A52E" strokeWidth={3} />
    <path d="M22 22 Q30 16 38 22" stroke="#FFF2B8" strokeWidth={4} fill="none" />
  </svg>
);

// Takaran (sukatan kayu) dengan gandum. fill 0..1, overflow = gandum menggunung penuh
const Measure: React.FC<{ x: number; y: number; fill: number; heap?: boolean; size?: number }> = ({ x, y, fill, heap, size = 1 }) => {
  const h = 260;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 300, height: h, scale: `${size}`, transformOrigin: "50% 100%" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 300, height: h, borderRadius: "16px 16px 40px 40px", background: "#A0522D", border: "10px solid #6E3A1E", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, bottom: 0, width: "100%", height: `${fill * 100}%`, background: "linear-gradient(#F2D27A, #E0B04E)" }} />
        {[1, 2, 3].map((i) => (
          <div key={i} style={{ position: "absolute", left: 0, top: (h / 4) * i, width: 40, height: 6, background: "#6E3A1E" }} />
        ))}
      </div>
      {heap ? (
        <div style={{ position: "absolute", left: 0, top: -64 }}>
          <GrainPile w={300} h={80} color="#F2D27A" />
        </div>
      ) : null}
    </div>
  );
};

// Lapak pasar kosong dengan atap kain
const Stall: React.FC<{ x: number; y: number; color: string; goods: "fruit" | "grain" | "cloth" | "pots"; dusk?: boolean }> = ({ x, y, color, goods, dusk }) => {
  const frame = useCurrentFrame();
  const flap = Math.sin(frame / 12 + x) * 4;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 360, height: 380, filter: dusk ? "brightness(0.75) saturate(0.8)" : undefined }}>
      <div style={{ position: "absolute", left: 20, top: 60, width: 14, height: 300, background: "#6E4A2A" }} />
      <div style={{ position: "absolute", left: 326, top: 60, width: 14, height: 300, background: "#6E4A2A" }} />
      <svg width={360} height={110} viewBox="0 0 360 110" style={{ position: "absolute", left: 0, top: 0 }}>
        <path d={`M0 30 L360 30 L360 ${80 + flap} Q330 ${100 + flap} 300 ${80 + flap} Q270 ${100 - flap} 240 ${80 + flap} Q210 ${100 + flap} 180 ${80} Q150 ${100 - flap} 120 ${80 + flap} Q90 ${100 + flap} 60 ${80} Q30 ${100 - flap} 0 ${80 + flap} Z`} fill={color} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={i * 60 + 15} y={30} width={28} height={55} fill="rgba(255,255,255,0.35)" />
        ))}
      </svg>
      <div style={{ position: "absolute", left: 0, top: 250, width: 360, height: 40, borderRadius: 8, background: "#8A5E36" }} />
      <div style={{ position: "absolute", left: 10, top: 290, width: 340, height: 90, background: "#A87444" }} />
      <div style={{ position: "absolute", left: 30, top: 150, width: 300, height: 100, display: "flex", alignItems: "flex-end", justifyContent: "space-around" }}>
        {goods === "fruit"
          ? [0, 1, 2, 3, 4].map((i) => <div key={i} style={{ width: 52, height: 52, borderRadius: "50%", background: ["#FF7A59", "#FFB347", "#9BD35A", "#FF7A59", "#FFD166"][i], boxShadow: "inset -6px -6px 0 rgba(0,0,0,0.15)" }} />)
          : goods === "grain"
            ? [0, 1].map((i) => <GrainPile key={i} w={130} h={80} />)
            : goods === "cloth"
              ? [0, 1, 2].map((i) => <div key={i} style={{ width: 80, height: 60 + i * 15, borderRadius: 8, background: ["#7EC4CF", "#F4A261", "#B9A7F5"][i] }} />)
              : [0, 1, 2].map((i) => <div key={i} style={{ width: 70, height: 90, borderRadius: "40% 40% 30% 30%", background: ["#C8693A", "#D98B4F", "#B5653A"][i] }} />)}
      </div>
    </div>
  );
};

const House: React.FC<{ x: number; y: number; w: number; h: number; color: string; dome?: boolean; quiet?: boolean }> = ({ x, y, w, h, color, dome, quiet }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h }}>
    {dome ? <div style={{ position: "absolute", left: w * 0.15, top: -w * 0.35, width: w * 0.7, height: w * 0.7, borderRadius: "50% 50% 0 0", background: color, filter: "brightness(0.92)" }} /> : null}
    <div style={{ position: "absolute", inset: 0, background: color, borderRadius: 10, boxShadow: "inset -14px 0 0 rgba(0,0,0,0.08)" }} />
    <div style={{ position: "absolute", left: w / 2 - 28, bottom: 0, width: 56, height: 90, borderRadius: "28px 28px 0 0", background: quiet ? "#5A4636" : "#8A5E36" }} />
    {h > 180 ? <div style={{ position: "absolute", left: 24, top: 36, width: 40, height: 46, borderRadius: "20px 20px 0 0", background: quiet ? "#4A3A2E" : "#FFE7A6" }} /> : null}
  </div>
);

const Tree: React.FC<{ x: number; y: number; s?: number; seed: string }> = ({ x, y, s = 1, seed }) => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame / 25 + random(seed) * 6) * 2.5;
  return (
    <div style={{ position: "absolute", left: x, top: y, scale: `${s}`, transformOrigin: "50% 100%", rotate: `${sway}deg` }}>
      <div style={{ position: "absolute", left: 70, top: 150, width: 40, height: 170, background: "#7A5232", borderRadius: 10 }} />
      <div style={{ position: "absolute", left: 0, top: 30, width: 180, height: 160, borderRadius: "50%", background: colors.leafDark }} />
      <div style={{ position: "absolute", left: 20, top: 0, width: 140, height: 130, borderRadius: "50%", background: colors.leaf }} />
      <div style={{ position: "absolute", left: 50, top: 20, width: 50, height: 40, borderRadius: "50%", background: "rgba(255,255,255,0.25)" }} />
    </div>
  );
};

// ---------- Negeri Madyan ----------

export const MadyanScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: `linear-gradient(${colors.sky}, #DDF1F8 65%)` }} />
      <Sun x={1600} y={180} r={80} />
      <Clouds />
      {/* bukit */}
      <div style={{ position: "absolute", left: -200, top: 560, width: 1400, height: 600, borderRadius: "50%", background: "#E8C98A" }} />
      <div style={{ position: "absolute", left: 800, top: 600, width: 1500, height: 600, borderRadius: "50%", background: "#E0BB78" }} />
      {/* rumah-rumah */}
      <House x={620} y={470} w={200} h={200} color="#F1DDB5" dome />
      <House x={850} y={430} w={240} h={240} color="#EBCFA0" />
      <House x={1120} y={480} w={180} h={190} color="#F4E2C0" />
      <House x={1330} y={440} w={230} h={230} color="#E9C995" dome />
      <Tree x={480} y={380} seed="m1" />
      <Tree x={1560} y={360} s={1.1} seed="m2" />
      <div style={{ position: "absolute", left: 0, top: 670, width: 1920, height: 410, background: "#F2D79C" }} />
      {/* jalan pasar */}
      <div style={{ position: "absolute", left: 700, top: 760, width: 700, height: 40, borderRadius: 20, background: "#E3C07E" }} />
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ position: "absolute", left: 600 + i * 380 + ((frame * 2.2) % 1920) - 900, top: 140 + i * 40 }}>
          <Bird size={70} flap={Math.sin(frame / 4 + i)} />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ---------- Pasar (siang / senja) ----------

export const MarketScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const dusk = scene.visual === "marketDusk";
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: dusk ? "linear-gradient(#F4A06B, #8E5B8C 75%)" : "linear-gradient(#BFE6F7, #FFF2D6 70%)" }} />
      {dusk ? <Sun x={1500} y={520} r={120} color="#FFB070" /> : <Sun x={1650} y={170} r={70} />}
      <div style={{ position: "absolute", left: 0, top: 640, width: 1920, height: 440, background: dusk ? "#B98A6A" : "#EED29C" }} />
      <Stall x={500} y={300} color="#E76F51" goods="fruit" dusk={dusk} />
      <Stall x={900} y={330} color="#2A9D8F" goods="grain" dusk={dusk} />
      <Stall x={1300} y={300} color="#E9C46A" goods="cloth" dusk={dusk} />
      {/* timbangan kecil di depan lapak gandum */}
      <Scale x={1080} y={690} tilt={dusk ? 9 : Math.sin(frame / 20) * 3} size={0.42} leftLoad={<Weight w={80} />} rightLoad={<GrainPile w={120} h={60} />} />
      {/* koin berkilau di meja */}
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ position: "absolute", left: 1400 + i * 50, top: 540 - i * 8, opacity: 0.8 + 0.2 * Math.sin(frame / 8 + i) }}>
          <Coin size={50} />
        </div>
      ))}
      {dusk ? <Stars count={14} seed="mk" /> : <Twinkle seed="mk" n={6} top={150} height={200} color="#FFFFFF" />}
    </AbsoluteFill>
  );
};

// ---------- Aikah: negeri yang banyak pepohonan ----------

export const AikahScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#BFE9D6, #EAF7E6 70%)" }} />
      <Sun x={1550} y={160} r={70} />
      <LightRays color="rgba(255,255,220,0.35)" />
      {new Array(9).fill(0).map((_, i) => (
        <Tree key={i} x={420 + i * 170 + (i % 2) * 30} y={300 + (i % 3) * 60} s={1.1 + (i % 3) * 0.2} seed={`ak${i}`} />
      ))}
      <div style={{ position: "absolute", left: 0, top: 760, width: 1920, height: 320, background: "#8CCB7A" }} />
      {/* daun berguguran pelan */}
      {new Array(10).fill(0).map((_, i) => {
        const t = ((frame * 0.8 + i * 30) % 300) / 300;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 500 + random(`lf${i}`) * 1300 + Math.sin(frame / 15 + i) * 30,
              top: 150 + t * 700,
              width: 26,
              height: 14,
              borderRadius: "50%",
              background: i % 2 ? colors.leaf : "#B7D96A",
              rotate: `${frame * 2 + i * 40}deg`,
              opacity: Math.sin(t * Math.PI),
            }}
          />
        );
      })}
      {[0, 1].map((i) => (
        <div key={i} style={{ position: "absolute", left: ((frame * 2.5 + i * 700) % 1600) + 300, top: 180 + i * 60 }}>
          <Bird size={60} flap={Math.sin(frame / 4 + i)} />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ---------- Timbangan curang / jujur ----------

export const ScaleScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fair = scene.visual === "scaleFair";
  const settle = spring({ frame: frame - 10, fps, config: { damping: 6, stiffness: 40 } });
  const tilt = fair ? interpolate(settle, [0, 1], [14, 0]) : interpolate(settle, [0, 1], [0, -16]);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: fair ? "radial-gradient(circle at 60% 40%, #FFFBEA, #F6E3B4 70%)" : "linear-gradient(#E9DCCB, #CDB79E 75%)" }} />
      {fair ? <LightRays color="rgba(255,240,190,0.4)" /> : null}
      <div style={{ position: "absolute", left: 0, top: 860, width: 1920, height: 220, background: fair ? "#E8CF9A" : "#B49A7E" }} />
      <Scale
        x={1130}
        y={330}
        tilt={tilt}
        leftLoad={fair ? <Weight w={110} label="1" /> : <Weight w={80} label="1" color="#7D8790" />}
        rightLoad={<GrainPile w={fair ? 180 : 130} h={fair ? 90 : 60} />}
      />
      {fair ? (
        <>
          <Twinkle seed="sf" n={14} top={150} height={600} left={700} width={900} />
          <div style={{ position: "absolute", left: 1080, top: 120, width: 100, height: 100, borderRadius: "50%", background: "#4CAF6A", color: "#fff", fontSize: 70, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", scale: `${spring({ frame: frame - 40, fps, config: { damping: 10 } })}` }}>
            ✓
          </div>
        </>
      ) : (
        <>
          {/* tanda tanya: batu timbangannya lebih ringan */}
          <div style={{ position: "absolute", left: 760, top: 150 + Math.sin(frame / 10) * 8, fontSize: 120, fontWeight: 900, color: "#C0392B", opacity: interpolate(frame, [30, 45], [0, 1], clamp) }}>?</div>
          <div style={{ position: "absolute", left: 1460, top: 170 + Math.cos(frame / 10) * 8, fontSize: 90, fontWeight: 900, color: "#C0392B", opacity: interpolate(frame, [40, 55], [0, 1], clamp) }}>!</div>
        </>
      )}
    </AbsoluteFill>
  );
};

// ---------- Takaran gandum ----------

export const MeasureScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const fair = scene.visual === "measureFair";
  const fill = fair ? interpolate(frame, [0, 60], [0.2, 1], clamp) : interpolate(frame, [0, 60], [0.2, 0.62], clamp);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: fair ? "linear-gradient(#FFF6DD, #F3DDA8 75%)" : "linear-gradient(#E9DCCB, #D5C0A4 75%)" }} />
      <div style={{ position: "absolute", left: 0, top: 760, width: 1920, height: 320, background: "#A87444" }} />
      <div style={{ position: "absolute", left: 0, top: 740, width: 1920, height: 30, background: "#8A5E36" }} />
      {/* karung gandum */}
      <div style={{ position: "absolute", left: 560, top: 470, width: 260, height: 290, borderRadius: "40% 40% 20% 20%", background: "#D8C3A0", border: "6px solid #B39A72" }}>
        <div style={{ position: "absolute", left: 30, top: -40 }}>
          <GrainPile w={200} h={80} />
        </div>
      </div>
      {/* butir gandum jatuh ke takaran */}
      {frame < 70
        ? new Array(18).fill(0).map((_, i) => {
            const t = ((frame * 3 + i * 9) % 60) / 60;
            return <div key={i} style={{ position: "absolute", left: 1100 + random(`g${i}`) * 140, top: 220 + t * 300, width: 12, height: 8, borderRadius: "50%", background: "#E0B04E" }} />;
          })
        : null}
      <Measure x={1030} y={480} fill={fill} heap={fair && frame > 60} />
      {fair ? <Twinkle seed="mf" n={10} top={300} height={300} left={950} width={500} /> : (
        <div style={{ position: "absolute", left: 1370, top: 520, fontSize: 64, fontWeight: 900, color: "#C0392B", opacity: interpolate(frame, [60, 75], [0, 1], clamp) }}>
          ← kurang
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Koin ----------

export const CoinsScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#FBE9C8, #EBCB91 75%)" }} />
      <div style={{ position: "absolute", left: 0, top: 800, width: 1920, height: 280, background: "#A87444" }} />
      {/* kantong kain berisi koin */}
      <div style={{ position: "absolute", left: 1000, top: 560, width: 300, height: 250, borderRadius: "45% 45% 30% 30%", background: "#7B5EA7" }}>
        <div style={{ position: "absolute", left: 110, top: -30, width: 80, height: 50, borderRadius: 20, background: "#5E4585" }} />
      </div>
      {new Array(12).fill(0).map((_, i) => {
        const t = ((frame * 1.5 + i * 15) % 90) / 90;
        return (
          <div key={i} style={{ position: "absolute", left: 700 + random(`c${i}`) * 900, top: 100 + t * 650, rotate: `${frame * 6 + i * 30}deg`, opacity: Math.sin(t * Math.PI) }}>
            <Coin size={56} />
          </div>
        );
      })}
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} style={{ position: "absolute", left: 700 + i * 50, top: 760 - i * 14 }}>
          <Coin size={70} />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ---------- Pintu bercahaya (tobat / tawakal) ----------

export const DoorLightScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const open = interpolate(frame, [10, 60], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#2F3A6B, #6C5B9E 70%)" }} />
      <Stars count={40} seed="dl" />
      <div style={{ position: "absolute", left: 0, top: 820, width: 1920, height: 260, background: "#4A3F6B" }} />
      {/* bingkai pintu */}
      <div style={{ position: "absolute", left: 960, top: 260, width: 360, height: 560, borderRadius: "180px 180px 0 0", background: "#8A5E36", padding: 20 }}>
        <div style={{ position: "absolute", left: 20, top: 20, width: 320, height: 540, borderRadius: "160px 160px 0 0", background: "radial-gradient(circle at 50% 40%, #FFFBE0, #FFD978 70%)", opacity: open, boxShadow: `0 0 ${120 * open}px ${50 * open}px rgba(255,220,130,0.6)` }} />
        {/* daun pintu terbuka */}
        <div style={{ position: "absolute", left: 20, top: 20, width: 160, height: 540, borderRadius: "160px 0 0 0", background: "#B07A44", transformOrigin: "0 0", scale: `${1 - open * 0.85} 1` }} />
        <div style={{ position: "absolute", left: 180, top: 20, width: 160, height: 540, borderRadius: "0 160px 0 0", background: "#B07A44", transformOrigin: "100% 0", scale: `${1 - open * 0.85} 1` }} />
      </div>
      <LightRays color={`rgba(255,235,170,${0.3 * open})`} />
      <Twinkle seed="dl" n={14} top={200} height={600} left={820} width={640} color="#FFF4C2" />
    </AbsoluteFill>
  );
};

// ---------- Awan menggantung (ancaman / "kelak kamu akan tahu") ----------

export const SkyCloudScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#7C8BA6, #C9C3B4 75%)" }} />
      {new Array(6).fill(0).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: 380 + i * 260 + Math.sin(frame / 40 + i) * 20, top: 120 + (i % 2) * 70, width: 420, height: 170, borderRadius: 100, background: i % 2 ? "#8C95A8" : "#A3A9B8" }} />
      ))}
      <div style={{ position: "absolute", left: 0, top: 760, width: 1920, height: 320, background: "#B79F7A" }} />
      <House x={700} y={560} w={200} h={200} color="#D9C29A" />
      <House x={950} y={540} w={240} h={220} color="#CFB58A" dome />
      <House x={1240} y={570} w={180} h={190} color="#DCC7A2" />
    </AbsoluteFill>
  );
};

// ---------- Gemuruh & gempa (tanpa jasad) ----------

export const QuakeScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const shake = (k: number) => Math.sin(frame * 1.3 + k) * 6 * interpolate(frame, [0, 20, 90, 120], [0, 1, 1, 0.3], clamp);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#5A5F78, #A89A86 75%)" }} />
      {/* gelombang suara menggelegar */}
      {[0, 1, 2, 3].map((i) => {
        const t = ((frame + i * 20) % 80) / 80;
        return (
          <div key={i} style={{ position: "absolute", left: 1100 - t * 600, top: 250 - t * 300, width: t * 1200, height: t * 600, borderRadius: "50%", border: "6px solid rgba(255,255,255,0.5)", opacity: 1 - t }} />
        );
      })}
      <div style={{ position: "absolute", left: 0, top: 760 + shake(1), width: 1920, height: 320, background: "#8E7A60" }} />
      <div style={{ position: "absolute", left: shake(2) }}>
        <House x={640} y={560} w={200} h={200} color="#CDB48C" />
        <House x={900} y={530} w={240} h={230} color="#C4A87C" dome />
        <House x={1200} y={570} w={190} h={190} color="#D1BA94" />
      </div>
      {/* debu */}
      {new Array(12).fill(0).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: 600 + random(`d${i}`) * 900, top: 720 - ((frame * 2 + i * 10) % 120), width: 60, height: 60, borderRadius: "50%", background: "rgba(220,200,170,0.5)" }} />
      ))}
    </AbsoluteFill>
  );
};

// ---------- Kota yang sepi ----------

export const CityQuietScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#C9B9A2, #E6D7BF 75%)" }} />
      <div style={{ position: "absolute", left: 0, top: 740, width: 1920, height: 340, background: "#CDB592" }} />
      <House x={640} y={540} w={200} h={200} color="#BFA885" quiet />
      <House x={900} y={510} w={240} h={230} color="#B89E78" dome quiet />
      <House x={1200} y={550} w={190} h={190} color="#C4AE8C" quiet />
      {/* lapak roboh & timbangan tergeletak */}
      <div style={{ position: "absolute", left: 1450, top: 760, width: 220, height: 20, background: "#7A5232", rotate: "12deg" }} />
      {/* angin berdebu pelan */}
      {new Array(8).fill(0).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: ((frame * 4 + i * 260) % 1700) + 300, top: 600 + (i % 4) * 50, width: 140, height: 6, borderRadius: 3, background: "rgba(255,255,255,0.5)" }} />
      ))}
      {/* tumbleweed */}
      <div style={{ position: "absolute", left: 500 + ((frame * 3) % 1300), top: 780, width: 60, height: 60, borderRadius: "50%", border: "6px dotted #9C7E55", rotate: `${frame * 6}deg` }} />
    </AbsoluteFill>
  );
};

// ---------- Berbagi kue dengan adil ----------

export const ShareCakeScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const split = spring({ frame: frame - 20, fps, config: { damping: 12 } });
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#FFE8EF, #FFF6E6 70%)" }} />
      <div style={{ position: "absolute", left: 500, top: 700, width: 1300, height: 50, borderRadius: 25, background: "#D9A066" }} />
      {/* piring */}
      {[0, 1].map((i) => (
        <div key={i} style={{ position: "absolute", left: 1150 + (i ? 1 : -1) * (40 + split * 180) - 160, top: 600, width: 320, height: 90, borderRadius: "50%", background: "#FFFFFF", border: "6px solid #E6D9F0" }} />
      ))}
      {/* dua potong kue sama besar */}
      {[0, 1].map((i) => (
        <div key={i} style={{ position: "absolute", left: 1150 + (i ? 1 : -1) * (split * 180) - (i ? 0 : 200), top: 470, width: 200, height: 150, borderRadius: i ? "0 60px 20px 0" : "60px 0 0 20px", background: "#F4C27A", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: 40, background: "#FF8FB1" }} />
          <div style={{ position: "absolute", left: 0, top: 80, width: "100%", height: 16, background: "#FFE0B0" }} />
        </div>
      ))}
      <div style={{ position: "absolute", left: 1090, top: 300, fontSize: 110, fontWeight: 900, color: "#4CAF6A", opacity: interpolate(frame, [50, 65], [0, 1], clamp) }}>=</div>
      <Twinkle seed="ck" n={10} top={250} height={350} left={800} width={700} color={colors.pink} />
    </AbsoluteFill>
  );
};

// Ilustrasi kecil untuk intro (introHook art "scale")
export const ScaleArt: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 700, height: 600 }}>
      <Scale x={350} y={120} tilt={Math.sin(frame / 18) * 10} size={0.95} leftLoad={<Weight w={90} />} rightLoad={<GrainPile w={140} h={70} />} />
    </div>
  );
};
