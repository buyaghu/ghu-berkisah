import type { Story } from "../types";
import { pembuka } from "./common";

// Kisah Nabi Zakariya 'alaihissalam & Doa yang Dikabulkan
//
// Pedoman sumber: alur kisah hanya dari Al-Qur'an, QS. Ali 'Imran: 37–41, QS. Maryam: 2–15, dan
// QS. Al-Anbiya': 89–90, ditambah hadits shahih HR. Muslim no. 2379 (Nabi Zakariya adalah seorang tukang kayu).
// Terjemahan mengikuti makna terjemahan Kemenag, disederhanakan untuk anak.
//
// Detail tanpa dalil / israiliyyat TIDAK dipakai: umur Nabi Zakariya dan istrinya, nama istri, kisah wafat
// (digergaji di dalam pohon), dan rincian lain di luar ayat. Al-Qur'an hanya menyebut "rezeki" di mihrab Maryam;
// penjelasan "buah musim panas di musim dingin" disebut terang-terangan sebagai penjelasan ulama tafsir.
//
// Catatan adab: Nabi Zakariya TIDAK digambarkan (tanpa wajah, tubuh, siluet, bayangan, tangan). Maryam, malaikat,
// istri Nabi Zakariya, bayi/anak Yahya, dan manusia lain juga tidak digambar. Yang digambar: mihrab kosong, lampu,
// cahaya, wadah rezeki tertutup, bengkel kayu (papan & perkakas), malam berbintang, pagi & petang, kitab.
// Satu-satunya karakter yang digambar adalah Ghu sang narator.

export const zakariya: Story = {
  id: "zakariya",
  title: "Kisah Nabi Zakariya",
  subtitle: "Doa yang Dikabulkan",
  titlePhrase: "Nabi Zakariya 'alaihissalam",
  introHook: {
    phrase: "Pernahkah kamu berdoa",
    art: "stars",
    cardPhrase: "doa itu dikabulkan",
    cardTitle: "Doa yang dikabulkan",
  },
  accent: "#2F7F86",
  sources: [
    "HR. Muslim no. 2379 (Nabi Zakariya adalah seorang tukang kayu)",
    "QS. Ali 'Imran: 37 (Zakariya memelihara Maryam; rezeki di mihrab: \"Ini dari sisi Allah\")",
    "QS. Ali 'Imran: 38 dan QS. Maryam: 2–6 (doa Nabi Zakariya dengan suara lembut)",
    "QS. Al-Anbiya': 89 (doa: Rabbi laa tadzarnii fardan wa anta khairul waaritsiin)",
    "QS. Ali 'Imran: 39–40 dan QS. Maryam: 7–9 (kabar gembira seorang anak bernama Yahya; \"Hal itu mudah bagi-Ku\")",
    "QS. Ali 'Imran: 41 dan QS. Maryam: 10–11 (tanda: tidak bercakap tiga malam, bertasbih pagi dan petang)",
    "QS. Maryam: 12–15 (sifat-sifat Nabi Yahya)",
    "QS. Al-Anbiya': 90 (doa dikabulkan; bersegera dalam kebaikan, berdoa dengan harap dan cemas, khusyuk)",
  ],
  scenes: [
    {
      id: "01-intro",
      visual: "intro",
      text:
        pembuka("Nabi Zakariya 'alaihissalam dan doa yang dikabulkan") +
        "Pernahkah kamu berdoa dengan suara pelan, sampai hanya Allah yang mendengar? " +
        "Nabi Zakariya pernah berdoa seperti itu, dan doa itu dikabulkan oleh Allah! Yuk, kita simak kisahnya!",
      sfx: [
        { sound: "ding", at: 0.3, volume: 0.5 },
        { sound: "sparkle", at: { phrase: "Pernahkah kamu berdoa" }, volume: 0.6 },
        { sound: "sparkle", at: { phrase: "doa itu dikabulkan" }, volume: 0.6 },
      ],
    },
    {
      id: "02-tukang-kayu",
      visual: "workshop",
      label: "Tukang Kayu yang Rajin",
      sumber: "HR. Muslim no. 2379 · QS. Ali 'Imran: 37",
      text:
        "Teman-teman, Nabi Zakariya adalah seorang nabi dari Bani Israil. " +
        "Rasulullah shallallahu 'alaihi wasallam bercerita, bahwa Nabi Zakariya adalah seorang tukang kayu. " +
        "Beliau bekerja dengan tangannya sendiri. " +
        "Allah juga memilih Nabi Zakariya untuk mengasuh dan memelihara seorang anak perempuan yang salehah, namanya Maryam.",
      shots: [
        {
          phrase: "Rasulullah shallallahu",
          visual: "book",
          card: { title: "Zakariya seorang tukang kayu", subtitle: "HR. Muslim no. 2379" },
        },
        { phrase: "Beliau bekerja", visual: "workshop" },
        {
          phrase: "Allah juga memilih",
          visual: "book",
          card: { title: "Zakariya memelihara Maryam", subtitle: "QS. Ali 'Imran: 37" },
        },
      ],
      sfx: [
        { sound: "pop", at: { phrase: "tukang kayu" }, volume: 0.45 },
        { sound: "dung", at: { phrase: "Beliau bekerja" }, volume: 0.35 },
        { sound: "sparkle", at: { phrase: "Maryam" }, volume: 0.5 },
      ],
    },
    {
      id: "03-mihrab",
      visual: "mihrab",
      label: "Rezeki di Mihrab",
      sumber: "QS. Ali 'Imran: 37",
      text:
        "Maryam beribadah di sebuah mihrab, yaitu ruang khusus untuk beribadah. " +
        "Setiap kali Nabi Zakariya masuk ke mihrab itu, beliau mendapati ada rezeki di sana. " +
        "Nabi Zakariya bertanya: wahai Maryam, dari mana kamu memperoleh ini? " +
        "Maryam menjawab: ini dari sisi Allah. Sungguh, Allah memberi rezeki kepada siapa yang Dia kehendaki, tanpa perhitungan. " +
        "Al-Qur'an hanya menyebutnya rezeki. Sebagian ulama tafsir menjelaskan, rezeki itu berupa buah-buahan yang tidak sedang musimnya.",
      shots: [
        { phrase: "Setiap kali", visual: "mihrabRezeki" },
        {
          phrase: "Maryam menjawab",
          visual: "book",
          card: { title: "Ini dari sisi Allah", subtitle: "QS. Ali 'Imran: 37" },
        },
        { phrase: "Al-Qur'an hanya", visual: "mihrabRezeki" },
      ],
      sfx: [
        { sound: "ding", at: { phrase: "mendapati ada rezeki" }, volume: 0.45 },
        { sound: "sparkle", at: { phrase: "ini dari sisi Allah" }, volume: 0.6 },
        { sound: "pop", at: { phrase: "ulama tafsir" }, volume: 0.4 },
      ],
    },
    {
      id: "04-berdoa",
      visual: "mihrabNight",
      label: "Doa dengan Suara Lembut",
      sumber: "QS. Ali 'Imran: 38 · Maryam: 3–6",
      text:
        "Di sanalah, Nabi Zakariya berdoa kepada Tuhannya. " +
        "Beliau berdoa dengan suara yang lembut. " +
        "Ya Tuhanku, tulangku sudah lemah, dan rambut kepalaku sudah penuh uban. " +
        "Dan aku belum pernah kecewa dalam berdoa kepada-Mu, ya Tuhanku. " +
        "Istriku tidak bisa mempunyai anak. Maka anugerahilah aku seorang anak, yang akan mewarisi aku dan mewarisi keluarga Ya'qub, dan jadikanlah dia orang yang Engkau ridai. " +
        "Teman-teman, Nabi Zakariya sudah sangat tua. Tapi beliau tidak pernah putus asa berdoa kepada Allah.",
      shots: [
        {
          phrase: "Beliau berdoa dengan",
          visual: "book",
          card: { title: "Berdoa dengan suara lembut", subtitle: "QS. Maryam: 3" },
        },
        { phrase: "Ya Tuhanku, tulangku", visual: "mihrabNight" },
        {
          phrase: "Dan aku belum pernah",
          visual: "book",
          card: { title: "Aku belum pernah kecewa berdoa", subtitle: "QS. Maryam: 4" },
        },
        { phrase: "Istriku tidak bisa", visual: "mihrabNight" },
        { phrase: "Teman-teman, Nabi Zakariya", visual: "starsLamp" },
      ],
      sfx: [
        { sound: "ding", at: { phrase: "Nabi Zakariya berdoa" }, volume: 0.4 },
        { sound: "sparkle", at: { phrase: "suara yang lembut" }, volume: 0.5 },
        { sound: "sparkle", at: { phrase: "belum pernah kecewa" }, volume: 0.55 },
        { sound: "sparkle", at: { phrase: "tidak pernah putus asa" }, volume: 0.6 },
      ],
    },
    {
      id: "05-doa",
      visual: "doa",
      label: "Doa Nabi Zakariya",
      text:
        "Nabi Zakariya juga berdoa: " +
        "Rabbi laa tadzarnii fardan, wa anta khairul waaritsiin. " +
        "Artinya: ya Tuhanku, janganlah Engkau biarkan aku hidup seorang diri, tanpa keturunan, dan Engkaulah sebaik-baik pewaris. " +
        "Teman-teman, yuk kita hafalkan doa yang indah ini!",
      doa: {
        arab: "رَبِّ لَا تَذَرْنِي فَرْدًا وَأَنْتَ خَيْرُ الْوَارِثِينَ",
        latin: "Rabbi laa tadzarnii fardan wa anta khairul waaritsiin",
        arti: "Ya Tuhanku, janganlah Engkau biarkan aku hidup seorang diri (tanpa keturunan), dan Engkaulah ahli waris yang terbaik.",
        sumber: "QS. Al-Anbiya': 89",
        glowPhrase: "yuk kita hafalkan",
      },
      sfx: [
        { sound: "sparkle", at: { phrase: "Rabbi" }, volume: 0.5 },
        { sound: "sparkle", at: { phrase: "yuk kita hafalkan" }, volume: 0.7 },
      ],
    },
    {
      id: "06-kabar",
      visual: "mihrabLight",
      label: "Kabar Gembira",
      sumber: "QS. Ali 'Imran: 39 · Maryam: 7",
      text:
        "Lalu, ketika Nabi Zakariya sedang berdiri shalat di mihrab, para malaikat memanggilnya, membawa kabar gembira dari Allah. " +
        "Allah berfirman: wahai Zakariya, Kami memberi kabar gembira kepadamu, dengan seorang anak laki-laki, namanya Yahya. " +
        "Belum pernah ada orang sebelumnya yang diberi nama seperti itu. " +
        "Masya Allah! Doa Nabi Zakariya dikabulkan!",
      shots: [
        {
          phrase: "Allah berfirman",
          visual: "book",
          card: { title: "Seorang anak bernama Yahya", subtitle: "QS. Maryam: 7" },
        },
        { phrase: "Belum pernah ada", visual: "nameStar" },
        { phrase: "Masya Allah", visual: "mihrabLight" },
      ],
      sfx: [
        { sound: "ding", at: { phrase: "berdiri shalat" }, volume: 0.4 },
        { sound: "sparkle", at: { phrase: "kabar gembira dari Allah" }, volume: 0.6 },
        { sound: "sparkle", at: { phrase: "namanya Yahya" }, volume: 0.7 },
        { sound: "yay", at: { phrase: "Masya Allah" }, volume: 0.35 },
      ],
    },
    {
      id: "07-mudah",
      visual: "starsLamp",
      label: "Mudah bagi Allah",
      sumber: "QS. Maryam: 8–9",
      text:
        "Nabi Zakariya bertanya dengan takjub: ya Tuhanku, bagaimana aku akan mempunyai anak, padahal istriku tidak bisa mempunyai anak, dan aku sudah sangat tua? " +
        "Allah berfirman: hal itu mudah bagi-Ku. Sungguh, Aku telah menciptakan engkau sebelum itu, padahal engkau belum ada sama sekali. " +
        "Teman-teman, bagi Allah, tidak ada yang sulit.",
      shots: [
        {
          phrase: "Allah berfirman",
          visual: "book",
          card: { title: "Hal itu mudah bagi-Ku", subtitle: "QS. Maryam: 9" },
        },
        { phrase: "Teman-teman, bagi Allah", visual: "bloomGarden" },
      ],
      sfx: [
        { sound: "pop", at: { phrase: "bagaimana aku" }, volume: 0.4 },
        { sound: "ding", at: { phrase: "hal itu mudah" }, volume: 0.5 },
        { sound: "sparkle", at: { phrase: "tidak ada yang sulit" }, volume: 0.6 },
      ],
    },
    {
      id: "08-tanda",
      visual: "threeNights",
      label: "Tanda Tiga Malam",
      sumber: "QS. Maryam: 10–11 · Ali 'Imran: 41",
      text:
        "Nabi Zakariya memohon: ya Tuhanku, berilah aku suatu tanda. " +
        "Allah berfirman: tandanya, engkau tidak dapat bercakap-cakap dengan manusia selama tiga malam, padahal engkau sehat. " +
        "Maka Nabi Zakariya keluar dari mihrab menemui kaumnya. Beliau tidak berbicara, hanya memberi isyarat: " +
        "bertasbihlah kalian, pada waktu pagi dan petang. Subhanallah!",
      shots: [
        {
          phrase: "Allah berfirman",
          visual: "book",
          card: { title: "Tiga malam tidak bercakap", subtitle: "QS. Maryam: 10" },
        },
        { phrase: "Maka Nabi Zakariya keluar", visual: "mihrab" },
        { phrase: "bertasbihlah kalian", visual: "dawnDusk" },
      ],
      sfx: [
        { sound: "ding", at: { phrase: "suatu tanda" }, volume: 0.45 },
        { sound: "pop", at: { phrase: "tiga malam" }, volume: 0.45 },
        { sound: "burung", at: { phrase: "pagi dan petang" }, volume: 0.3 },
        { sound: "sparkle", at: { phrase: "Subhanallah" }, volume: 0.7 },
      ],
    },
    {
      id: "09-yahya",
      visual: "scrollLight",
      label: "Nabi Yahya yang Berbakti",
      sumber: "QS. Maryam: 12–15",
      text:
        "Allah pun mengaruniakan Yahya. Allah berfirman: wahai Yahya, ambillah Kitab itu dengan sungguh-sungguh. " +
        "Sejak kecil, Yahya diberi hikmah oleh Allah. Ia penuh kasih sayang, bersih dari dosa, dan bertakwa. " +
        "Yahya juga sangat berbakti kepada kedua orang tuanya, tidak sombong, dan tidak durhaka. " +
        "Kelak, Yahya pun menjadi seorang nabi.",
      shots: [
        {
          phrase: "Allah berfirman",
          visual: "book",
          card: { title: "Ambillah Kitab dengan sungguh-sungguh", subtitle: "QS. Maryam: 12" },
        },
        { phrase: "Sejak kecil", visual: "scrollLight" },
        {
          phrase: "Yahya juga sangat",
          visual: "book",
          card: { title: "Berbakti kepada orang tua", subtitle: "QS. Maryam: 14" },
        },
        { phrase: "Kelak, Yahya", visual: "homeLight" },
      ],
      sfx: [
        { sound: "ding", at: { phrase: "Allah pun" }, volume: 0.45 },
        { sound: "sparkle", at: { phrase: "dengan sungguh-sungguh" }, volume: 0.55 },
        { sound: "sparkle", at: { phrase: "berbakti" }, volume: 0.6 },
      ],
    },
    {
      id: "10-bersegera",
      visual: "bloomGarden",
      label: "Bersegera dalam Kebaikan",
      sumber: "QS. Al-Anbiya': 90",
      text:
        "Allah berfirman: maka Kami kabulkan doanya, Kami anugerahkan kepadanya Yahya, dan Kami jadikan istrinya dapat mengandung. " +
        "Sungguh, mereka selalu bersegera dalam kebaikan, berdoa kepada Kami dengan penuh harap dan cemas, dan mereka orang-orang yang khusyuk. " +
        "Teman-teman, yuk kita juga bersegera berbuat baik, seperti membantu Ayah dan Bunda!",
      shots: [
        {
          phrase: "Sungguh, mereka",
          visual: "book",
          card: { title: "Bersegera dalam kebaikan", subtitle: "QS. Al-Anbiya': 90" },
        },
        { phrase: "Teman-teman, yuk", visual: "homeLight" },
      ],
      sfx: [
        { sound: "sparkle", at: { phrase: "Kami kabulkan" }, volume: 0.6 },
        { sound: "ding", at: { phrase: "bersegera dalam kebaikan" }, volume: 0.5 },
        { sound: "pop", at: { phrase: "membantu Ayah" }, volume: 0.5 },
      ],
    },
    {
      id: "11-hikmah",
      visual: "hikmah",
      text:
        "Nah, teman-teman, apa saja hikmah dari kisah ini? " +
        "Pertama, jangan pernah putus asa berdoa kepada Allah. " +
        "Kedua, berdoalah dengan suara yang lembut dan penuh harap. " +
        "Ketiga, bagi Allah, semuanya mudah. " +
        "Dan keempat, bersegeralah berbuat baik, dan berbaktilah kepada orang tua, seperti Nabi Yahya.",
      hikmah: [
        { icon: "hands", title: "Jangan putus asa berdoa", phrase: "Pertama" },
        { icon: "heart", title: "Doa dengan lembut", phrase: "Kedua" },
        { icon: "star", title: "Semua mudah bagi Allah", phrase: "Ketiga" },
        { icon: "sprout", title: "Berbakti & bersegera", phrase: "keempat" },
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
        "Siapa nama anak yang Allah karuniakan kepada Nabi Zakariya? " +
        "Pilihannya: Musa. Yahya. Yusuf. " +
        "Coba tebak dulu, teman-teman... " +
        "Jawabannya adalah, Yahya! Hebat! " +
        "Nama Yahya dipilih langsung oleh Allah.",
      quiz: {
        question: "Siapa nama anak Nabi Zakariya?",
        options: ["Musa", "Yahya", "Yusuf"],
        answer: 1,
        revealPhrase: "Jawabannya adalah",
      },
      sfx: [
        { sound: "pop", at: { phrase: "Musa." }, volume: 0.5 },
        { sound: "pop", at: { phrase: "Yahya." }, volume: 0.5 },
        { sound: "pop", at: { phrase: "Yusuf." }, volume: 0.5 },
        { sound: "yay", at: { phrase: "Hebat" }, volume: 0.5 },
      ],
    },
    {
      id: "13-penutup",
      visual: "outro",
      text:
        "Semoga Allah menjadikan kita anak-anak yang rajin berdoa, sabar, dan berbakti kepada orang tua. Aamiin. " +
        "Coba ceritakan kisah ini ke Ayah atau Bunda, ya. " +
        "Sampai jumpa di kisah nabi berikutnya, bersama Ghu! " +
        "Wassalamu'alaikum warahmatullahi wabarakatuh!",
      sfx: [
        { sound: "sparkle", at: { phrase: "Aamiin" }, volume: 0.6 },
        { sound: "ding", at: { phrase: "Sampai jumpa" }, volume: 0.5 },
      ],
    },
  ],
};
