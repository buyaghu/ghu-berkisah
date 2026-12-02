import type { Story } from "../types";
import { pembuka } from "./common";

// Kisah Nabi Sulaiman 'alaihissalam & burung Hud-hud
//
// Pedoman sumber: alur kisah hanya dari Al-Qur'an, QS. An-Naml: 16–17 dan 20–44
// (terjemahan mengikuti makna terjemahan Kemenag, disederhanakan untuk anak).
//
// Detail israiliyyat / tanpa dalil TIDAK dipakai: nama ratu Saba (tidak disebut di Al-Qur'an),
// nama "orang yang mempunyai ilmu dari Kitab" (tidak disebut di Al-Qur'an; ulama berbeda pendapat),
// isi dan jumlah hadiah, kemampuan Hud-hud mencari air, serta rincian ukuran singgasana dan istana.
// Naskah menyebut terang-terangan bahwa Al-Qur'an tidak menyebut nama mereka.
//
// Catatan adab: Nabi Sulaiman TIDAK digambarkan (tanpa wajah, tubuh, siluet, bayangan, tangan).
// Ratu Saba, para pembesar, jin, dan manusia lain juga tidak digambar. Yang digambar hanya
// lingkungan dan benda: istana, burung-burung (hewan), Hud-hud, gurun, kota Saba, matahari,
// surat bersegel, peti hadiah, singgasana kosong, dan lantai kaca istana. Satu-satunya karakter
// yang digambar adalah Ghu sang narator.

export const sulaimanHudhud: Story = {
  id: "sulaiman-hudhud",
  title: "Kisah Nabi Sulaiman & Burung Hud-hud",
  subtitle: "Kabar dari Negeri Saba",
  titlePhrase: "Nabi Sulaiman 'alaihissalam",
  introHook: {
    phrase: "Ada seekor burung",
    art: "hudhud",
    cardPhrase: "sebuah berita penting",
    cardTitle: "Kabar dari negeri Saba!",
  },
  accent: "#2F7FA8",
  sources: [
    "QS. An-Naml: 16–17 (Nabi Sulaiman diajari bahasa burung; bala tentaranya dari jin, manusia, dan burung)",
    "QS. An-Naml: 20–21 (Nabi Sulaiman memeriksa burung-burung; Hud-hud tidak ada)",
    "QS. An-Naml: 22–26 (berita dari negeri Saba: ratu, singgasana besar, menyembah matahari)",
    "QS. An-Naml: 27–31 (surat Nabi Sulaiman, dibuka dengan Bismillahirrahmanirrahim)",
    "QS. An-Naml: 35–36 (hadiah dari ratu Saba)",
    "QS. An-Naml: 38–40 (singgasana datang sebelum mata berkedip; ini karunia Tuhanku)",
    "QS. An-Naml: 41–44 (istana berlantai kaca; ratu Saba berserah diri kepada Allah)",
  ],
  scenes: [
    {
      id: "01-intro",
      visual: "intro",
      text:
        pembuka("Nabi Sulaiman 'alaihissalam dan burung Hud-hud") +
        "Ada seekor burung kecil yang terbang jauh sekali, lalu pulang membawa sebuah berita penting. " +
        "Berita apa, ya? Yuk, kita simak kisahnya!",
      sfx: [
        { sound: "ding", at: 0.3, volume: 0.5 },
        { sound: "sparkle", at: { phrase: "Ada seekor burung" }, volume: 0.6 },
        { sound: "sparkle", at: { phrase: "sebuah berita penting" }, volume: 0.6 },
      ],
    },
    {
      id: "02-periksa",
      visual: "kingdom",
      label: "Memeriksa Burung-burung",
      sumber: "QS. An-Naml: 16–17, 20",
      text:
        "Teman-teman, Nabi Sulaiman 'alaihissalam adalah nabi sekaligus raja. " +
        "Allah mengajari beliau bahasa burung, dan bala tentara beliau terdiri dari jin, manusia, dan burung-burung. " +
        "Suatu hari, Nabi Sulaiman memeriksa burung-burung. " +
        "Beliau berkata: mengapa aku tidak melihat Hud-hud? Apakah dia tidak hadir?",
      shots: [
        {
          phrase: "Allah mengajari beliau",
          visual: "book",
          card: { title: "Diajari bahasa burung", subtitle: "QS. An-Naml: 16" },
        },
        { phrase: "Suatu hari", visual: "birds" },
        { phrase: "Beliau berkata", visual: "emptyBranch" },
      ],
      sfx: [
        { sound: "burung", at: 0, volume: 0.3 },
        { sound: "ding", at: { phrase: "Allah mengajari beliau" }, volume: 0.45 },
        { sound: "pop", at: { phrase: "mengapa aku tidak melihat" }, volume: 0.5 },
      ],
    },
    {
      id: "03-alasan",
      visual: "emptyBranch",
      label: "Di Mana Hud-hud?",
      sumber: "QS. An-Naml: 21",
      text:
        "Nabi Sulaiman berkata, Hud-hud akan dihukum, kecuali jika ia datang dengan membawa alasan yang jelas. " +
        "Teman-teman, lihat, ya. Walaupun beliau seorang raja, Nabi Sulaiman tetap mau mendengar alasan dulu. " +
        "Itulah sikap yang adil.",
      shots: [
        {
          phrase: "Teman-teman, lihat",
          visual: "book",
          card: { title: "Mendengar alasan dulu", subtitle: "QS. An-Naml: 21" },
        },
      ],
      sfx: [
        { sound: "angin", at: 0, volume: 0.2 },
        { sound: "dung", at: { phrase: "akan dihukum" }, volume: 0.4 },
        { sound: "sparkle", at: { phrase: "sikap yang adil" }, volume: 0.5 },
      ],
    },
    {
      id: "04-kabar",
      visual: "hudhudFly",
      label: "Hud-hud Datang",
      sumber: "QS. An-Naml: 22",
      text:
        "Tidak lama kemudian, datanglah Hud-hud. " +
        "Hud-hud berkata: aku telah mengetahui sesuatu yang belum engkau ketahui. " +
        "Aku datang kepadamu dari negeri Saba, membawa berita yang meyakinkan. " +
        "Masya Allah, teman-teman. Hud-hud hanya burung kecil, tetapi ia berani berkata jujur di depan seorang raja.",
      shots: [
        { phrase: "Hud-hud berkata", visual: "hudhudReturn" },
        {
          phrase: "Aku datang kepadamu",
          visual: "book",
          card: { title: "Berita dari negeri Saba", subtitle: "QS. An-Naml: 22" },
        },
        { phrase: "Masya Allah", visual: "hudhudReturn" },
      ],
      sfx: [
        { sound: "angin", at: 0.4, volume: 0.45 },
        { sound: "burung", at: { phrase: "Hud-hud berkata" }, volume: 0.35 },
        { sound: "sparkle", at: { phrase: "Masya Allah" }, volume: 0.55 },
      ],
    },
    {
      id: "05-saba",
      visual: "saba",
      label: "Negeri Saba",
      sumber: "QS. An-Naml: 23–26",
      text:
        "Hud-hud bercerita: di negeri Saba, ada seorang ratu yang memerintah mereka. " +
        "Al-Qur'an tidak menyebutkan namanya. Ratu itu diberi banyak sekali nikmat, dan punya singgasana yang besar. " +
        "Tetapi sayang sekali, ratu itu dan kaumnya menyembah matahari, bukan menyembah Allah. " +
        "Hud-hud heran: mengapa mereka tidak menyembah Allah, yang mengetahui apa yang tersembunyi di langit dan di bumi? " +
        "Allah, tidak ada tuhan selain Dia, Tuhan yang mempunyai Arsy yang agung.",
      shots: [
        { phrase: "Al-Qur'an tidak menyebutkan", visual: "sabaThrone" },
        { phrase: "Tetapi sayang sekali", visual: "sabaSun" },
        {
          phrase: "Allah, tidak ada tuhan",
          visual: "book",
          card: { title: "Tidak ada tuhan selain Allah", subtitle: "QS. An-Naml: 26" },
        },
      ],
      sfx: [
        { sound: "ding", at: { phrase: "ada seorang ratu" }, volume: 0.4 },
        { sound: "sparkle", at: { phrase: "singgasana yang besar" }, volume: 0.5 },
        { sound: "dung", at: { phrase: "menyembah matahari" }, volume: 0.4 },
        { sound: "ding", at: { phrase: "Allah, tidak ada tuhan" }, volume: 0.5 },
      ],
    },
    {
      id: "06-surat",
      visual: "letter",
      label: "Surat Nabi Sulaiman",
      sumber: "QS. An-Naml: 27–28",
      text:
        "Nabi Sulaiman tidak langsung percaya, dan tidak langsung menolak. Beliau berkata: " +
        "akan kami lihat, apakah engkau benar, atau termasuk yang berdusta. " +
        "Teman-teman, kalau mendengar berita, kita periksa dulu kebenarannya, ya. " +
        "Lalu Nabi Sulaiman menulis sebuah surat, dan berkata: pergilah dengan membawa suratku ini, jatuhkan kepada mereka, lalu perhatikan apa yang mereka bicarakan.",
      shots: [
        {
          phrase: "Teman-teman, kalau mendengar",
          visual: "book",
          card: { title: "Periksa dulu beritanya", subtitle: "QS. An-Naml: 27" },
        },
        { phrase: "Lalu Nabi Sulaiman menulis", visual: "letter" },
        { phrase: "pergilah dengan membawa", visual: "letterFly" },
      ],
      sfx: [
        { sound: "ding", at: { phrase: "akan kami lihat" }, volume: 0.45 },
        { sound: "pop", at: { phrase: "menulis sebuah surat" }, volume: 0.5 },
        { sound: "angin", at: { phrase: "pergilah dengan membawa" }, volume: 0.5 },
      ],
    },
    {
      id: "07-bismillah",
      visual: "letterOpen",
      label: "Bismillahirrahmanirrahim",
      sumber: "QS. An-Naml: 29–31",
      text:
        "Hud-hud pun terbang ke negeri Saba, dan menjatuhkan surat itu. " +
        "Ratu Saba berkata: wahai para pembesar, telah sampai kepadaku sebuah surat yang mulia. " +
        "Surat ini dari Sulaiman, dan isinya: Bismillahirrahmanirrahim. " +
        "Janganlah kamu sombong kepadaku, dan datanglah kepadaku sebagai orang-orang yang berserah diri. " +
        "Masya Allah, teman-teman. Surat Nabi Sulaiman dibuka dengan Bismillah. Yuk, kita juga biasakan memulai sesuatu dengan Bismillah!",
      shots: [
        { phrase: "Hud-hud pun terbang", visual: "letterFly" },
        { phrase: "Ratu Saba berkata", visual: "letterOpen" },
        {
          phrase: "Masya Allah, teman-teman",
          visual: "book",
          card: { title: "Dibuka dengan Bismillah", subtitle: "QS. An-Naml: 30" },
        },
      ],
      sfx: [
        { sound: "angin", at: 0.3, volume: 0.45 },
        { sound: "pop", at: { phrase: "menjatuhkan surat itu" }, volume: 0.5 },
        { sound: "sparkle", at: { phrase: "Bismillahirrahmanirrahim" }, volume: 0.7 },
        { sound: "sparkle", at: { phrase: "Yuk, kita juga" }, volume: 0.5 },
      ],
    },
    {
      id: "08-hadiah",
      visual: "gifts",
      label: "Hadiah dari Saba",
      sumber: "QS. An-Naml: 35–36",
      text:
        "Ratu Saba bermusyawarah dengan para pembesarnya. Lalu ia mengirim hadiah kepada Nabi Sulaiman. " +
        "Tetapi Nabi Sulaiman tidak tergiur dengan harta. Beliau berkata: " +
        "apa yang Allah berikan kepadaku, lebih baik daripada apa yang Allah berikan kepadamu. " +
        "Teman-teman, Nabi Sulaiman ingin mereka menyembah Allah, bukan ingin hadiah.",
      shots: [
        {
          phrase: "apa yang Allah berikan",
          visual: "book",
          card: { title: "Karunia Allah lebih baik", subtitle: "QS. An-Naml: 36" },
        },
        { phrase: "Teman-teman, Nabi Sulaiman", visual: "gifts" },
      ],
      sfx: [
        { sound: "pop", at: { phrase: "mengirim hadiah" }, volume: 0.5 },
        { sound: "sparkle", at: { phrase: "mengirim hadiah" }, volume: 0.4 },
        { sound: "ding", at: { phrase: "apa yang Allah berikan" }, volume: 0.45 },
      ],
    },
    {
      id: "09-singgasana",
      visual: "throneEmpty",
      label: "Secepat Kedipan Mata",
      sumber: "QS. An-Naml: 38–40",
      text:
        "Nabi Sulaiman bertanya: siapakah di antara kalian yang sanggup membawa singgasana ratu itu kepadaku, sebelum mereka datang? " +
        "Ifrit dari golongan jin berkata: aku sanggup membawanya, sebelum engkau berdiri dari tempat dudukmu. " +
        "Lalu seorang yang mempunyai ilmu dari Kitab berkata: aku akan membawanya, sebelum matamu berkedip! " +
        "Al-Qur'an tidak menyebutkan nama orang itu. " +
        "Dan masya Allah! Singgasana itu sudah ada di hadapan Nabi Sulaiman! Semua itu terjadi dengan izin Allah.",
      shots: [
        {
          phrase: "Ifrit dari golongan jin",
          visual: "book",
          card: { title: "Sebelum engkau berdiri", subtitle: "QS. An-Naml: 39" },
        },
        {
          phrase: "Lalu seorang yang mempunyai",
          visual: "book",
          card: { title: "Sebelum matamu berkedip!", subtitle: "QS. An-Naml: 40" },
        },
        { phrase: "Dan masya Allah", visual: "throneAppear" },
      ],
      sfx: [
        { sound: "ding", at: { phrase: "Nabi Sulaiman bertanya" }, volume: 0.45 },
        { sound: "dung", at: { phrase: "Ifrit dari golongan jin" }, volume: 0.4 },
        { sound: "ding", at: { phrase: "sebelum matamu berkedip" }, volume: 0.5 },
        { sound: "angin", at: { phrase: "Dan masya Allah" }, volume: 0.5 },
        { sound: "sparkle", at: { phrase: "Singgasana itu sudah ada" }, volume: 0.7 },
      ],
    },
    {
      id: "10-doa",
      visual: "doa",
      label: "Ini Karunia Tuhanku",
      text:
        "Ketika melihat singgasana itu, Nabi Sulaiman tidak sombong. Beliau berkata: " +
        "Haadzaa min fadhli rabbii. " +
        "Artinya: ini termasuk karunia Tuhanku, untuk mengujiku, apakah aku bersyukur atau mengingkari nikmat-Nya. " +
        "Teman-teman, kalau kita mendapat nikmat, yuk kita ucapkan: Haadzaa min fadhli rabbii. Ini karunia dari Allah.",
      doa: {
        arab: "هَٰذَا مِن فَضْلِ رَبِّي",
        latin: "Haadzaa min fadhli rabbii",
        arti: "Ini termasuk karunia Tuhanku, untuk mengujiku, apakah aku bersyukur atau mengingkari (nikmat-Nya).",
        sumber: "QS. An-Naml: 40",
        glowPhrase: "yuk kita ucapkan",
      },
      sfx: [
        { sound: "sparkle", at: { phrase: "Haadzaa" }, volume: 0.5 },
        { sound: "sparkle", at: { phrase: "yuk kita ucapkan" }, volume: 0.7 },
      ],
    },
    {
      id: "11-istana",
      visual: "glassPalace",
      label: "Istana Berlantai Kaca",
      sumber: "QS. An-Naml: 41–44",
      text:
        "Akhirnya, ratu Saba datang. Ia ditanya: seperti inikah singgasanamu? Ia menjawab: seakan-akan ini singgasanaku. " +
        "Lalu ia dipersilakan masuk ke istana. Ia mengira lantainya kolam air, padahal lantai itu licin dari kaca! " +
        "Ratu Saba pun sadar. Ia berkata: ya Tuhanku, sungguh aku telah menzalimi diriku sendiri. " +
        "Aku berserah diri bersama Sulaiman, kepada Allah, Tuhan seluruh alam. Alhamdulillah!",
      shots: [
        { phrase: "Ia ditanya", visual: "throneAppear" },
        { phrase: "Lalu ia dipersilakan", visual: "glassPalace" },
        {
          phrase: "Ratu Saba pun sadar",
          visual: "book",
          card: { title: "Berserah diri kepada Allah", subtitle: "QS. An-Naml: 44" },
        },
        { phrase: "Alhamdulillah", visual: "glassPalace" },
      ],
      sfx: [
        { sound: "ding", at: { phrase: "seperti inikah" }, volume: 0.45 },
        { sound: "splash", at: { phrase: "kolam air" }, volume: 0.35 },
        { sound: "sparkle", at: { phrase: "dari kaca" }, volume: 0.6 },
        { sound: "sparkle", at: { phrase: "Alhamdulillah" }, volume: 0.7 },
      ],
    },
    {
      id: "12-hikmah",
      visual: "hikmah",
      text:
        "Nah, teman-teman, apa saja hikmah yang bisa kita petik dari kisah ini? " +
        "Pertama, berani berkata jujur, seperti burung Hud-hud. " +
        "Kedua, periksa dulu setiap berita yang kita dengar. " +
        "Ketiga, mulailah segala sesuatu dengan Bismillah. " +
        "Dan keempat, semua nikmat adalah karunia Allah, maka kita bersyukur dan tidak sombong.",
      hikmah: [
        { icon: "heart", title: "Berani jujur", phrase: "Pertama" },
        { icon: "light", title: "Periksa dulu beritanya", phrase: "Kedua" },
        { icon: "star", title: "Mulai dengan Bismillah", phrase: "Ketiga" },
        { icon: "hands", title: "Bersyukur, tidak sombong", phrase: "keempat" },
      ],
      sfx: [
        { sound: "ding", at: { phrase: "Pertama" }, volume: 0.6 },
        { sound: "ding", at: { phrase: "Kedua" }, volume: 0.6 },
        { sound: "ding", at: { phrase: "Ketiga" }, volume: 0.6 },
        { sound: "ding", at: { phrase: "keempat" }, volume: 0.6 },
      ],
    },
    {
      id: "13-tebak",
      visual: "quiz",
      label: "Ayo Tebak!",
      text:
        "Sekarang, ayo kita main tebak-tebakan! " +
        "Burung apa yang membawa kabar dari negeri Saba kepada Nabi Sulaiman? " +
        "Pilihannya: Merpati. Hud-hud. Elang. " +
        "Coba tebak dulu, teman-teman... " +
        "Jawabannya adalah, burung Hud-hud! Hebat! " +
        "Kisah ini ada di dalam surat An-Naml, yang artinya semut.",
      quiz: {
        question: "Burung apa yang membawa kabar dari negeri Saba?",
        options: ["Merpati", "Hud-hud", "Elang"],
        answer: 1,
        revealPhrase: "Jawabannya adalah",
      },
      sfx: [
        { sound: "pop", at: { phrase: "Merpati." }, volume: 0.5 },
        { sound: "pop", at: { phrase: "Hud-hud." }, volume: 0.5 },
        { sound: "pop", at: { phrase: "Elang." }, volume: 0.5 },
        { sound: "yay", at: { phrase: "Hebat" }, volume: 0.5 },
      ],
    },
    {
      id: "14-penutup",
      visual: "outro",
      text:
        "Semoga Allah menjadikan kita anak-anak yang jujur, rajin mengucap Bismillah, dan pandai bersyukur. Aamiin. " +
        "Teman-teman, hari ini, coba ucapkan Haadzaa min fadhli rabbii, setiap kali kita mendapat nikmat, ya. " +
        "Sampai jumpa di kisah nabi berikutnya, bersama Ghu! " +
        "Wassalamu'alaikum warahmatullahi wabarakatuh!",
      sfx: [
        { sound: "sparkle", at: { phrase: "Aamiin" }, volume: 0.6 },
        { sound: "ding", at: { phrase: "Sampai jumpa" }, volume: 0.5 },
      ],
    },
  ],
};
