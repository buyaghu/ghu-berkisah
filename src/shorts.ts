// Potongan video vertikal (YouTube Shorts / Instagram Reels) dari video panjang.
// Memakai VO & adegan yang sama, ditambah VO pembuka (per Shorts) dan VO penutup (dipakai bersama).
import { pembuka } from "./stories/common";

export type ShortDef = {
  id: string;
  storyId: string;
  title: string;
  // Ilustrasi di layar judul
  art: "ants" | "doa" | "stars" | "chest" | "camel" | "cloud" | "tree";
  // Melengkapi kalimat pembuka: "Kali ini, saya ingin berkisah tentang …"
  introTopic: string;
  sceneIds: string[];
  // Penutup khusus (mis. CTA amal untuk anak, rapat W51). Tanpa ini dipakai VO penutup bersama.
  // cta = teks ajakan di kartu penutup (bawaan: "Yuk, ucapkan Subhanallah!")
  outro?: { id: string; text: string; cta?: string };
};

export const shorts: ShortDef[] = [
  {
    id: "Short-sulaiman-1-semut-peduli",
    storyId: "sulaiman",
    title: "Semut yang Peduli Teman",
    art: "ants",
    introTopic: "seekor semut kecil yang sangat peduli kepada teman-temannya, dari kisah Nabi Sulaiman 'alaihissalam",
    sceneIds: ["05-seruan", "06-renungan"],
  },
  {
    id: "Short-sulaiman-2-doa",
    storyId: "sulaiman",
    title: "Doa Nabi Sulaiman",
    art: "doa",
    introTopic: "doa Nabi Sulaiman 'alaihissalam, doa agar kita pandai bersyukur",
    sceneIds: ["07-tersenyum", "08-doa"],
  },
  {
    id: "Short-yunus-1-kegelapan",
    storyId: "yunus",
    title: "Berdoa di Dalam Kegelapan",
    art: "doa",
    introTopic: "Nabi Yunus 'alaihissalam yang berdoa di dalam kegelapan",
    sceneIds: ["07-ditelan", "08-gelap"],
  },
  {
    id: "Short-yunus-2-doa",
    storyId: "yunus",
    title: "Doa Nabi Yunus",
    art: "doa",
    introTopic: "doa Nabi Yunus 'alaihissalam, doa saat kita sedih dan sedang kesulitan",
    sceneIds: ["09-doa", "10-pantai"],
  },
  {
    id: "Short-nuh-1-kapal",
    storyId: "nuh",
    title: "Nabi Nuh Membuat Kapal",
    art: "doa",
    introTopic: "Nabi Nuh 'alaihissalam yang sabar membuat kapal besar, walaupun diejek kaumnya",
    sceneIds: ["03-perintah", "04-ejekan"],
  },
  {
    id: "Short-nuh-2-doa",
    storyId: "nuh",
    title: "Doa Nabi Nuh Saat Berlayar",
    art: "doa",
    introTopic: "doa Nabi Nuh 'alaihissalam saat berlayar, doa agar perjalanan kita diberkahi",
    sceneIds: ["07-doa", "08-surut"],
  },
  {
    id: "Short-ibrahim-api-1-api-dingin",
    storyId: "ibrahim-api",
    title: "Api yang Menjadi Dingin",
    art: "doa",
    introTopic: "api besar yang menjadi dingin, dari kisah Nabi Ibrahim 'alaihissalam",
    sceneIds: ["08-api", "10-dingin"],
  },
  {
    id: "Short-ibrahim-api-2-tawakal",
    storyId: "ibrahim-api",
    title: "Kalimat Tawakal",
    art: "doa",
    introTopic: "kalimat tawakal Nabi Ibrahim 'alaihissalam, yang bisa kita ucapkan saat merasa takut",
    sceneIds: ["09-doa", "11-selamat"],
  },
  {
    id: "Short-ibrahim-ismail-1-anak-sabar",
    storyId: "ibrahim-ismail",
    title: "Anak yang Sabar & Taat",
    art: "doa",
    introTopic: "Nabi Ismail 'alaihissalam, anak yang sangat sabar dan taat kepada Allah",
    sceneIds: ["06-tanya", "07-jawab"],
  },
  {
    id: "Short-ibrahim-ismail-2-doa",
    storyId: "ibrahim-ismail",
    title: "Doa Minta Anak Saleh",
    art: "doa",
    introTopic: "doa Nabi Ibrahim 'alaihissalam, doa agar kita menjadi anak yang saleh",
    sceneIds: ["03-doa", "04-kabar"],
  },
  {
    id: "Short-musa-laut-1-laut-terbelah",
    storyId: "musa-laut",
    title: "Laut yang Terbelah",
    art: "doa",
    introTopic: "laut yang terbelah menjadi jalan, dari kisah Nabi Musa 'alaihissalam",
    sceneIds: ["08-tepi", "09-tongkat", "10-jalan"],
  },
  {
    id: "Short-musa-laut-2-doa",
    storyId: "musa-laut",
    title: "Doa Nabi Musa",
    art: "doa",
    introTopic: "doa Nabi Musa 'alaihissalam, doa saat kita akan belajar, atau menghadapi hal yang sulit",
    sceneIds: ["03-diutus", "04-doa"],
  },
  {
    id: "Short-musa-khidir-1-ikan",
    storyId: "musa-khidir",
    title: "Ikan yang Menjadi Tanda",
    art: "doa",
    introTopic: "seekor ikan yang menjadi tanda, dari kisah Nabi Musa 'alaihissalam dan Khidir",
    sceneIds: ["04-ikan", "05-kembali"],
  },
  {
    id: "Short-musa-khidir-2-doa",
    storyId: "musa-khidir",
    title: "Doa Agar Ilmu Bertambah",
    art: "doa",
    introTopic: "doa agar ilmu kita bertambah, dari kisah Nabi Musa 'alaihissalam yang semangat menuntut ilmu",
    sceneIds: ["07-perahu", "13-doa"],
  },
  {
    id: "Short-yusuf-1-mimpi",
    storyId: "yusuf",
    title: "Mimpi Sebelas Bintang",
    art: "stars",
    introTopic: "mimpi Nabi Yusuf 'alaihissalam, sebelas bintang yang akhirnya menjadi nyata",
    sceneIds: ["02-mimpi", "11-terwujud"],
  },
  {
    id: "Short-yusuf-2-doa",
    storyId: "yusuf",
    title: "Memaafkan & Doa Nabi Yusuf",
    art: "doa",
    introTopic: "Nabi Yusuf 'alaihissalam yang memaafkan saudara-saudaranya, dan doa beliau di dalam Al-Qur'an",
    sceneIds: ["10-maaf", "12-doa"],
  },
  {
    id: "Short-ayyub-1-air-sejuk",
    storyId: "ayyub",
    title: "Hentakkan Kakimu!",
    art: "doa",
    introTopic: "air sejuk yang memancar dari tanah, dari kisah Nabi Ayyub 'alaihissalam yang sangat sabar",
    sceneIds: ["06-hentak", "07-sembuh"],
  },
  {
    id: "Short-ayyub-2-doa",
    storyId: "ayyub",
    title: "Doa Nabi Ayyub",
    art: "doa",
    introTopic: "doa Nabi Ayyub 'alaihissalam, doa yang bisa kita baca saat sedang sakit",
    sceneIds: ["04-sabar", "05-doa"],
  },
  {
    id: "Short-sulaiman-hudhud-1-kabar",
    storyId: "sulaiman-hudhud",
    title: "Hud-hud yang Jujur",
    art: "doa",
    introTopic: "burung Hud-hud yang berani berkata jujur kepada Nabi Sulaiman 'alaihissalam",
    sceneIds: ["04-kabar", "06-surat"],
  },
  {
    id: "Short-sulaiman-hudhud-2-karunia",
    storyId: "sulaiman-hudhud",
    title: "Secepat Kedipan Mata",
    art: "doa",
    introTopic: "singgasana yang datang sebelum mata berkedip, dan ucapan syukur Nabi Sulaiman 'alaihissalam",
    sceneIds: ["09-singgasana", "10-doa"],
  },
  {
    id: "Short-dawud-1-besi",
    storyId: "dawud",
    title: "Besi Menjadi Lunak",
    art: "doa",
    introTopic: "gunung, burung, dan besi yang menjadi lunak, keistimewaan dari Allah untuk Nabi Dawud 'alaihissalam",
    sceneIds: ["08-gunung", "09-besi"],
  },
  {
    id: "Short-dawud-2-doa",
    storyId: "dawud",
    title: "Doa Minta Sabar",
    art: "doa",
    introTopic: "doa minta kesabaran, dari kisah Nabi Dawud 'alaihissalam dan Jalut",
    sceneIds: ["04-sedikit", "05-doa"],
  },
  {
    id: "Short-zakariya-1-kabar",
    storyId: "zakariya",
    title: "Doa Saat Sudah Sangat Tua, Dikabulkan?",
    art: "stars",
    introTopic: "kabar gembira untuk Nabi Zakariya 'alaihissalam, yang berdoa walaupun sudah sangat tua",
    sceneIds: ["06-kabar", "07-mudah"],
    outro: { id: "short-outro-amal", text: "" },
  },
  {
    id: "Short-zakariya-2-doa",
    storyId: "zakariya",
    title: "Doa Apa yang Dibaca dengan Suara Lembut?",
    art: "doa",
    introTopic: "doa Nabi Zakariya 'alaihissalam, doa yang dibaca dengan suara lembut",
    sceneIds: ["04-berdoa", "05-doa"],
    outro: { id: "short-outro-amal", text: "" },
  },
  {
    id: "Short-syuaib-1-timbangan",
    storyId: "syuaib",
    title: "Timbangannya Curang?",
    art: "doa",
    introTopic: "timbangan yang curang di negeri Madyan, dan nasihat Nabi Syu'aib 'alaihissalam",
    sceneIds: ["03-curang", "04-seruan"],
    outro: { id: "short-outro-amal", text: "" },
  },
  {
    id: "Short-syuaib-2-tawakal",
    storyId: "syuaib",
    title: "Ucapan Penenang Hati?",
    art: "doa",
    introTopic: "ucapan Nabi Syu'aib 'alaihissalam, kalimat tawakal yang indah untuk dihafalkan",
    sceneIds: ["07-perbaikan", "08-doa"],
    outro: { id: "short-outro-amal", text: "" },
  },
  {
    id: "Short-musa-bayi-1-peti",
    storyId: "musa-bayi",
    title: "Siapa Penjaga Bayi Itu?",
    art: "chest",
    introTopic: "bayi di dalam peti yang terapung di sungai, dari kisah Nabi Musa 'alaihissalam",
    sceneIds: ["03-ilham", "04-peti"],
    // Penutup khusus: pesan keselamatan (jangan ditiru) + akhir kisah
    outro: {
      id: "short-outro-musa-bayi-1",
      text:
        "Bayi itu selamat, dan kembali kepada ibunya. Ingat ya, ini ilham khusus dari Allah, jangan ditiru! " +
        "Yuk, ucapkan subhanallah bersama Ghu! Subhanallah! Sampai jumpa lagi teman-teman, ilal liqo!",
    },
  },
  {
    id: "Short-musa-bayi-2-janji",
    storyId: "musa-bayi",
    title: "Janji Siapa yang Benar?",
    art: "stars",
    introTopic: "janji Allah yang selalu benar, dari kisah Nabi Musa 'alaihissalam, yang saat bayi dihanyutkan di sungai lalu selamat",
    sceneIds: ["08-kembali", "09-ayat"],
    outro: { id: "short-outro-amal", text: "" },
  },
  {
    id: "Short-shalih-1-giliran",
    storyId: "shalih",
    title: "Unta Punya Giliran?",
    art: "camel",
    introTopic: "unta betina yang punya giliran minum sendiri, dari kisah Nabi Shalih 'alaihissalam",
    sceneIds: ["06-unta", "07-giliran"],
    // Penutup khusus: menjawab pertanyaan "apakah mereka mau taat?" + pesan sabar menunggu giliran
    outro: {
      id: "short-outro-shalih-1",
      text:
        "Sayangnya, mereka tidak mau taat. Kalau kita, sabar menunggu giliran, ya! " +
        "Yuk, ucapkan subhanallah bersama Ghu! Subhanallah! Sampai jumpa lagi teman-teman, ilal liqo!",
    },
  },
  {
    id: "Short-shalih-2-dekat",
    storyId: "shalih",
    title: "Siapa yang Selalu Dekat?",
    art: "stars",
    introTopic: "Allah yang Maha Dekat dan mengabulkan doa, dari nasihat Nabi Shalih 'alaihissalam",
    sceneIds: ["03-seruan", "04-dekat"],
    outro: { id: "short-outro-amal", text: "" },
  },
  {
    id: "Short-hud-1-awan",
    storyId: "hud",
    title: "Hujan, atau Bukan?",
    art: "cloud",
    introTopic: "awan besar yang disangka hujan, dari kisah Nabi Hud 'alaihissalam dan kaum 'Ad",
    sceneIds: ["08-awan", "09-angin"],
    // Penutup khusus: ditutup dengan harapan (Nabi Hud & orang beriman diselamatkan, QS. Hud: 58)
    outro: {
      id: "short-outro-hud-1",
      text:
        "Nabi Hud dan orang-orang yang beriman, diselamatkan Allah dengan rahmat-Nya. " +
        "Yuk, ucapkan subhanallah bersama Ghu! Subhanallah! Sampai jumpa lagi teman-teman, ilal liqo!",
    },
  },
  {
    id: "Short-hud-2-doa",
    storyId: "hud",
    title: "Doa Apa Saat Angin?",
    art: "cloud",
    introTopic: "doa yang dibaca Nabi Muhammad shallallahu 'alaihi wa sallam, saat angin bertiup kencang",
    sceneIds: ["11-khawatir", "12-doa"],
    outro: { id: "short-outro-amal", text: "" },
  },
  {
    id: "Short-adam-1-pohon",
    storyId: "adam",
    title: "Pohon Apa Itu?",
    art: "tree",
    introTopic: "satu pohon yang tidak boleh didekati, dari kisah Nabi Adam 'alaihissalam",
    sceneIds: ["06-surga", "07-bisikan"],
    // Penutup khusus: ditutup dengan harapan (tobat diterima, QS. Al-Baqarah: 37)
    outro: {
      id: "short-outro-adam-1",
      cta: "Yuk, ucapkan Alhamdulillah!",
      text:
        "Nabi Adam lupa, dan mereka berdua memakan dari pohon itu. Lalu, keduanya memohon ampun kepada Allah. Dan Allah menerima tobatnya. " +
        "Yuk, ucapkan alhamdulillah bersama Ghu! Alhamdulillah! Sampai jumpa lagi teman-teman, ilal liqo!",
    },
  },
  {
    id: "Short-adam-2-doa",
    storyId: "adam",
    title: "Doa Saat Berbuat Salah",
    art: "stars",
    introTopic: "doa pendek saat kita berbuat salah, dari kisah Nabi Adam 'alaihissalam",
    sceneIds: ["09-mengaku", "10-doa"],
    outro: { id: "short-outro-amal", text: "" },
  },
];

export const shortIntroId = (short: ShortDef) => `${short.id}-intro`;

export const shortIntroText = (short: ShortDef) => pembuka(short.introTopic) + "Yuk, kita simak!";

export const SHORT_OUTRO_ID = "short-outro";
export const SHORT_OUTRO_TEXT =
  "Jangan lupa follow akun aku ini, dan subscribe juga channel aku, " +
  "serta jangan lupa nonton video full-nya juga, ya. " +
  "Sampai jumpa lagi teman-teman, ilal liqo!";

// Penutup Shorts dengan CTA amal (bukan ajakan follow/klik), keputusan rapat 2026-51 untuk audiens anak.
export const SHORT_OUTRO_AMAL_ID = "short-outro-amal";
export const SHORT_OUTRO_AMAL_TEXT =
  "Yuk, ucapkan subhanallah bersama Ghu! Subhanallah! " + "Sampai jumpa lagi teman-teman, ilal liqo!";

export const shortOutro = (short: ShortDef) =>
  short.outro ? { id: short.outro.id, text: short.outro.text || SHORT_OUTRO_AMAL_TEXT } : { id: SHORT_OUTRO_ID, text: SHORT_OUTRO_TEXT };
