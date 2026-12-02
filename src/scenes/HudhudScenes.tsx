import React from "react";
import { AbsoluteFill, interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Clouds, LightRays, Sun } from "../components/nature";
import { Bird, City, Palace } from "../components/objects";
import { colors } from "../theme";
import { clamp, type SceneProps } from "./common";

// Kisah Nabi Sulaiman & burung Hud-hud (QS. An-Naml: 20–44).
// Adab (CLAUDE.md): Nabi Sulaiman, ratu Saba, para pembesar, jin, dan manusia lain TIDAK digambar
// (tanpa wajah, tubuh, siluet, bayangan, tangan). Yang digambar hanya hewan (Hud-hud & burung lain),
// benda, dan lingkungan. Tanpa zoom/geser kamera: gerak hanya pada ornamen.

// ---------- Ornamen ----------

// Burung Hud-hud: badan jingga-cokelat, jambul bergaris, sayap belang hitam-putih, paruh panjang
export const Hudhud: React.FC<{ size?: number; flap?: number; crest?: number; facing?: 1 | -1 }> = ({
  size = 160,
  flap = 0,
  crest = 1,
  facing = 1,
}) => (
  <svg width={size} height={size} viewBox="0 0 120 120" style={{ overflow: "visible", scale: `${facing} 1` }}>
    {/* ekor */}
    <path d="M22 70 L2 62 L4 80 Z" fill="#2E2A47" />
    <path d="M10 66 L8 74" stroke="#FFFFFF" strokeWidth={3} />
    {/* badan */}
    <ellipse cx={52} cy={70} rx={34} ry={24} fill="#E59A5A" />
    <ellipse cx={58} cy={78} rx={22} ry={13} fill="#F6C493" />
    {/* jambul (mekar) */}
    <g style={{ transformOrigin: "78px 46px", rotate: `${(1 - crest) * 50}deg` }}>
      {[-40, -20, 0, 20, 40].map((a, i) => (
        <g key={i} transform={`rotate(${a} 78 46)`}>
          <path d="M74 44 L78 8 L82 44 Z" fill="#E59A5A" />
          <path d="M76 18 L78 8 L80 18 Z" fill="#2E2A47" />
        </g>
      ))}
    </g>
    {/* kepala */}
    <circle cx={80} cy={50} r={17} fill="#E8A465" />
    <circle cx={86} cy={46} r={5.5} fill="#FFFFFF" />
    <circle cx={87.5} cy={46} r={3} fill={colors.ink} />
    <path d="M95 52 L119 58 L95 57 Z" fill="#3B3349" />
    {/* sayap belang */}
    <g style={{ transformOrigin: "50px 62px", rotate: `${-10 + Math.sin(flap) * 32}deg` }}>
      <path d="M50 60 C34 44 16 50 14 66 C30 70 44 70 50 60 Z" fill="#2E2A47" />
      {[22, 30, 38].map((x) => (
        <path key={x} d={`M${x} 54 L${x + 4} 68`} stroke="#FFFFFF" strokeWidth={3.5} />
      ))}
    </g>
    <path d="M48 92 L46 104 M60 92 L60 104" stroke="#3B3349" strokeWidth={3} strokeLinecap="round" />
  </svg>
);

// Gulungan surat dengan segel emas. open 0..1
export const LetterScroll: React.FC<{ w?: number; open?: number; text?: boolean }> = ({ w = 420, open = 0, text = false }) => {
  const h = 60 + open * 380;
  return (
    <svg width={w} height={h + 80} viewBox={`0 0 420 ${h + 80}`} style={{ overflow: "visible" }}>
      <rect x={40} y={40} width={340} height={h} fill="#FFF3D6" stroke="#D9B27A" strokeWidth={4} />
      <rect x={20} y={20} width={380} height={34} rx={17} fill="#E2C08C" stroke="#B98B4E" strokeWidth={4} />
      <rect x={20} y={h + 26} width={380} height={34} rx={17} fill="#E2C08C" stroke="#B98B4E" strokeWidth={4} />
      {open < 0.3 ? (
        <g>
          <circle cx={210} cy={h / 2 + 44} r={26} fill="#B8323F" />
          <circle cx={210} cy={h / 2 + 44} r={14} fill="#D9545F" />
        </g>
      ) : null}
      {text && open > 0.6
        ? [0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x={80} y={150 + i * 42} width={260 - (i % 2) * 60} height={10} rx={5} fill="#C8A878" opacity={0.7} />
          ))
        : null}
    </svg>
  );
};

// Singgasana kosong yang megah (benda, tanpa sosok)
export const Throne: React.FC<{ w?: number }> = ({ w = 460 }) => (
  <svg width={w} height={w * 1.2} viewBox="0 0 400 480" style={{ overflow: "visible" }}>
    <path d="M80 60 C80 0 320 0 320 60 L320 300 L80 300 Z" fill="#B8323F" stroke={colors.gold} strokeWidth={10} />
    <path d="M120 70 C120 36 280 36 280 70 L280 280 L120 280 Z" fill="#D9545F" />
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={160 + i * 40} cy={34 - (i === 1 ? 14 : 0)} r={12} fill={colors.gold} />
    ))}
    <rect x={50} y={280} width={300} height={60} rx={14} fill={colors.gold} />
    <rect x={70} y={290} width={260} height={30} rx={10} fill="#F2E3B3" />
    <rect x={40} y={180} width={46} height={150} rx={16} fill={colors.gold} />
    <rect x={314} y={180} width={46} height={150} rx={16} fill={colors.gold} />
    <rect x={70} y={340} width={30} height={120} fill="#C9A13B" />
    <rect x={300} y={340} width={30} height={120} fill="#C9A13B" />
    <rect x={30} y={450} width={340} height={22} rx={8} fill="#8C6A2A" />
    {[[200, 160], [150, 220], [250, 220]].map(([x, y], i) => (
      <path key={i} d={`M${x} ${y - 16} L${x + 12} ${y} L${x} ${y + 16} L${x - 12} ${y} Z`} fill="#7FD3F0" />
    ))}
  </svg>
);

// Peti hadiah berisi perhiasan
const Chest: React.FC<{ w?: number; open?: number }> = ({ w = 240, open = 1 }) => (
  <svg width={w} height={w * 0.9} viewBox="0 0 240 216" style={{ overflow: "visible" }}>
    <g style={{ transformOrigin: "20px 80px", rotate: `${-open * 28}deg` }}>
      <path d="M20 80 C20 30 220 30 220 80 Z" fill="#9A5B2E" stroke="#6E3E1C" strokeWidth={5} />
    </g>
    {open > 0.3
      ? [40, 80, 120, 160, 200].map((x, i) => <circle key={x} cx={x} cy={80 - (i % 2) * 14} r={18} fill={i % 2 ? "#FFE08A" : colors.gold} />)
      : null}
    <rect x={20} y={80} width={200} height={120} rx={10} fill="#B06B36" stroke="#6E3E1C" strokeWidth={5} />
    <rect x={20} y={120} width={200} height={14} fill={colors.gold} />
    <rect x={106} y={110} width={28} height={36} rx={6} fill={colors.gold} />
  </svg>
);

// Kilau kecil
const Twinkle: React.FC<{ n?: number; seed: string; color?: string; top?: number; height?: number; left?: number; width?: number }> = ({
  n = 10,
  seed,
  color = colors.gold,
  top = 100,
  height = 400,
  left = 420,
  width = 1300,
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

// Bukit-bukit gurun
const Dunes: React.FC<{ tint?: string }> = ({ tint = "#E9C27E" }) => (
  <>
    <div style={{ position: "absolute", left: -400, top: 720, width: 1700, height: 700, borderRadius: "50%", background: tint }} />
    <div style={{ position: "absolute", left: 700, top: 760, width: 1800, height: 700, borderRadius: "50%", background: "#DDB06A" }} />
  </>
);

const Palm: React.FC<{ h?: number; sway?: number }> = ({ h = 300, sway = 0 }) => (
  <svg width={220} height={h} viewBox={`0 0 220 ${h}`} style={{ overflow: "visible" }}>
    <path d={`M110 ${h} C116 ${h * 0.6} 104 ${h * 0.35} 112 40`} stroke="#8C5A3C" strokeWidth={18} fill="none" strokeLinecap="round" />
    <g transform={`rotate(${sway} 112 40)`}>
      {[-150, -110, -70, -30, 10].map((a, i) => (
        <ellipse key={i} cx={112} cy={40} rx={95} ry={18} fill={i % 2 ? "#4FA35A" : "#62B865"} transform={`rotate(${a} 112 40) translate(70 0)`} />
      ))}
    </g>
  </svg>
);

// ---------- Adegan ----------

// emptyBranch: dahan dengan burung-burung berbaris, satu tempat kosong (Hud-hud tidak hadir)
export const EmptyBranchScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const BC = ["#7CC6F2", "#FF9FB8", "#FFC94A", "#9BE38C", "#B9A7F5", "#7CC6F2", "#FFC94A"];
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#8FD6F7, #E8F8FF 75%)" }} />
      <Sun x={1650} y={170} r={80} />
      <Clouds count={4} speed={0.4} seed="eb" maxY={230} />
      <div style={{ position: "absolute", left: 0, bottom: 0, width: "100%", height: 180, background: colors.leaf }} />
      <div style={{ position: "absolute", left: 380, top: 560, width: 1500, height: 34, borderRadius: 17, background: "#8C5A3C", rotate: "-2deg" }} />
      {BC.map((c, i) => {
        const x = 470 + i * 190;
        if (i === 3) {
          // tempat kosong: tanda tanya berdenyut
          const p = 0.5 + 0.5 * Math.sin(frame / 8);
          return (
            <div key={i} style={{ position: "absolute", left: x + 10, top: 420, fontSize: 110, fontWeight: 900, color: colors.pink, opacity: 0.6 + p * 0.4, scale: `${0.9 + p * 0.15}`, fontFamily: "sans-serif" }}>
              ?
            </div>
          );
        }
        return (
          <div key={i} style={{ position: "absolute", left: x, top: 470 - i * 6 + Math.sin(frame / 10 + i) * 4 }}>
            <Bird size={110} color={c} flap={Math.sin(frame / 6 + i) * 0.4} />
          </div>
        );
      })}
      {/* daun-daun kecil di dahan */}
      {new Array(9).fill(0).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: 430 + i * 165, top: 590 - i * 6, width: 46, height: 22, borderRadius: "50% 0 50% 0", background: colors.leafDark, rotate: `${30 + Math.sin(frame / 14 + i) * 10}deg` }} />
      ))}
    </AbsoluteFill>
  );
};

// hudhudFly (Hud-hud terbang di atas gurun) & hudhudReturn (Hud-hud mendarat dengan jambul mekar)
export const HudhudFlyScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ret = scene.visual === "hudhudReturn";
  if (!ret) {
    const x = interpolate(frame, [0, 240], [1900, 700], clamp);
    return (
      <AbsoluteFill>
        <AbsoluteFill style={{ background: "linear-gradient(#FFD9A0, #FFF1D6 70%)" }} />
        <Sun x={420} y={200} r={100} />
        <Clouds count={3} speed={0.6} seed="hf" maxY={220} />
        <Dunes />
        {[1500, 1700].map((px, i) => (
          <div key={px} style={{ position: "absolute", left: px, top: 560 + i * 30 }}>
            <Palm h={260} sway={Math.sin(frame / 20 + i) * 4} />
          </div>
        ))}
        <div style={{ position: "absolute", left: x, top: 330 + Math.sin(frame / 9) * 24 }}>
          <Hudhud size={210} flap={frame / 2.4} facing={-1} />
        </div>
        {/* garis angin */}
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ position: "absolute", left: x + 230 + i * 30, top: 400 + i * 40, width: 120, height: 6, borderRadius: 3, background: "rgba(255,255,255,0.8)", opacity: 0.5 + 0.5 * Math.sin(frame / 5 + i) }} />
        ))}
      </AbsoluteFill>
    );
  }
  const land = spring({ frame, fps, config: { damping: 14 } });
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#8FD6F7, #F4FBFF 75%)" }} />
      <Clouds count={4} speed={0.4} seed="hr" maxY={230} />
      <div style={{ position: "absolute", left: 660, top: 140, opacity: 0.9 }}>
        <Palace width={1000} />
      </div>
      <div style={{ position: "absolute", left: 0, top: 640, width: "100%", height: 440, background: "#EADBC0" }} />
      {/* ubin halaman istana */}
      {new Array(10).fill(0).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: i * 200, top: 640, width: 6, height: 440, background: "#D9C3A0" }} />
      ))}
      <div style={{ position: "absolute", left: 0, top: 820, width: "100%", height: 6, background: "#D9C3A0" }} />
      <div style={{ position: "absolute", left: 1010, top: interpolate(land, [0, 1], [120, 600]) }}>
        <Hudhud size={240} flap={land < 0.95 ? frame / 2 : 0} crest={interpolate(Math.sin(frame / 12), [-1, 1], [0.6, 1])} />
      </div>
      {/* burung-burung lain di kiri dan kanan */}
      {[520, 680, 1500, 1660].map((x, i) => (
        <div key={x} style={{ position: "absolute", left: x, top: 760 + Math.sin(frame / 10 + i) * 4 }}>
          <Bird size={100} color={["#7CC6F2", "#FFC94A", "#9BE38C", "#FF9FB8"][i]} flap={Math.sin(frame / 7 + i) * 0.4} />
        </div>
      ))}
      <Twinkle seed="hrt" n={8} top={480} height={260} left={900} width={500} />
    </AbsoluteFill>
  );
};

// saba (kota Saba yang makmur), sabaThrone (singgasana besar berkilau), sabaSun (matahari, tanpa penyembah)
export const SabaScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const v = scene.visual;
  if (v === "sabaThrone") {
    return (
      <AbsoluteFill>
        <AbsoluteFill style={{ background: "radial-gradient(circle at 60% 45%, #FFE7A8, #E7B866 55%, #9A5B2E)" }} />
        <LightRays color="rgba(255,236,170,0.35)" />
        {[460, 1640].map((x) => (
          <div key={x} style={{ position: "absolute", left: x, top: 120, width: 90, height: 880, background: "linear-gradient(90deg, #F4E6CF, #D9C3A0)", borderRadius: 12 }} />
        ))}
        <div style={{ position: "absolute", left: 880, top: 240 }}>
          <Throne w={500} />
        </div>
        <Twinkle seed="st" n={18} top={180} height={600} left={700} width={860} />
      </AbsoluteFill>
    );
  }
  if (v === "sabaSun") {
    const pulse = 1 + Math.sin(frame / 15) * 0.04;
    return (
      <AbsoluteFill>
        <AbsoluteFill style={{ background: "linear-gradient(#FF9A5A, #FFD49A 60%, #F6D79B)" }} />
        <div style={{ position: "absolute", left: 960, top: 160, scale: `${pulse}` }}>
          <Sun x={140} y={140} r={140} />
        </div>
        <div style={{ position: "absolute", left: 420, top: 520, filter: "brightness(0.75)" }}>
          <City width={1400} />
        </div>
        {/* awan tipis menutupi: kaum yang lalai dari Allah */}
        <Clouds count={5} speed={0.5} seed="ss" maxY={420} />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#9ED9F5, #FFF1D6 70%)" }} />
      <Sun x={1650} y={180} r={86} />
      <Clouds count={3} speed={0.4} seed="sb" maxY={220} />
      <Dunes tint="#9CCB74" />
      <div style={{ position: "absolute", left: 460, top: 360 }}>
        <City width={1300} />
      </div>
      {[380, 1720, 1560].map((x, i) => (
        <div key={x} style={{ position: "absolute", left: x, top: 620 + i * 20 }}>
          <Palm h={280} sway={Math.sin(frame / 18 + i) * 4} />
        </div>
      ))}
      <Twinkle seed="sbt" n={8} top={340} height={200} left={600} width={1000} />
    </AbsoluteFill>
  );
};

// letter (surat tergulung di meja), letterFly (Hud-hud membawa surat), letterOpen (surat terbuka bercahaya)
export const LetterScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const v = scene.visual;
  if (v === "letterFly") {
    const x = interpolate(frame, [0, 260], [-260, 1500], clamp);
    return (
      <AbsoluteFill>
        <AbsoluteFill style={{ background: "linear-gradient(#7FC8EE, #FFE9C2 75%)" }} />
        <Clouds count={5} speed={0.8} seed="lf" maxY={600} />
        <Dunes />
        <div style={{ position: "absolute", left: 1500, top: 520, filter: "brightness(0.95)" }}>
          <City width={520} />
        </div>
        <div style={{ position: "absolute", left: x, top: 280 + Math.sin(frame / 9) * 22 }}>
          <Hudhud size={200} flap={frame / 2.4} />
          <div style={{ position: "absolute", left: 90, top: 150, rotate: "8deg" }}>
            <LetterScroll w={120} />
          </div>
        </div>
      </AbsoluteFill>
    );
  }
  if (v === "letterOpen") {
    const open = spring({ frame: frame - 10, fps, config: { damping: 16 } });
    return (
      <AbsoluteFill>
        <AbsoluteFill style={{ background: "radial-gradient(circle at 55% 50%, #FFF4D6, #E9C27E 70%)" }} />
        <LightRays color="rgba(255,240,190,0.4)" />
        <div style={{ position: "absolute", left: 830, top: 180 }}>
          <LetterScroll w={560} open={open} text />
        </div>
        <div
          style={{
            position: "absolute",
            left: 830,
            top: 300,
            width: 560,
            textAlign: "center",
            fontSize: 62,
            color: "#2E7D4F",
            fontFamily: "'Amiri', serif",
            opacity: interpolate(open, [0.6, 1], [0, 1], clamp),
          }}
        >
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </div>
        <Twinkle seed="lo" n={14} top={140} height={700} left={700} width={820} />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#F4E6CF, #E2C99E)" }} />
      {/* jendela istana */}
      {[560, 1460].map((x) => (
        <div key={x} style={{ position: "absolute", left: x, top: 120, width: 220, height: 360, borderRadius: "110px 110px 10px 10px", background: "#9FD3E8", border: "14px solid #D9C3A0" }} />
      ))}
      <div style={{ position: "absolute", left: 420, top: 700, width: 1300, height: 60, borderRadius: 12, background: "#9A5B2E" }} />
      <div style={{ position: "absolute", left: 860, top: 520 }}>
        <LetterScroll w={380} />
      </div>
      {/* pena bulu & tinta */}
      <div style={{ position: "absolute", left: 1320, top: 600, width: 70, height: 90, borderRadius: "10px 10px 30px 30px", background: "#2E2A47" }} />
      <div style={{ position: "absolute", left: 1345, top: 470, width: 16, height: 170, borderRadius: "50% 50% 10% 10%", background: "#FFFFFF", rotate: `${18 + Math.sin(frame / 12) * 4}deg` }} />
      <div style={{ position: "absolute", left: 1500, top: 560 + Math.sin(frame / 10) * 4 }}>
        <Hudhud size={170} crest={0.8 + 0.2 * Math.sin(frame / 9)} facing={-1} />
      </div>
      <Twinkle seed="lt" n={6} top={480} height={200} left={820} width={480} />
    </AbsoluteFill>
  );
};

// Peti-peti hadiah dari Saba
export const GiftsScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#F6D99A, #FFF4DA 70%)" }} />
      <div style={{ position: "absolute", left: 660, top: 90, opacity: 0.55 }}>
        <Palace width={900} />
      </div>
      <div style={{ position: "absolute", left: 0, top: 620, width: "100%", height: 460, background: "#EADBC0" }} />
      {[480, 800, 1120, 1440].map((x, i) => {
        const inn = spring({ frame: frame - i * 14, fps, config: { damping: 12 } });
        return (
          <div key={x} style={{ position: "absolute", left: x, top: 600 + (i % 2) * 60, opacity: inn, translate: `0 ${(1 - inn) * 120}px` }}>
            <Chest w={250} open={interpolate(frame, [40 + i * 14, 70 + i * 14], [0, 1], clamp)} />
          </div>
        );
      })}
      <Twinkle seed="gf" n={14} top={520} height={220} left={460} width={1250} />
    </AbsoluteFill>
  );
};

// throneEmpty (tempat kosong di istana), throneAppear (singgasana muncul seketika dengan kilatan cahaya)
export const ThroneScene: React.FC<SceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const appear = scene.visual === "throneAppear";
  const flash = appear ? interpolate(frame, [0, 6, 24], [1, 0.9, 0], clamp) : 0;
  const blink = appear ? 1 : 0;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#F4E6CF, #E2C99E)" }} />
      {[380, 760, 1340, 1720].map((x) => (
        <div key={x} style={{ position: "absolute", left: x, top: 80, width: 80, height: 760, background: "linear-gradient(90deg, #FFF6E4, #D9C3A0)", borderRadius: 10 }} />
      ))}
      <div style={{ position: "absolute", left: 0, top: 840, width: "100%", height: 240, background: "#C9A877" }} />
      <div style={{ position: "absolute", left: 860, top: 820, width: 560, height: 40, borderRadius: "50%", background: "rgba(120,80,30,0.25)" }} />
      {blink ? (
        <div style={{ position: "absolute", left: 900, top: 300 }}>
          <Throne w={480} />
        </div>
      ) : (
        <div style={{ position: "absolute", left: 1040, top: 520, fontSize: 160, fontWeight: 900, color: "rgba(123,34,54,0.35)", fontFamily: "sans-serif" }}>?</div>
      )}
      {appear ? <Twinkle seed="ta" n={20} top={200} height={640} left={760} width={760} /> : <Twinkle seed="te" n={5} top={300} height={400} left={820} width={600} color="#FFF1C2" />}
      <AbsoluteFill style={{ background: "#FFFDF2", opacity: flash }} />
    </AbsoluteFill>
  );
};

// Istana berlantai kaca: lantai bening yang tampak seperti kolam, dengan ikan di bawahnya
export const GlassPalaceScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#A8DDF2, #F4FBFF 55%)" }} />
      <div style={{ position: "absolute", left: 610, top: 60 }}>
        <Palace width={1100} />
      </div>
      {/* lantai kaca: air di bawahnya */}
      <div style={{ position: "absolute", left: 0, top: 610, width: "100%", height: 470, background: "linear-gradient(#5FC3E4, #2BA6C9)" }} />
      {new Array(6).fill(0).map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: ((i * 330 + frame * (1.5 + (i % 3) * 0.5)) % 2200) - 200,
            top: 760 + (i % 3) * 90,
            width: 90,
            height: 40,
            borderRadius: "50% 40% 40% 50%",
            background: ["#FF9F5A", "#FFC94A", "#FF8FB1"][i % 3],
          }}
        >
          <div style={{ position: "absolute", left: -26, top: 6, width: 0, height: 0, borderTop: "14px solid transparent", borderBottom: "14px solid transparent", borderRight: `28px solid ${["#FF9F5A", "#FFC94A", "#FF8FB1"][i % 3]}` }} />
        </div>
      ))}
      {/* kotak-kotak kaca berkilau */}
      <svg width={1920} height={470} style={{ position: "absolute", left: 0, top: 610 }}>
        {new Array(9).fill(0).map((_, i) => (
          <line key={`v${i}`} x1={i * 240} y1={0} x2={i * 240 - 120} y2={470} stroke="rgba(255,255,255,0.55)" strokeWidth={4} />
        ))}
        {[110, 250, 400].map((y) => (
          <line key={y} x1={0} y1={y} x2={1920} y2={y} stroke="rgba(255,255,255,0.45)" strokeWidth={4} />
        ))}
        <rect x={0} y={0} width={1920} height={470} fill="rgba(255,255,255,0.12)" />
      </svg>
      {new Array(5).fill(0).map((_, i) => {
        const t = (frame + i * 40) % 160;
        return (
          <div key={i} style={{ position: "absolute", left: 500 + i * 260, top: 680 + (i % 2) * 120, width: 140, height: 10, borderRadius: 5, background: "#FFFFFF", opacity: interpolate(t, [0, 40, 80], [0, 0.9, 0], clamp), rotate: "-20deg" }} />
        );
      })}
    </AbsoluteFill>
  );
};

// Ilustrasi pembuka: Hud-hud terbang membawa surat di atas gurun
export const HudhudArt: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: 640, height: 520 }}>
      <div style={{ position: "absolute", left: 40, top: 300, width: 560, height: 200, borderRadius: "50%", background: "#E9C27E" }} />
      <div style={{ position: "absolute", left: 120, top: 60 + Math.sin(frame / 9) * 18 }}>
        <Hudhud size={300} flap={frame / 2.4} />
        <div style={{ position: "absolute", left: 140, top: 220, rotate: "8deg" }}>
          <LetterScroll w={150} />
        </div>
      </div>
    </div>
  );
};
