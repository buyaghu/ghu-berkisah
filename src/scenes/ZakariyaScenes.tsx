import React from "react";
import { AbsoluteFill, interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Clouds, LightRays, Moon, Stars, Sun } from "../components/nature";
import { Bird } from "../components/objects";
import { colors } from "../theme";
import { clamp, type SceneProps } from "./common";

// Kisah Nabi Zakariya (QS. Ali 'Imran: 37–41, Maryam: 2–15, Al-Anbiya': 89–90; HR. Muslim 2379).
// Adab (CLAUDE.md): Nabi Zakariya, Maryam, malaikat, istri beliau, Yahya, dan manusia lain TIDAK digambar
// (tanpa wajah, tubuh, siluet, bayangan, tangan). Yang digambar hanya mihrab kosong, lampu, cahaya, wadah rezeki
// tertutup, bengkel kayu (papan & perkakas), langit malam, pagi & petang, dan gulungan kitab.
// Tanpa zoom/geser kamera: yang bergerak hanya ornamen (nyala lampu, kilau, bintang, serbuk kayu, burung).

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

// Lampu gantung dengan nyala api kecil
const HangingLamp: React.FC<{ x: number; y: number; glow?: number; chain?: number }> = ({ x, y, glow = 1, chain = 160 }) => {
  const frame = useCurrentFrame();
  const flick = 0.85 + 0.15 * Math.sin(frame / 4) * Math.sin(frame / 7);
  const sway = Math.sin(frame / 30) * 2;
  return (
    <div style={{ position: "absolute", left: x - 60, top: y - chain, transformOrigin: "60px 0px", rotate: `${sway}deg` }}>
      <div style={{ position: "absolute", left: 58, top: 0, width: 4, height: chain, background: "#B08A4A" }} />
      <div
        style={{
          position: "absolute",
          left: -60,
          top: chain - 40,
          width: 240,
          height: 240,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(255,215,120,${0.55 * glow * flick}), transparent 65%)`,
        }}
      />
      <svg width={120} height={130} viewBox="0 0 120 130" style={{ position: "absolute", left: 0, top: chain }}>
        <path d="M20 20 L100 20 L88 70 Q60 92 32 70 Z" fill="#D9A441" stroke="#8A5E1E" strokeWidth={4} />
        <path d="M30 30 L90 30 L82 62 Q60 78 38 62 Z" fill="#FFE7A6" opacity={0.85 * flick} />
        <rect x={50} y={4} width={20} height={18} rx={4} fill="#8A5E1E" />
        <ellipse cx={60} cy={48} rx={9 * flick} ry={16 * flick} fill="#FFB43C" />
        <ellipse cx={60} cy={52} rx={4} ry={8} fill="#FFF3C0" />
        <path d="M44 86 L76 86 L60 118 Z" fill="#B08A4A" />
      </svg>
    </div>
  );
};

// Mihrab: lengkung ruang ibadah (kosong)
const MihrabArch: React.FC<{ night?: boolean; glow?: number }> = ({ night = false, glow = 0 }) => (
  <svg width={760} height={820} viewBox="0 0 760 820" style={{ position: "absolute", left: 760, top: 160 }}>
    <defs>
      <linearGradient id="mihrab-in" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={night ? "#2E3A6E" : "#F6E7C8"} />
        <stop offset="1" stopColor={night ? "#1E2650" : "#E8CFA0"} />
      </linearGradient>
    </defs>
    <path d="M40 820 L40 330 Q40 40 380 20 Q720 40 720 330 L720 820 Z" fill={night ? "#5A4A7A" : "#C9A26A"} />
    <path d="M100 820 L100 340 Q100 100 380 80 Q660 100 660 340 L660 820 Z" fill="url(#mihrab-in)" />
    <path
      d="M100 820 L100 340 Q100 100 380 80 Q660 100 660 340 L660 820 Z"
      fill="none"
      stroke={night ? "#C9B6FF" : "#FFF4D6"}
      strokeWidth={6}
      opacity={0.6 + glow * 0.4}
    />
    {/* pola bintang segi delapan di puncak */}
    <g transform="translate(380 200)" fill={night ? "#E8DCA8" : "#B8873E"} opacity={0.8}>
      <rect x={-30} y={-30} width={60} height={60} />
      <rect x={-30} y={-30} width={60} height={60} transform="rotate(45)" />
    </g>
    {/* lantai & tikar */}
    <rect x={100} y={740} width={560} height={80} fill={night ? "#3A2E5A" : "#B9854A"} />
    <rect x={250} y={700} width={260} height={60} rx={8} fill={night ? "#7A3E5A" : "#A8433E"} />
    <rect x={270} y={712} width={220} height={36} rx={4} fill="none" stroke="#F3D27A" strokeWidth={4} />
  </svg>
);

// Wadah rezeki tertutup yang bercahaya (Al-Qur'an hanya menyebut "rezeki")
const RizqBowl: React.FC<{ x: number; y: number; appear: number }> = ({ x, y, appear }) => {
  const frame = useCurrentFrame();
  const pulse = 0.7 + 0.3 * Math.sin(frame / 10);
  return (
    <div style={{ position: "absolute", left: x, top: y, scale: `${appear}`, opacity: appear }}>
      <div style={{ position: "absolute", left: -80, top: -90, width: 360, height: 300, borderRadius: "50%", background: `radial-gradient(circle, rgba(255,230,150,${0.6 * pulse}), transparent 65%)` }} />
      <svg width={200} height={150} viewBox="0 0 200 150">
        <path d="M20 80 Q100 160 180 80 Z" fill="#C98B3E" />
        <rect x={10} y={72} width={180} height={14} rx={7} fill="#E3A957" />
        <path d="M30 74 Q100 0 170 74 Z" fill="#F3D27A" />
        <circle cx={100} cy={24} r={10} fill="#C98B3E" />
        <path d="M60 60 Q100 30 140 60" stroke="#FFF7DD" strokeWidth={6} fill="none" opacity={0.7} />
      </svg>
    </div>
  );
};

// ---------- Mihrab (siang / rezeki / malam / cahaya kabar gembira) ----------

export const MihrabScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const v = scene.visual;
  const night = v === "mihrabNight";
  const light = v === "mihrabLight";
  const rezeki = v === "mihrabRezeki";
  const appear = rezeki ? spring({ frame: frame - 15, fps, config: { damping: 12 } }) : 0;
  const bg = night
    ? `linear-gradient(${colors.night}, #2B2F63 70%)`
    : light
      ? "radial-gradient(circle at 60% 30%, #FFF8E0, #F5DDA8 60%, #D8B276)"
      : "linear-gradient(#F3E3C3, #E2C696 70%)";
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: bg }} />
      {night ? <Stars count={50} seed="mh" /> : null}
      {/* dinding bata halus */}
      {!night
        ? new Array(6).fill(0).map((_, r) =>
            new Array(10).fill(0).map((__, c) => (
              <div
                key={`${r}-${c}`}
                style={{
                  position: "absolute",
                  left: c * 200 + (r % 2) * 100 - 50,
                  top: 120 + r * 120,
                  width: 190,
                  height: 110,
                  borderRadius: 8,
                  background: "rgba(255,255,255,0.12)",
                }}
              />
            )),
          )
        : null}
      <MihrabArch night={night} glow={light ? 1 : 0} />
      {light ? <LightRays color="rgba(255,245,200,0.45)" /> : null}
      <HangingLamp x={1140} y={330} glow={night ? 1.3 : 1} />
      {rezeki ? <RizqBowl x={1040} y={720} appear={appear} /> : null}
      {light || rezeki ? <Twinkle seed={`mh${v}`} n={12} top={200} height={600} left={820} width={640} color={light ? "#FFFFFF" : colors.gold} /> : null}
      {night ? (
        // doa yang lembut naik ke langit: titik-titik cahaya kecil
        new Array(8).fill(0).map((_, i) => {
          const t = ((frame + i * 22) % 176) / 176;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: 1110 + Math.sin(frame / 18 + i) * 60 + (i - 4) * 18,
                top: 820 - t * 700,
                width: 14,
                height: 14,
                borderRadius: "50%",
                background: "#FFF2B8",
                boxShadow: "0 0 18px 6px rgba(255,230,150,0.7)",
                opacity: Math.sin(t * Math.PI),
              }}
            />
          );
        })
      ) : null}
    </AbsoluteFill>
  );
};

// ---------- Bengkel kayu (HR. Muslim 2379) ----------

export const WorkshopScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#F7E4C0, #EBC992 75%)" }} />
      {/* jendela dengan matahari */}
      <div style={{ position: "absolute", left: 1380, top: 140, width: 300, height: 260, borderRadius: "150px 150px 10px 10px", background: "linear-gradient(#A9D8F0, #DFF3FA)", border: "14px solid #8A5E36", overflow: "hidden" }}>
        <Sun x={150} y={120} r={50} />
      </div>
      {/* rak papan */}
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ position: "absolute", left: 560 + i * 40, top: 260 + i * 34, width: 540, height: 30, borderRadius: 6, background: ["#C58A4E", "#B57A40", "#D39A5C"][i], boxShadow: "0 4px 0 rgba(0,0,0,0.15)" }} />
      ))}
      {/* meja kerja */}
      <div style={{ position: "absolute", left: 520, top: 640, width: 1200, height: 50, borderRadius: 10, background: "#8A5E36" }} />
      <div style={{ position: "absolute", left: 580, top: 690, width: 40, height: 260, background: "#6E4A2A" }} />
      <div style={{ position: "absolute", left: 1620, top: 690, width: 40, height: 260, background: "#6E4A2A" }} />
      <div style={{ position: "absolute", left: 0, top: 950, width: 1920, height: 130, background: "#C9A26A" }} />
      {/* papan di atas meja + gergaji & palu (tanpa tangan) */}
      <div style={{ position: "absolute", left: 700, top: 590, width: 560, height: 50, borderRadius: 6, background: "#E0AE6E" }} />
      <svg width={360} height={120} viewBox="0 0 360 120" style={{ position: "absolute", left: 1240, top: 520, rotate: "-8deg" }}>
        <path d="M10 70 L250 40 L250 90 L10 90 Z" fill="#C9D3DD" />
        {new Array(16).fill(0).map((_, i) => (
          <path key={i} d={`M${14 + i * 15} 90 L${21 + i * 15} 102 L${28 + i * 15} 90 Z`} fill="#9AA6B2" />
        ))}
        <rect x={250} y={30} width={90} height={70} rx={22} fill="#A0522D" />
        <rect x={278} y={50} width={40} height={30} rx={12} fill="#EBC992" />
      </svg>
      <svg width={220} height={120} viewBox="0 0 220 120" style={{ position: "absolute", left: 560, top: 520 }}>
        <rect x={20} y={70} width={170} height={20} rx={8} fill="#A0522D" />
        <rect x={150} y={30} width={50} height={90} rx={8} fill="#5B6670" />
      </svg>
      {/* serbuk kayu beterbangan */}
      {new Array(14).fill(0).map((_, i) => {
        const t = ((frame * 1.2 + i * 17) % 90) / 90;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 960 + random(`ws${i}`) * 300 + t * 60,
              top: 600 - t * 140 + Math.sin(frame / 8 + i) * 10,
              width: 10,
              height: 6,
              borderRadius: 3,
              background: "#F3D3A0",
              opacity: 1 - t,
            }}
          />
        );
      })}
      <Twinkle seed="ws" n={6} top={160} height={300} left={600} width={700} />
    </AbsoluteFill>
  );
};

// ---------- Langit malam & lampu (berdoa, takjub) ----------

export const StarsLampScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: `linear-gradient(${colors.night}, #3F4A8A 75%)` }} />
      <Stars count={90} seed="sl" />
      <Moon x={1600} y={190} r={80} />
      {/* bukit & rumah ibadah kecil di kejauhan */}
      <svg width={1920} height={360} viewBox="0 0 1920 360" style={{ position: "absolute", left: 0, top: 720 }}>
        <path d="M0 120 Q400 20 800 110 T1920 90 L1920 360 L0 360 Z" fill="#26305E" />
        <path d="M0 200 Q500 120 1000 190 T1920 170 L1920 360 L0 360 Z" fill="#1C2448" />
      </svg>
      <div style={{ position: "absolute", left: 1040, top: 640 }}>
        <div style={{ position: "absolute", left: 0, top: 60, width: 240, height: 140, background: "#3A3F6E" }} />
        <div style={{ position: "absolute", left: 40, top: -20, width: 160, height: 100, borderRadius: "80px 80px 0 0", background: "#4A4F80" }} />
        <div style={{ position: "absolute", left: 95, top: 110, width: 50, height: 70, borderRadius: "25px 25px 0 0", background: "#FFE08A", boxShadow: `0 0 ${40 + 10 * Math.sin(frame / 8)}px 14px rgba(255,220,120,0.6)` }} />
      </div>
      {/* bintang jatuh pelan */}
      {[0, 1].map((i) => {
        const t = ((frame + i * 90) % 180) / 180;
        return (
          <div key={i} style={{ position: "absolute", left: 600 + i * 500 + t * 300, top: 120 + i * 60 + t * 160, width: 120, height: 4, borderRadius: 2, background: "linear-gradient(90deg, transparent, #FFF6D5)", rotate: "28deg", opacity: Math.sin(t * Math.PI) }} />
        );
      })}
      <Twinkle seed="sl2" n={10} top={80} height={420} />
    </AbsoluteFill>
  );
};

// ---------- Nama "Yahya" sebagai kartu bintang (nama pilihan Allah) ----------

export const NameStarScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: frame - 10, fps, config: { damping: 10 } });
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(circle at 60% 45%, #FFF8E0, #CDEBF0 55%, #8FC9D4)" }} />
      <LightRays color="rgba(255,255,255,0.35)" />
      <div style={{ position: "absolute", left: 830, top: 260, width: 640, height: 480, display: "flex", alignItems: "center", justifyContent: "center", scale: `${pop}` }}>
        <svg width={520} height={520} viewBox="-100 -100 200 200" style={{ position: "absolute", rotate: `${frame * 0.3}deg` }}>
          <g fill="#F3D27A" opacity={0.9}>
            <rect x={-62} y={-62} width={124} height={124} rx={10} />
            <rect x={-62} y={-62} width={124} height={124} rx={10} transform="rotate(45)" />
          </g>
        </svg>
        <div style={{ position: "relative", fontFamily: "Fredoka", fontWeight: 700, fontSize: 120, color: "#2F7F86", textShadow: "0 4px 0 #FFFFFF" }}>Yahya</div>
      </div>
      <Twinkle seed="ns" n={16} top={140} height={700} left={700} width={900} color="#FFFFFF" />
    </AbsoluteFill>
  );
};

// ---------- Tiga malam (tanda dari Allah) ----------

export const ThreeNightsScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: `linear-gradient(${colors.night}, #34407A 75%)` }} />
      <Stars count={70} seed="tn" />
      {[0, 1, 2].map((i) => {
        const s = spring({ frame: frame - 15 - i * 30, fps, config: { damping: 12 } });
        return (
          <div key={i} style={{ position: "absolute", left: 640 + i * 360, top: 300, width: 260, height: 300, scale: `${s}`, opacity: s }}>
            <Moon x={130} y={110} r={90} />
            <div style={{ position: "absolute", top: 230, width: 260, textAlign: "center", fontFamily: "Fredoka", fontWeight: 700, fontSize: 64, color: "#FFF3C4" }}>{i + 1}</div>
          </div>
        );
      })}
      {/* simbol "diam": gelembung bicara yang tertutup titik-titik */}
      <svg width={220} height={160} viewBox="0 0 220 160" style={{ position: "absolute", left: 1000, top: 700, opacity: interpolate(frame, [100, 130], [0, 1], clamp) }}>
        <path d="M20 20 H200 V110 H90 L50 150 V110 H20 Z" fill="#FFFFFF" opacity={0.9} />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={70 + i * 40} cy={65} r={10} fill="#34407A" opacity={0.4 + 0.6 * Math.abs(Math.sin(frame / 12 + i))} />
        ))}
      </svg>
      <Twinkle seed="tn2" n={8} top={80} height={200} />
    </AbsoluteFill>
  );
};

// ---------- Pagi & petang (bertasbih) ----------

export const DawnDuskScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      {/* kiri pagi, kanan petang */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1160, height: 1080, background: "linear-gradient(#9ED8F2, #FFF0C8 75%)" }} />
      <div style={{ position: "absolute", left: 1160, top: 0, width: 760, height: 1080, background: "linear-gradient(#5A4A8A, #F49A6A 70%)" }} />
      <Sun x={760} y={360} r={90} />
      <Sun x={1560} y={560} r={80} color="#FF9F5A" />
      <Clouds count={3} speed={0.3} seed="dd" maxY={220} />
      <svg width={1920} height={320} viewBox="0 0 1920 320" style={{ position: "absolute", left: 0, top: 760 }}>
        <path d="M0 100 Q500 10 1160 90 L1160 320 L0 320 Z" fill="#8CC56A" />
        <path d="M1160 90 Q1500 30 1920 80 L1920 320 L1160 320 Z" fill="#6A4A6A" />
      </svg>
      {new Array(5).fill(0).map((_, i) => {
        const t = ((frame * 0.9 + i * 50) % 260) / 260;
        return (
          <div key={i} style={{ position: "absolute", left: 500 + t * 1300, top: 220 + i * 50 + Math.sin(frame / 10 + i) * 14 }}>
            <Bird size={60} flap={Math.sin(frame / 3 + i)} color={i % 2 ? "#5B6670" : "#3A3F4A"} />
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 600, top: 120, fontFamily: "Amiri", fontSize: 90, color: "#2F7F86", opacity: 0.85 }}>سُبْحَانَ اللّٰهِ</div>
      <Twinkle seed="dd2" n={10} top={100} height={500} />
    </AbsoluteFill>
  );
};

// ---------- Gulungan kitab bercahaya (Yahya mengambil Kitab dengan sungguh-sungguh) ----------

export const ScrollLightScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const open = interpolate(frame, [10, 70], [0.1, 1], clamp);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(circle at 60% 50%, #FFF6DA, #E7D3A6 60%, #BFA06A)" }} />
      <LightRays color="rgba(255,250,220,0.4)" />
      <div style={{ position: "absolute", left: 1130 - 300 * open, top: 330, width: 600 * open, height: 360, background: "#FFF8E6", borderTop: "6px solid #D9B77A", borderBottom: "6px solid #D9B77A" }}>
        {new Array(6).fill(0).map((_, i) => (
          <div key={i} style={{ position: "absolute", left: 40, right: 40, top: 50 + i * 48, height: 10, borderRadius: 5, background: "#C9B48A", opacity: open > 0.6 ? 0.7 : 0 }} />
        ))}
      </div>
      {[-1, 1].map((d) => (
        <div key={d} style={{ position: "absolute", left: 1130 + d * 300 * open - 30, top: 300, width: 60, height: 420, borderRadius: 30, background: "linear-gradient(90deg, #A0703A, #D9A45E, #A0703A)" }} />
      ))}
      <Twinkle seed="sc" n={14} top={220} height={560} left={720} width={820} />
    </AbsoluteFill>
  );
};
