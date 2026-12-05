import type { Story } from "../types";
import { pembuka } from "./common";

// Kisah Nabi Dawud 'alaihissalam & Jalut
//
// Pedoman sumber: alur kisah hanya dari Al-Qur'an, QS. Al-Baqarah: 246–251, ditambah karunia Nabi Dawud
// dari QS. Saba': 10–11, QS. Al-Anbiya': 79–80, QS. An-Nisa': 163, dan hadits shahih HR. Bukhari no. 2072
// (Nabi Dawud makan dari hasil kerja tangannya sendiri). Terjemahan mengikuti makna terjemahan Kemenag,
// disederhanakan untuk anak.
//
// Detail israiliyyat / tanpa dalil TIDAK dipakai: nama nabi Bani Israil yang mengangkat Thalut (tidak disebut
// di Al-Qur'an), umur dan pekerjaan Dawud saat itu, ketapel dan batu, tinggi badan Jalut, jumlah pasukan,
// serta rincian isi tabut. Naskah menyebut terang-terangan bahwa Al-Qur'an tidak menyebutkan nama nabi itu
// dan tidak menceritakan cara Dawud mengalahkan Jalut.
//
// Catatan adab: Nabi Dawud TIDAK digambarkan (tanpa wajah, tubuh, siluet, bayangan, tangan). Thalut, pasukan,
// Jalut, dan manusia lain juga tidak digambar. Pasukan hanya digambarkan lewat panji-panji, debu, dan
// jejak kaki. Yang digambar: sungai, padang, panji, gunung, burung, besi, dan baju besi.
// Satu-satunya karakter yang digambar adalah Ghu sang narator.

export const dawud: Story = {
  id: "dawud",
  title: "Kisah Nabi Dawud & Jalut",
  subtitle: "Kelompok Kecil yang Sabar",
  titlePhrase: "Nabi Dawud 'alaihissalam",
  introHook: {
    phrase: "Ada sebuah pasukan kecil",
    art: "stars",
    cardPhrase: "pasukan yang sangat besar",
    cardTitle: "Siapa yang menang?",
  },
  accent: "#3E7D5A",
  sources: [
    "QS. Al-Baqarah: 246–247 (Bani Israil meminta seorang raja; Allah memilih Thalut)",
    "QS. Al-Baqarah: 249 (ujian sungai; kelompok kecil mengalahkan kelompok besar dengan izin Allah)",
    "QS. Al-Baqarah: 250 (doa: Rabbanaa afrigh 'alainaa shabran)",
    "QS. Al-Baqarah: 251 (Dawud mengalahkan Jalut; Allah memberinya kerajaan dan hikmah)",
    "QS. An-Nisa': 163 (Allah memberikan Kitab Zabur kepada Nabi Dawud)",
    "QS. Saba': 10–11, QS. Shad: 18–19, dan QS. Al-Anbiya': 79–80 (gunung dan burung bertasbih bersama Nabi Dawud; besi dilunakkan; baju besi)",
    "HR. Bukhari no. 2072 (Nabi Dawud makan dari hasil kerja tangannya sendiri)",
  ],
  scenes: [
    {
      id: "01-intro",
      visual: "intro",
      text:
        pembuka("Nabi Dawud 'alaihissalam dan Jalut") +
        "Ada sebuah pasukan kecil, yang harus berhadapan dengan pasukan yang sangat besar. " +
        "Siapa yang menang, ya? Yuk, kita simak kisahnya!",
      sfx: [
        { sound: "ding", at: 0.3, volume: 0.5 },
        { sound: "sparkle", at: { phrase: "Ada sebuah pasukan kecil" }, volume: 0.6 },
        { sound: "sparkle", at: { phrase: "pasukan yang sangat besar" }, volume: 0.6 },
      ],
    },
    {
      id: "02-raja",
      visual: "palaceBanners",
      label: "Raja Pilihan Allah",
      sumber: "QS. Al-Baqarah: 246–247",
      text:
        "Teman-teman, dahulu, sesudah masa Nabi Musa, para pemuka Bani Israil datang kepada seorang nabi mereka. " +
        "Al-Qur'an tidak menyebutkan nama nabi itu. Mereka berkata: angkatlah seorang raja untuk kami, agar kami berjuang di jalan Allah. " +
        "Nabi itu berkata: Allah telah mengangkat Thalut menjadi raja kalian. " +
        "Sebagian mereka protes, karena Thalut bukan orang kaya. " +
        "Nabi mereka menjawab: Allah telah memilihnya, dan memberinya ilmu yang luas dan tubuh yang kuat.",
      shots: [
        {
          phrase: "Al-Qur'an tidak menyebutkan",
          visual: "book",
          card: { title: "Angkatlah seorang raja", subtitle: "QS. Al-Baqarah: 246" },
        },
        { phrase: "Nabi itu berkata", visual: "palaceBanners" },
        {
          phrase: "Nabi mereka menjawab",
          visual: "book",
          card: { title: "Ilmu yang luas & tubuh yang kuat", subtitle: "QS. Al-Baqarah: 247" },
        },
      ],
      sfx: [
        { sound: "ding", at: { phrase: "angkatlah seorang raja" }, volume: 0.45 },
        { sound: "pop", at: { phrase: "bukan orang kaya" }, volume: 0.45 },
        { sound: "sparkle", at: { phrase: "Allah telah memilihnya" }, volume: 0.55 },
      ],
    },
    {
      id: "03-sungai",
      visual: "riverMarch",
      label: "Ujian di Sungai",
      sumber: "QS. Al-Baqarah: 249",
      text:
        "Lalu Thalut berangkat bersama pasukannya. Thalut berkata: Allah akan menguji kalian dengan sebuah sungai. " +
        "Siapa yang meminum airnya, ia bukan pengikutku. Kecuali kalau hanya menciduk seciduk dengan tangannya. " +
        "Ternyata, kebanyakan dari mereka meminumnya. Hanya sedikit yang taat. " +
        "Teman-teman, taat itu kadang terasa berat, ya. Tapi orang yang sabar, akan tetap taat.",
      shots: [
        { phrase: "Thalut berkata", visual: "river" },
        {
          phrase: "Siapa yang meminum airnya",
          visual: "book",
          card: { title: "Ujian sebuah sungai", subtitle: "QS. Al-Baqarah: 249" },
        },
        { phrase: "Ternyata, kebanyakan", visual: "riverFew" },
        { phrase: "Teman-teman, taat itu", visual: "river" },
      ],
      sfx: [
        { sound: "angin", at: 0.2, volume: 0.25 },
        { sound: "derap", at: 0.4, volume: 0.3 },
        { sound: "splash", at: { phrase: "sebuah sungai" }, volume: 0.35 },
        { sound: "dung", at: { phrase: "kebanyakan dari mereka" }, volume: 0.4 },
        { sound: "sparkle", at: { phrase: "akan tetap taat" }, volume: 0.55 },
      ],
    },
    {
      id: "04-sedikit",
      visual: "bannersFew",
      label: "Kelompok Kecil",
      sumber: "QS. Al-Baqarah: 249",
      text:
        "Setelah menyeberangi sungai, pasukan yang tinggal sedikit itu melihat pasukan Jalut yang sangat besar. " +
        "Sebagian dari mereka berkata: kami tidak punya kekuatan hari ini, melawan Jalut dan bala tentaranya. " +
        "Tetapi orang-orang yang yakin akan bertemu Allah berkata: " +
        "betapa banyak kelompok kecil, dapat mengalahkan kelompok besar, dengan izin Allah. Dan Allah beserta orang-orang yang sabar.",
      shots: [
        { phrase: "Sebagian dari mereka", visual: "bannersMany" },
        { phrase: "Tetapi orang-orang", visual: "bannersFew" },
        {
          phrase: "betapa banyak kelompok kecil",
          visual: "book",
          card: { title: "Allah beserta orang yang sabar", subtitle: "QS. Al-Baqarah: 249" },
        },
      ],
      sfx: [
        { sound: "dung", at: { phrase: "sangat besar" }, volume: 0.45 },
        { sound: "derap", at: { phrase: "pasukan Jalut" }, volume: 0.35 },
        { sound: "angin", at: { phrase: "Sebagian dari mereka" }, volume: 0.35 },
        { sound: "ding", at: { phrase: "betapa banyak" }, volume: 0.5 },
        { sound: "sparkle", at: { phrase: "orang-orang yang sabar" }, volume: 0.6 },
      ],
    },
    {
      id: "05-doa",
      visual: "doa",
      label: "Doa Minta Sabar",
      text:
        "Ketika mereka maju menghadapi Jalut dan bala tentaranya, mereka berdoa: " +
        "Rabbanaa afrigh 'alainaa shabran, wa tsabbit aqdaamanaa, wanshurnaa 'alal qaumil kaafiriin. " +
        "Artinya: ya Tuhan kami, limpahkanlah kesabaran kepada kami, kukuhkanlah langkah kami, dan tolonglah kami. " +
        "Teman-teman, saat kita takut atau merasa berat, yuk kita berdoa minta kesabaran kepada Allah.",
      doa: {
        arab: "رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَثَبِّتْ أَقْدَامَنَا وَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
        latin: "Rabbanaa afrigh 'alainaa shabran wa tsabbit aqdaamanaa wanshurnaa 'alal qaumil kaafiriin",
        arti: "Ya Tuhan kami, limpahkanlah kesabaran kepada kami, kukuhkanlah langkah kami, dan tolonglah kami menghadapi orang-orang kafir.",
        sumber: "QS. Al-Baqarah: 250",
        glowPhrase: "yuk kita berdoa",
      },
      sfx: [
        { sound: "sparkle", at: { phrase: "Rabbanaa" }, volume: 0.5 },
        { sound: "sparkle", at: { phrase: "yuk kita berdoa" }, volume: 0.7 },
      ],
    },
    {
      id: "06-menang",
      visual: "bannersClash",
      label: "Dengan Izin Allah",
      sumber: "QS. Al-Baqarah: 251",
      text:
        "Maka, dengan izin Allah, mereka mengalahkan pasukan Jalut. " +
        "Dan Dawud, mengalahkan Jalut! " +
        "Al-Qur'an tidak menceritakan bagaimana caranya. Yang pasti, kemenangan itu datang dari Allah. " +
        "Masya Allah, teman-teman. Pasukan kecil yang sabar, ditolong oleh Allah.",
      shots: [
        { phrase: "Dan Dawud", visual: "bannersWin" },
        {
          phrase: "Al-Qur'an tidak menceritakan",
          visual: "book",
          card: { title: "Menang dengan izin Allah", subtitle: "QS. Al-Baqarah: 251" },
        },
        { phrase: "Masya Allah", visual: "bannersWin" },
      ],
      sfx: [
        { sound: "angin", at: 0.2, volume: 0.45 },
        { sound: "dung", at: { phrase: "mengalahkan pasukan Jalut" }, volume: 0.45 },
        { sound: "sparkle", at: { phrase: "Dan Dawud" }, volume: 0.7 },
        { sound: "yay", at: { phrase: "Masya Allah" }, volume: 0.35 },
      ],
    },
    {
      id: "07-zabur",
      visual: "palaceBanners",
      label: "Kerajaan & Hikmah",
      sumber: "QS. Al-Baqarah: 251 · An-Nisa': 163",
      text:
        "Setelah itu, Allah memberi Dawud kerajaan dan hikmah, dan mengajarinya apa yang Allah kehendaki. " +
        "Dawud pun menjadi nabi sekaligus raja. " +
        "Allah juga memberikan kepada Nabi Dawud sebuah kitab, yaitu kitab Zabur.",
      shots: [
        {
          phrase: "Dawud pun menjadi",
          visual: "book",
          card: { title: "Nabi sekaligus raja", subtitle: "QS. Al-Baqarah: 251" },
        },
        {
          phrase: "Allah juga memberikan",
          visual: "book",
          card: { title: "Kitab Zabur", subtitle: "QS. An-Nisa': 163" },
        },
      ],
      sfx: [
        { sound: "ding", at: { phrase: "kerajaan dan hikmah" }, volume: 0.45 },
        { sound: "sparkle", at: { phrase: "kitab Zabur" }, volume: 0.6 },
      ],
    },
    {
      id: "08-gunung",
      visual: "mountainsTasbih",
      label: "Gunung & Burung Bertasbih",
      sumber: "QS. Saba': 10 · Shad: 18–19",
      text:
        "Teman-teman, Nabi Dawud punya keistimewaan yang menakjubkan. " +
        "Allah berfirman: wahai gunung-gunung dan burung-burung, bertasbihlah berulang-ulang bersama Dawud! " +
        "Masya Allah. Ketika Nabi Dawud bertasbih memuji Allah, gunung-gunung dan burung-burung ikut bertasbih bersamanya. " +
        "Yuk, kita juga rajin bertasbih. Subhanallah!",
      shots: [
        {
          phrase: "Allah berfirman",
          visual: "book",
          card: { title: "Bertasbihlah bersama Dawud", subtitle: "QS. Saba': 10" },
        },
        { phrase: "Masya Allah", visual: "mountainsTasbih" },
        { phrase: "Yuk, kita juga", visual: "birdsTasbih" },
      ],
      sfx: [
        { sound: "burung", at: 0, volume: 0.3 },
        { sound: "ding", at: { phrase: "Allah berfirman" }, volume: 0.45 },
        { sound: "sparkle", at: { phrase: "ikut bertasbih" }, volume: 0.6 },
        { sound: "sparkle", at: { phrase: "Subhanallah" }, volume: 0.7 },
      ],
    },
    {
      id: "09-besi",
      visual: "ironGlow",
      label: "Besi Menjadi Lunak",
      sumber: "QS. Saba': 10–11 · Al-Anbiya': 80",
      text:
        "Keistimewaan yang lain: Allah melunakkan besi untuk Nabi Dawud. " +
        "Besi yang keras itu, menjadi lunak. " +
        "Allah mengajari Nabi Dawud membuat baju besi, dengan anyaman yang rapi dan ukuran yang pas. " +
        "Baju besi itu untuk melindungi manusia dalam peperangan. " +
        "Allah berfirman: maka apakah kalian bersyukur?",
      shots: [
        { phrase: "Besi yang keras itu", visual: "ironSoft" },
        { phrase: "Allah mengajari", visual: "armorRings" },
        {
          phrase: "Baju besi itu",
          visual: "book",
          card: { title: "Baju besi untuk melindungi", subtitle: "QS. Al-Anbiya': 80" },
        },
        { phrase: "Allah berfirman", visual: "armor" },
      ],
      sfx: [
        { sound: "dung", at: { phrase: "Besi yang keras" }, volume: 0.4 },
        { sound: "sparkle", at: { phrase: "menjadi lunak" }, volume: 0.6 },
        { sound: "pop", at: { phrase: "anyaman yang rapi" }, volume: 0.45 },
        { sound: "ding", at: { phrase: "apakah kalian bersyukur" }, volume: 0.5 },
      ],
    },
    {
      id: "10-bekerja",
      visual: "armor",
      label: "Makan dari Kerja Sendiri",
      sumber: "HR. Bukhari no. 2072",
      text:
        "Walaupun seorang raja, Nabi Dawud tetap bekerja. " +
        "Rasulullah shallallahu 'alaihi wasallam bersabda: tidak ada makanan yang lebih baik, daripada makanan dari hasil kerja tangan sendiri. " +
        "Dan Nabi Dawud makan dari hasil kerja tangannya sendiri. " +
        "Teman-teman, yuk kita juga rajin dan tidak malas, mulai dari membereskan mainan sendiri!",
      shots: [
        {
          phrase: "Rasulullah shallallahu",
          visual: "book",
          card: { title: "Makan dari hasil kerja sendiri", subtitle: "HR. Bukhari no. 2072" },
        },
        { phrase: "Teman-teman, yuk", visual: "toys" },
      ],
      sfx: [
        { sound: "ding", at: { phrase: "Rasulullah" }, volume: 0.45 },
        { sound: "sparkle", at: { phrase: "kerja tangannya sendiri" }, volume: 0.55 },
        { sound: "pop", at: { phrase: "membereskan mainan" }, volume: 0.5 },
      ],
    },
    {
      id: "11-hikmah",
      visual: "hikmah",
      text:
        "Nah, teman-teman, apa saja hikmah yang bisa kita petik dari kisah ini? " +
        "Pertama, tetap taat kepada Allah, walaupun sedang berat. " +
        "Kedua, Allah beserta orang-orang yang sabar. " +
        "Ketiga, kalau takut, berdoalah minta kesabaran kepada Allah. " +
        "Dan keempat, rajin bekerja dan tidak malas, seperti Nabi Dawud.",
      hikmah: [
        { icon: "heart", title: "Tetap taat", phrase: "Pertama" },
        { icon: "star", title: "Allah bersama yang sabar", phrase: "Kedua" },
        { icon: "hands", title: "Berdoa minta sabar", phrase: "Ketiga" },
        { icon: "sprout", title: "Rajin bekerja", phrase: "keempat" },
      ],
      sfx: [
        { sound: "ding", at: { phrase: "Pertama" }, volume: 0.6 },
        { sound: "ding", at: { phrase: "Kedua" }, volume: 0.6 },
        { sound: "ding", at: { phrase: "Ketiga" }, volume: 0.6 },
        { sound: "ding", at: { phrase: "keempat" }, volume: 0.6 },
      ],
    },
    {
      id: "12-tebak",
      visual: "quiz",
      label: "Ayo Tebak!",
      text:
        "Sekarang, ayo kita main tebak-tebakan! " +
        "Benda apa yang Allah lunakkan untuk Nabi Dawud? " +
        "Pilihannya: Batu. Besi. Kayu. " +
        "Coba tebak dulu, teman-teman... " +
        "Jawabannya adalah, besi! Hebat! " +
        "Dari besi itu, Nabi Dawud membuat baju besi.",
      quiz: {
        question: "Benda apa yang Allah lunakkan untuk Nabi Dawud?",
        options: ["Batu", "Besi", "Kayu"],
        answer: 1,
        revealPhrase: "Jawabannya adalah",
      },
      sfx: [
        { sound: "pop", at: { phrase: "Batu." }, volume: 0.5 },
        { sound: "pop", at: { phrase: "Besi." }, volume: 0.5 },
        { sound: "pop", at: { phrase: "Kayu." }, volume: 0.5 },
        { sound: "yay", at: { phrase: "Hebat" }, volume: 0.5 },
      ],
    },
    {
      id: "13-penutup",
      visual: "outro",
      text:
        "Semoga Allah menjadikan kita anak-anak yang sabar, taat, dan rajin bekerja. Aamiin. " +
        "Teman-teman, hari ini, kalau ada yang terasa berat, coba baca doa: Rabbanaa afrigh 'alainaa shabran, ya. " +
        "Sampai jumpa di kisah nabi berikutnya, bersama Ghu! " +
        "Wassalamu'alaikum warahmatullahi wabarakatuh!",
      sfx: [
        { sound: "sparkle", at: { phrase: "Aamiin" }, volume: 0.6 },
        { sound: "ding", at: { phrase: "Sampai jumpa" }, volume: 0.5 },
      ],
    },
  ],
};
