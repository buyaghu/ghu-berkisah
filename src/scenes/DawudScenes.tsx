import React from "react";
import { AbsoluteFill, interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Clouds, LightRays, Sun } from "../components/nature";
import { Banner, Bird, Footprint, Mountain, Palace } from "../components/objects";
import { colors } from "../theme";
import { clamp, type SceneProps } from "./common";

// Kisah Nabi Dawud & Jalut (QS. Al-Baqarah: 246–251, Saba': 10–11, Shad: 18–19, Al-Anbiya': 79–80).
// Adab (CLAUDE.md): Nabi Dawud, Thalut, pasukan, Jalut, dan manusia lain TIDAK digambar (tanpa wajah,
// tubuh, siluet, bayangan, tangan). Pasukan hanya berupa panji-panji, debu, dan jejak kaki.
// Tanpa zoom/geser kamera: yang bergerak hanya ornamen (panji, air, burung, kilau, percikan).

// ---------- Ornamen ----------

const Twinkle: React.FC<{ n?: number; seed: string; color?: string; top?: number; height?: number; left?: number; width?: number; size?: number }> = ({
  n = 10,
  seed,
  color = colors.gold,
  top = 100,
  height = 400,
  left = 420,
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

// Debu yang mengepul (tanda pasukan, tanpa sosok)
const Dust: React.FC<{ seed: string; left: number; top: number; width: number; n?: number; color?: string }> = ({
  seed,
  left,
  top,
  width,
  n = 12,
  color = "rgba(190,160,120,0.55)",
}) => {
  const frame = useCurrentFrame();
  return (
    <>
      {new Array(n).fill(0).map((_, i) => {
        const r = 50 + random(`${seed}r${i}`) * 70;
        const drift = Math.sin(frame / 25 + i) * 18;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: left + random(`${seed}x${i}`) * width + drift,
              top: top + random(`${seed}y${i}`) * 80 - ((frame / 3 + i * 20) % 60),
              width: r * 2,
              height: r * 1.4,
              borderRadius: "50%",
              background: color,
              filter: "blur(6px)",
            }}
          />
        );
      })}
    </>
  );
};

// Barisan panji. count = jumlah panji; tilt = derajat condong (untuk panji yang jatuh)
const BannerRow: React.FC<{
  count: number;
  left: number;
  top: number;
  gap: number;
  color: string;
  height?: number;
  seed: string;
  fall?: number;
}> = ({ count, left, top, gap, color, height = 240, seed, fall = 0 }) => {
  const frame = useCurrentFrame();
  return (
    <>
      {new Array(count).fill(0).map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: left + i * gap + random(`${seed}${i}`) * 14,
            top: top + Math.sin(frame / 12 + i) * 3,
            transformOrigin: "12px 100%",
            rotate: `${fall * (60 + random(`${seed}f${i}`) * 25)}deg`,
            opacity: 1 - fall * 0.35,
          }}
        >
          <Banner color={color} wave={Math.sin(frame / 7 + i * 0.8) * 9} height={height} />
        </div>
      ))}
    </>
  );
};

const Grass: React.FC<{ top?: number; color?: string }> = ({ top = 760, color = "#8CC56A" }) => (
  <>
    <div style={{ position: "absolute", left: -300, top, width: 1500, height: 700, borderRadius: "50%", background: color }} />
    <div style={{ position: "absolute", left: 800, top: top + 30, width: 1600, height: 700, borderRadius: "50%", background: "#7DB85C" }} />
  </>
);

// Sungai yang mengalir horizontal (garis-garis riak bergerak, bukan kamera)
const River: React.FC<{ top: number; h?: number }> = ({ top, h = 190 }) => {
  const frame = useCurrentFrame();
  return (
    <>
      <div style={{ position: "absolute", left: 0, top, width: "100%", height: h, background: "linear-gradient(#5BB8E8, #3E93CC)" }} />
      {new Array(14).fill(0).map((_, i) => {
        const x = ((i * 170 + frame * 3) % 2200) - 200;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: top + 24 + (i % 4) * (h / 4.5),
              width: 120,
              height: 8,
              borderRadius: 4,
              background: "rgba(255,255,255,0.7)",
            }}
          />
        );
      })}
    </>
  );
};

// Baju besi (anyaman cincin), tanpa pemakai
const ArmorShirt: React.FC<{ w?: number; rings?: number; glow?: number }> = ({ w = 460, rings = 1, glow = 0 }) => {
  const cells: React.ReactNode[] = [];
  let k = 0;
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      const x = 90 + col * 25 + (row % 2) * 12;
      const y = 130 + row * 26;
      const show = k / 81 < rings;
      k++;
      if (!show) continue;
      cells.push(<circle key={`${row}-${col}`} cx={x} cy={y} r={11} fill="none" stroke="#C9D3DD" strokeWidth={5} />);
    }
  }
  return (
    <svg width={w} height={w * 1.05} viewBox="0 0 400 420" style={{ overflow: "visible", filter: glow ? `drop-shadow(0 0 ${glow * 30}px #FFE08A)` : undefined }}>
      <path d="M120 40 L160 60 L240 60 L280 40 L370 100 L340 170 L300 150 L300 380 L100 380 L100 150 L60 170 L30 100 Z" fill="#6F7E8C" stroke="#4A5663" strokeWidth={8} />
      <path d="M160 60 C180 90 220 90 240 60" fill="none" stroke="#4A5663" strokeWidth={8} />
      <g clipPath="url(#armorClip)">{cells}</g>
      <clipPath id="armorClip">
        <path d="M120 40 L160 60 L240 60 L280 40 L370 100 L340 170 L300 150 L300 380 L100 380 L100 150 L60 170 L30 100 Z" />
      </clipPath>
      <rect x={100} y={360} width={200} height={20} fill="#4A5663" />
    </svg>
  );
};

// Batang besi (keras: lurus abu-abu; lunak: bercahaya jingga dan melengkung)
const IronBar: React.FC<{ soft: number; w?: number }> = ({ soft, w = 760 }) => {
  const bend = soft * 120;
  const col = soft > 0.05 ? `rgb(${Math.round(120 + soft * 135)}, ${Math.round(130 + soft * 40)}, ${Math.round(140 - soft * 90)})` : "#7D8894";
  return (
    <svg width={w} height={360} viewBox="0 0 760 360" style={{ overflow: "visible", filter: soft > 0.1 ? `drop-shadow(0 0 ${soft * 40}px #FFB347)` : undefined }}>
      <path d={`M40 200 Q380 ${200 - bend} 720 200`} stroke={col} strokeWidth={60} fill="none" strokeLinecap="round" />
      <path d={`M60 186 Q380 ${186 - bend} 700 186`} stroke="#FFFFFF" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.35} />
    </svg>
  );
};

// ---------- Adegan ----------

// palaceBanners: istana dengan panji-panji dan mahkota bercahaya (kerajaan, tanpa sosok raja)
export const PalaceBannersScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const crown = spring({ frame: frame - 20, fps, config: { damping: 12 } });
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#8FD6F7, #F4FBFF 75%)" }} />
      <Sun x={1650} y={160} r={80} />
      <Clouds count={4} speed={0.4} seed="pb" maxY={220} />
      <div style={{ position: "absolute", left: 560, top: 200 }}>
        <Palace width={1100} />
      </div>
      <div style={{ position: "absolute", left: 0, top: 760, width: "100%", height: 320, background: "#EADBC0" }} />
      <BannerRow count={4} left={420} top={560} gap={90} color="#3E7D5A" seed="pbl" />
      <BannerRow count={4} left={1450} top={560} gap={90} color="#3E7D5A" seed="pbr" />
      <svg width={220} height={154} viewBox="0 0 200 140" style={{ position: "absolute", left: 1010, top: 110 + Math.sin(frame / 14) * 6, scale: `${crown}` }}>
        <path d="M20 120 L10 30 L60 75 L100 10 L140 75 L190 30 L180 120 Z" fill={colors.gold} stroke="#E0A526" strokeWidth={6} />
        <circle cx={100} cy={95} r={12} fill="#3E7D5A" />
      </svg>
      <Twinkle seed="pbt" n={10} top={60} height={260} left={900} width={440} />
    </AbsoluteFill>
  );
};

// riverMarch (panji berjalan menuju sungai), river (sungai jernih), riverFew (sedikit jejak, sedikit panji di seberang)
export const RiverScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const v = scene.visual;
  if (v === "riverMarch") {
    const x = interpolate(frame, [0, 300], [-300, 500], clamp);
    return (
      <AbsoluteFill>
        <AbsoluteFill style={{ background: "linear-gradient(#FFD9A0, #FFF1D6 70%)" }} />
        <Sun x={1650} y={200} r={95} />
        <Clouds count={3} speed={0.5} seed="rm" maxY={220} />
        <Grass top={700} color="#C9B07A" />
        <BannerRow count={7} left={x} top={470} gap={110} color="#3E7D5A" seed="rmb" />
        <Dust seed="rmd" left={x - 100} top={640} width={850} n={10} />
        {/* sungai di kejauhan */}
        <div style={{ position: "absolute", left: 1350, top: 690, width: 700, height: 60, borderRadius: 30, background: "#5BB8E8", opacity: 0.85 }} />
        {new Array(6).fill(0).map((_, i) => (
          <div key={i} style={{ position: "absolute", left: x + 40 + i * 120, top: 820 + (i % 2) * 40, opacity: 0.6 }}>
            <Footprint size={40} flip={i % 2 === 1} />
          </div>
        ))}
      </AbsoluteFill>
    );
  }
  const few = v === "riverFew";
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#9ED9F5, #F2FBFF 70%)" }} />
      <Sun x={300} y={170} r={80} />
      <Clouds count={4} speed={0.4} seed={few ? "rf" : "rv"} maxY={240} />
      <div style={{ position: "absolute", left: 0, top: 420, width: "100%", height: 200, background: "#8CC56A" }} />
      <River top={560} h={220} />
      <div style={{ position: "absolute", left: 0, top: 780, width: "100%", height: 300, background: "#D9C39A" }} />
      {/* tepi seberang: panji yang tetap taat */}
      {few ? <BannerRow count={3} left={1180} top={260} gap={120} color="#3E7D5A" height={260} seed="rfb" /> : null}
      {/* jejak kaki di tepi sungai */}
      {new Array(few ? 10 : 5).fill(0).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: 420 + i * 140, top: 840 + (i % 2) * 50, opacity: 0.55 }}>
          <Footprint size={44} flip={i % 2 === 1} />
        </div>
      ))}
      {/* riak-riak kecil berkilau */}
      <Twinkle seed={few ? "rft" : "rvt"} n={10} color="#FFFFFF" top={570} height={180} left={400} width={1400} size={28} />
      {/* ikan kecil */}
      {[0, 1].map((i) => {
        const fx = ((frame * (2 + i) + i * 900) % 2100) - 100;
        return (
          <div key={i} style={{ position: "absolute", left: fx, top: 650 + i * 60, width: 60, height: 26, borderRadius: "50%", background: i ? "#FFB347" : "#FF8FA3", opacity: 0.85 }} />
        );
      })}
    </AbsoluteFill>
  );
};

// bannersFew (sedikit panji hijau, tegak), bannersMany (lautan panji gelap & debu besar),
// bannersClash (keduanya berhadapan), bannersWin (panji gelap rebah, panji hijau berkilau)
export const BannersScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const v = scene.visual;
  const sky = v === "bannersMany" ? "linear-gradient(#8C7FA8, #E8C9A0 75%)" : v === "bannersWin" ? "linear-gradient(#8FD6F7, #FFF4D6 75%)" : "linear-gradient(#F7B27A, #FFE9C2 75%)";
  const win = v === "bannersWin";
  const fall = win ? spring({ frame: frame - 15, fps, config: { damping: 18 } }) : 0;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: sky }} />
      {win ? <LightRays color="rgba(255,240,180,0.35)" /> : null}
      <Sun x={win ? 1000 : 1650} y={win ? 150 : 200} r={win ? 110 : 80} />
      <Clouds count={3} speed={0.4} seed={`bn${v}`} maxY={200} />
      <Grass top={720} color="#C9B07A" />
      {v === "bannersFew" ? (
        <>
          <BannerRow count={3} left={760} top={480} gap={150} color="#3E7D5A" height={280} seed="bf" />
          <Dust seed="bfd" left={1300} top={520} width={600} n={8} color="rgba(120,100,90,0.35)" />
          <Twinkle seed="bft" n={8} top={380} height={200} left={720} width={500} />
        </>
      ) : null}
      {v === "bannersMany" ? (
        <>
          <BannerRow count={9} left={420} top={380} gap={160} color="#5A4A6A" height={220} seed="bm1" />
          <BannerRow count={10} left={360} top={470} gap={155} color="#6B4A4A" height={240} seed="bm2" />
          <Dust seed="bmd" left={300} top={600} width={1500} n={18} color="rgba(120,95,80,0.5)" />
        </>
      ) : null}
      {v === "bannersClash" ? (
        <>
          <BannerRow count={3} left={430} top={480} gap={120} color="#3E7D5A" height={270} seed="bcl" />
          <BannerRow count={8} left={1050} top={430} gap={105} color="#5A4A6A" height={230} seed="bcr" />
          <Dust seed="bcd" left={950} top={580} width={950} n={14} color="rgba(120,95,80,0.45)" />
          <Twinkle seed="bct" n={6} top={380} height={160} left={420} width={380} />
        </>
      ) : null}
      {win ? (
        <>
          <BannerRow count={8} left={1050} top={460} gap={105} color="#5A4A6A" height={230} seed="bcr" fall={fall} />
          <BannerRow count={3} left={430} top={460} gap={120} color="#3E7D5A" height={290} seed="bcl" />
          <Twinkle seed="bwt" n={16} top={300} height={300} left={380} width={520} />
        </>
      ) : null}
    </AbsoluteFill>
  );
};

// mountainsTasbih (gunung dengan gelombang tasbih), birdsTasbih (burung berputar di langit)
export const TasbihMountainsScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const birds = scene.visual === "birdsTasbih";
  const BC = ["#7CC6F2", "#FF9FB8", "#FFC94A", "#9BE38C", "#B9A7F5", "#FFFFFF"];
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: birds ? "linear-gradient(#FFB47A, #FFE9C2 70%)" : "linear-gradient(#7FC8EE, #E8F8FF 75%)" }} />
      <Sun x={birds ? 1000 : 1650} y={birds ? 300 : 170} r={birds ? 120 : 80} />
      <div style={{ position: "absolute", left: 200, top: 380 }}>
        <Mountain width={900} color="#7F9C8A" snow />
      </div>
      <div style={{ position: "absolute", left: 950, top: 330 }}>
        <Mountain width={1000} color="#6E8A7A" snow />
      </div>
      <div style={{ position: "absolute", left: 0, top: 900, width: "100%", height: 200, background: colors.leaf }} />
      {/* gelombang tasbih memancar dari puncak */}
      {[0, 1, 2].map((i) => {
        const p = ((frame + i * 30) % 90) / 90;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 1460 - p * 300,
              top: 360 - p * 300,
              width: p * 600,
              height: p * 600,
              borderRadius: "50%",
              border: "6px solid rgba(255,236,170,0.9)",
              opacity: 1 - p,
            }}
          />
        );
      })}
      {BC.concat(BC).map((c, i) => {
        const a = frame / (birds ? 30 : 45) + (i / 12) * Math.PI * 2;
        const cx = birds ? 1060 : 1200;
        const cy = birds ? 330 : 260;
        const rx = birds ? 560 : 520;
        return (
          <div key={i} style={{ position: "absolute", left: cx + Math.cos(a) * rx, top: cy + Math.sin(a) * 140 }}>
            <Bird size={birds ? 110 : 80} color={c} flap={Math.sin(frame / 4 + i) * 0.5} />
          </div>
        );
      })}
      <Twinkle seed={birds ? "btt" : "mtt"} n={14} top={120} height={500} left={400} width={1400} />
    </AbsoluteFill>
  );
};

// ironGlow (batang besi keras di landasan), ironSoft (besi bercahaya dan melengkung lunak),
// armorRings (cincin-cincin besi tersusun menjadi anyaman), armor (baju besi jadi, berkilau)
export const IronScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const v = scene.visual;
  const bg = "radial-gradient(circle at 50% 55%, #6B4A3A, #3A2A26 70%)";
  if (v === "armorRings" || v === "armor") {
    const rings = v === "armor" ? 1 : interpolate(frame, [10, 200], [0.05, 1], clamp);
    return (
      <AbsoluteFill>
        <AbsoluteFill style={{ background: v === "armor" ? "radial-gradient(circle at 60% 45%, #FFF1C9, #E7C98A 60%, #9A7A4E)" : bg }} />
        {v === "armor" ? <LightRays color="rgba(255,240,190,0.4)" /> : null}
        <div style={{ position: "absolute", left: 900, top: 200 }}>
          <ArmorShirt w={560} rings={rings} glow={v === "armor" ? 0.6 + 0.4 * Math.sin(frame / 12) : 0} />
        </div>
        {/* cincin-cincin kecil melayang menuju baju */}
        {v === "armorRings"
          ? new Array(8).fill(0).map((_, i) => {
              const p = ((frame * 1.2 + i * 25) % 120) / 120;
              return (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    left: interpolate(p, [0, 1], [500 + random(`ar${i}`) * 200, 1100 + random(`ax${i}`) * 200]),
                    top: interpolate(p, [0, 1], [850 - random(`ay${i}`) * 200, 450 + random(`az${i}`) * 200]),
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    border: "8px solid #C9D3DD",
                    opacity: 1 - p * 0.6,
                  }}
                />
              );
            })
          : null}
        <Twinkle seed={`ir${v}`} n={10} top={180} height={600} left={800} width={760} color={v === "armor" ? "#FFFFFF" : colors.gold} />
      </AbsoluteFill>
    );
  }
  const soft = v === "ironSoft" ? interpolate(frame, [10, 90], [0, 1], clamp) : 0;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: bg }} />
      {/* landasan */}
      <svg width={700} height={300} viewBox="0 0 700 300" style={{ position: "absolute", left: 790, top: 620 }}>
        <path d="M60 20 L640 20 L600 110 L440 130 L470 280 L230 280 L260 130 L100 110 Z" fill="#2E3440" />
        <path d="M60 20 L640 20 L630 40 L70 40 Z" fill="#4C566A" />
      </svg>
      <div style={{ position: "absolute", left: 760, top: 420 }}>
        <IronBar soft={soft} />
      </div>
      {/* percikan api kecil */}
      {new Array(12).fill(0).map((_, i) => {
        const p = ((frame * 1.5 + i * 13) % 60) / 60;
        const ang = random(`sp${i}`) * Math.PI;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 1140 + Math.cos(ang) * p * 380,
              top: 600 - Math.sin(ang) * p * 300 + p * p * 120,
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: i % 2 ? "#FFD27A" : "#FF9A3D",
              opacity: (1 - p) * (v === "ironSoft" ? 1 : 0.5),
            }}
          />
        );
      })}
      {v === "ironSoft" ? <Twinkle seed="ist" n={10} top={300} height={300} left={800} width={700} /> : null}
    </AbsoluteFill>
  );
};

// toys: mainan yang tersusun rapi di rak (hiasan ajakan rajin beres-beres)
export const ToysScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const items = [
    { c: "#FF8FA3", w: 120, h: 120, r: "16px" },
    { c: "#7CC6F2", w: 110, h: 110, r: "50%" },
    { c: "#FFC94A", w: 140, h: 100, r: "12px" },
    { c: "#9BE38C", w: 100, h: 140, r: "20px" },
    { c: "#B9A7F5", w: 120, h: 120, r: "50%" },
    { c: "#FFB347", w: 130, h: 110, r: "14px" },
  ];
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#FFF4E0, #FFE6C7)" }} />
      <div style={{ position: "absolute", left: 0, top: 860, width: "100%", height: 220, background: "#E8C9A0" }} />
      {/* rak */}
      {[420, 680].map((y) => (
        <div key={y} style={{ position: "absolute", left: 720, top: y, width: 980, height: 26, borderRadius: 8, background: "#B07A4E" }} />
      ))}
      <div style={{ position: "absolute", left: 720, top: 200, width: 26, height: 660, background: "#9A6A40" }} />
      <div style={{ position: "absolute", left: 1674, top: 200, width: 26, height: 660, background: "#9A6A40" }} />
      {items.map((it, i) => {
        const s = spring({ frame: frame - 10 - i * 12, fps, config: { damping: 11 } });
        const shelf = i < 3 ? 420 : 680;
        const x = 790 + (i % 3) * 300;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: interpolate(s, [0, 1], [900, shelf - it.h]),
              width: it.w,
              height: it.h,
              borderRadius: it.r,
              background: it.c,
              boxShadow: "inset -10px -10px 0 rgba(0,0,0,0.08)",
            }}
          />
        );
      })}
      <Twinkle seed="ty" n={10} top={150} height={600} left={720} width={980} />
    </AbsoluteFill>
  );
};
