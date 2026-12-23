import type { Story } from "../types";
import { pembuka } from "./common";

// Kisah Nabi Musa 'alaihissalam saat masih bayi & peti di sungai
//
// Pedoman sumber: alur kisah hanya dari Al-Qur'an, QS. Al-Qashash: 4 (konteks, disebut halus) dan 7–13,
// serta QS. Thaha: 37–40. Nama Asiyah istri Fir'aun: HR. Bukhari no. 3411 & Muslim no. 2431; keimanannya: QS. At-Tahrim: 11.
// Terjemahan mengikuti makna terjemahan Kemenag, disederhanakan untuk anak.
//
// Detail tanpa dalil / israiliyyat TIDAK dipakai: nama ibu & saudari Nabi Musa, putri Fir'aun yang sembuh,
// menarik janggut Fir'aun, ujian bara dan kurma, bentuk/ukuran peti, lama hanyut.
//
// Catatan adab: Nabi Musa TIDAK digambarkan, juga saat bayi (tanpa wajah, tubuh, siluet, bayangan, tangan).
// Peti SELALU tertutup. Ibu & saudari Nabi Musa, Fir'aun, istrinya, dan manusia lain juga tidak digambar.
// Yang digambar: sungai, alang-alang, peti tertutup, rumah kecil, istana, burung & sarangnya, jejak kaki, cahaya.
// Satu-satunya karakter yang digambar adalah Ghu sang narator.

export const musaBayi: Story = {
  id: "musa-bayi",
  title: "Kisah Nabi Musa Kecil",
  subtitle: "Peti di Sungai",
  titlePhrase: "Nabi Musa 'alaihissalam",
  introHook: {
    phrase: "Pernahkah kamu melihat peti",
    art: "chest",
    cardPhrase: "Siapa yang menjaganya",
    cardTitle: "Siapa yang menjaganya?",
  },
  accent: "#2E8B7A",
  sources: [
    "QS. Al-Qashash: 4 (Fir'aun berbuat sewenang-wenang dan menindas Bani Israil)",
    "QS. Al-Qashash: 7 (ilham kepada ibu Nabi Musa; jangan takut dan jangan bersedih; janji Allah)",
    "QS. Thaha: 37–40 (peti, sungai, kasih sayang dan pengawasan Allah, dikembalikan kepada ibunya)",
    "QS. Al-Qashash: 8–9 (dipungut keluarga Fir'aun; ucapan istri Fir'aun)",
    "HR. Bukhari no. 3411 & Muslim no. 2431 (nama Asiyah, istri Fir'aun) · QS. At-Tahrim: 11 (istri Fir'aun, teladan orang beriman)",
    "QS. Al-Qashash: 10–11 (hati ibu Nabi Musa diteguhkan; saudari Nabi Musa mengikuti dari jauh)",
    "QS. Al-Qashash: 12–13 (kembali kepada ibunya; janji Allah adalah benar)",
  ],
  scenes: [
    {
      id: "01-intro",
      visual: "intro",
      text:
        pembuka("Nabi Musa 'alaihissalam saat masih bayi") +
        "Pernahkah kamu melihat peti terapung di sungai? Di dalam peti itu ada seorang bayi! " +
        "Siapa yang menjaganya? Yuk, kita simak kisahnya!",
      sfx: [
        { sound: "ding", at: 0.3, volume: 0.5 },
        { sound: "sparkle", at: { phrase: "Pernahkah kamu melihat peti" }, volume: 0.6 },
        { sound: "ombak", at: { phrase: "terapung di sungai" }, volume: 0.25 },
        { sound: "sparkle", at: { phrase: "Siapa yang menjaganya" }, volume: 0.6 },
      ],
    },
    {
      id: "02-mesir",
      visual: "egypt",
      label: "Negeri Mesir",
      sumber: "QS. Al-Qashash: 4, 7",
      text:
        "Teman-teman, dahulu di negeri Mesir, ada seorang raja bernama Fir'aun. " +
        "Fir'aun sangat sombong, dan berbuat sewenang-wenang. " +
        "Ia menindas Bani Israil. Bayi laki-laki mereka pun tidak aman. " +
        "Pada masa yang sulit itulah, Nabi Musa lahir. Ibunya sangat sayang kepadanya, dan khawatir akan keselamatannya.",
      shots: [
        { phrase: "Fir'aun sangat sombong", visual: "egyptDark" },
        { phrase: "Pada masa yang sulit", visual: "riverHomeNight" },
      ],
      sfx: [
        { sound: "burung", at: 0.4, volume: 0.3 },
        { sound: "dung", at: { phrase: "sangat sombong" }, volume: 0.4 },
        { sound: "ding", at: { phrase: "Nabi Musa lahir" }, volume: 0.45 },
      ],
    },
    {
      id: "03-ilham",
      visual: "riverHomeNight",
      label: "Jangan Takut, Jangan Bersedih",
      sumber: "QS. Al-Qashash: 7",
      text:
        "Lalu, Allah memberi ilham kepada ibu Nabi Musa: susuilah dia. " +
        "Dan jika engkau khawatir, maka hanyutkanlah dia ke sungai. " +
        "Janganlah engkau takut, dan jangan pula bersedih hati. " +
        "Sungguh, Kami akan mengembalikannya kepadamu, dan menjadikannya salah seorang rasul. " +
        "Masya Allah! Itu janji Allah, dan Allah tidak pernah ingkar janji.",
      shots: [
        { phrase: "Dan jika engkau", visual: "chestReeds" },
        {
          phrase: "Janganlah engkau takut",
          visual: "book",
          card: { title: "Jangan takut, jangan bersedih hati", subtitle: "QS. Al-Qashash: 7" },
        },
        { phrase: "Sungguh, Kami", visual: "riverDawn" },
      ],
      sfx: [
        { sound: "ding", at: { phrase: "memberi ilham" }, volume: 0.45 },
        { sound: "ombak", at: { phrase: "ke sungai" }, volume: 0.25 },
        { sound: "sparkle", at: { phrase: "mengembalikannya kepadamu" }, volume: 0.6 },
      ],
    },
    {
      id: "04-peti",
      visual: "chestReeds",
      label: "Peti di Sungai",
      sumber: "QS. Thaha: 38–39",
      text:
        "Ibu Nabi Musa pun taat kepada Allah. " +
        "Bayinya diletakkan di dalam sebuah peti, lalu peti itu dihanyutkan ke sungai. " +
        "Air mengalir, membawa peti itu. " +
        "Apakah bayi itu sendirian? Tidak, teman-teman! " +
        "Kelak, ketika Nabi Musa sudah dewasa, Allah berfirman kepadanya: Aku telah melimpahkan kepadamu kasih sayang dari-Ku, dan agar engkau diasuh di bawah pengawasan-Ku. " +
        "Allah yang menjaganya!",
      shots: [
        { phrase: "Air mengalir", visual: "chestRiver" },
        {
          phrase: "Kelak, ketika",
          visual: "book",
          card: { title: "Diasuh di bawah pengawasan Allah", subtitle: "QS. Thaha: 39" },
        },
        { phrase: "Allah yang menjaganya", visual: "chestRiver" },
      ],
      sfx: [
        { sound: "ombak", at: { phrase: "dihanyutkan ke sungai" }, volume: 0.3 },
        { sound: "pop", at: { phrase: "Tidak, teman-teman" }, volume: 0.45 },
        { sound: "sparkle", at: { phrase: "kasih sayang dari-Ku" }, volume: 0.6 },
      ],
    },
    {
      id: "05-istana",
      visual: "chestPalace",
      label: "Tiba di Istana",
      sumber: "QS. Al-Qashash: 8–9 · Thaha: 39 · At-Tahrim: 11 · HR. Bukhari & Muslim",
      text:
        "Arus sungai membawa peti itu ke tepi. Siapa yang menemukannya? Ternyata, keluarga Fir'aun! " +
        "Istri Fir'aun berkata: dia adalah penyejuk mata hati bagiku dan bagimu. " +
        "Ia meminta agar bayi itu tidak disakiti. Mudah-mudahan dia bermanfaat bagi kita, atau kita jadikan dia anak. " +
        "Dalam hadits shahih, nama istri Fir'aun adalah Asiyah. Beliau perempuan yang beriman. " +
        "Maka bayi itu pun selamat, di dalam istana raja yang zalim.",
      shots: [
        {
          phrase: "Istri Fir'aun berkata",
          visual: "book",
          card: { title: "Penyejuk mata hati", subtitle: "QS. Al-Qashash: 9" },
        },
        { phrase: "Ia meminta agar", visual: "palaceGarden" },
        {
          phrase: "Dalam hadits shahih",
          visual: "book",
          card: { title: "Asiyah, istri Fir'aun", subtitle: "HR. Bukhari no. 3411 & Muslim no. 2431" },
        },
        { phrase: "Maka bayi itu", visual: "palaceGarden" },
      ],
      sfx: [
        { sound: "ombak", at: 0.4, volume: 0.25 },
        { sound: "pop", at: { phrase: "keluarga Fir'aun!" }, volume: 0.45 },
        { sound: "sparkle", at: { phrase: "penyejuk mata hati" }, volume: 0.6 },
        { sound: "burung", at: { phrase: "Maka bayi itu" }, volume: 0.3 },
      ],
    },
    {
      id: "06-ikuti",
      visual: "bankSteps",
      label: "Ikutilah Dia",
      sumber: "QS. Al-Qashash: 10–11",
      text:
        "Sementara itu, hati sang ibu terasa kosong. Tapi Allah meneguhkan hatinya, agar ia tetap percaya kepada janji Allah. " +
        "Sang ibu berkata kepada saudara perempuan Nabi Musa: ikutilah dia. " +
        "Maka ia melihat adiknya dari jauh, sedang keluarga Fir'aun tidak menyadarinya.",
      shots: [
        { phrase: "Tapi Allah meneguhkan", visual: "riverDawn" },
        { phrase: "Sang ibu berkata", visual: "bankSteps" },
      ],
      sfx: [
        { sound: "sparkle", at: { phrase: "meneguhkan hatinya" }, volume: 0.55 },
        { sound: "langkah", at: { phrase: "ikutilah dia" }, volume: 0.35 },
      ],
    },
    {
      id: "07-menyusu",
      visual: "palaceNight",
      label: "Bayi yang Belum Mau Menyusu",
      sumber: "QS. Al-Qashash: 12",
      text:
        "Tapi, ada yang mengherankan. Bayi itu tidak mau menyusu kepada siapa pun di sana. " +
        "Ternyata, Allah yang mencegahnya. Itu bagian dari rencana Allah yang indah. " +
        "Lalu saudara perempuannya datang dan berkata: maukah aku tunjukkan kepadamu, keluarga yang akan memeliharanya untukmu, dan dapat berlaku baik kepadanya? " +
        "Nah, teman-teman, keluarga siapakah itu? Betul, keluarganya sendiri!",
      shots: [
        { phrase: "Ternyata, Allah", visual: "riverDawn" },
        { phrase: "Lalu saudara perempuannya", visual: "palaceGarden" },
        { phrase: "Nah, teman-teman", visual: "riverHome" },
      ],
      sfx: [
        { sound: "pop", at: { phrase: "tidak mau menyusu" }, volume: 0.45 },
        { sound: "sparkle", at: { phrase: "rencana Allah" }, volume: 0.55 },
        { sound: "ding", at: { phrase: "maukah aku" }, volume: 0.4 },
        { sound: "yay", at: { phrase: "keluarganya sendiri" }, volume: 0.4 },
      ],
    },
    {
      id: "08-kembali",
      visual: "homeReturn",
      label: "Kembali kepada Ibu",
      sumber: "QS. Al-Qashash: 7, 13 · Thaha: 40",
      text:
        "Maka Allah mengembalikan Nabi Musa kepada ibunya. " +
        "Agar senang hatinya, dan tidak bersedih lagi. Dan agar ia mengetahui, bahwa janji Allah itu benar. " +
        "Alhamdulillah! Bayi yang dihanyutkan di sungai, kini kembali ke pelukan ibunya. " +
        "Dan kelak, Nabi Musa benar-benar menjadi seorang rasul, seperti janji Allah.",
      shots: [
        {
          phrase: "Agar senang hatinya",
          visual: "book",
          card: { title: "Janji Allah itu benar", subtitle: "QS. Al-Qashash: 13" },
        },
        { phrase: "Alhamdulillah", visual: "homeReturn" },
        { phrase: "Dan kelak", visual: "riverDawn" },
      ],
      sfx: [
        { sound: "sparkle", at: { phrase: "mengembalikan Nabi Musa" }, volume: 0.6 },
        { sound: "yay", at: { phrase: "Alhamdulillah" }, volume: 0.4 },
        { sound: "ding", at: { phrase: "seperti janji Allah" }, volume: 0.45 },
      ],
    },
    {
      id: "09-ayat",
      visual: "doa",
      label: "Janji Allah Itu Benar",
      text:
        "Ada potongan ayat yang pendek dan indah untuk kita hafalkan: " +
        "Anna wa'dallaahi haqq. " +
        "Artinya: bahwa janji Allah adalah benar. " +
        "Jadi, kalau hati kita sedang sedih atau takut, ingatlah, janji Allah itu benar. " +
        "Yuk, kita ucapkan bersama-sama! Anna wa'dallaahi haqq.",
      doa: {
        arab: "أَنَّ وَعْدَ اللَّهِ حَقٌّ",
        latin: "Anna wa'dallaahi haqq",
        arti: "bahwa janji Allah adalah benar",
        sumber: "potongan QS. Al-Qashash: 13",
        glowPhrase: "Yuk, kita ucapkan",
        ajakan: "Yuk, hafalkan ayatnya!",
      },
      sfx: [
        { sound: "sparkle", at: { phrase: "Anna wa'dallaahi" }, volume: 0.5 },
        { sound: "sparkle", at: { phrase: "Yuk, kita ucapkan" }, volume: 0.7 },
      ],
    },
    {
      id: "10-pesan",
      visual: "chestRiver",
      label: "Pesan untuk Kita",
      sumber: "QS. Al-Qashash: 7–13",
      text:
        "Teman-teman, coba perhatikan. Fir'aun punya istana, pasukan, dan harta. " +
        "Tapi bayi di dalam peti itu dijaga oleh Allah, Yang Mahakuasa. " +
        "Kalau kita takut saat gelap, atau sedih saat jauh dari Ayah dan Bunda, berdoalah kepada Allah. " +
        "Allah Maha Melihat, dan Allah sayang kepada hamba-Nya. " +
        "Oh ya, ini penting: ibu Nabi Musa melakukannya karena ilham khusus dari Allah. Jadi, jangan ditiru, ya! Dan jangan bermain di sungai tanpa Ayah atau Bunda.",
      shots: [
        { phrase: "Fir'aun punya", visual: "palaceNight" },
        { phrase: "Tapi bayi", visual: "chestRiverNight" },
        { phrase: "Allah Maha Melihat", visual: "nestCare" },
        { phrase: "Oh ya", visual: "riverHome" },
      ],
      sfx: [
        { sound: "ding", at: { phrase: "dijaga oleh Allah" }, volume: 0.45 },
        { sound: "sparkle", at: { phrase: "Allah Maha Melihat" }, volume: 0.6 },
        { sound: "pop", at: { phrase: "Oh ya" }, volume: 0.5 },
      ],
    },
    {
      id: "11-hikmah",
      visual: "hikmah",
      text:
        "Nah, apa saja hikmah dari kisah ini? " +
        "Pertama, janji Allah selalu benar. " +
        "Kedua, jangan takut dan jangan bersedih. Berdoalah, dan percayalah kepada Allah. " +
        "Ketiga, taatlah kepada Allah, walaupun terasa berat. " +
        "Dan keempat, sayangi dan hormatilah Ibu, karena kasih sayang Ibu besar sekali.",
      hikmah: [
        { icon: "star", title: "Janji Allah benar", phrase: "Pertama" },
        { icon: "light", title: "Jangan takut & sedih", phrase: "Kedua" },
        { icon: "hands", title: "Taat kepada Allah", phrase: "Ketiga" },
        { icon: "heart", title: "Sayangi Ibu", phrase: "keempat" },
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
        "Nabi Musa saat bayi diletakkan di dalam apa? " +
        "Pilihannya: Keranjang buah. Peti. Perahu layar. " +
        "Coba tebak dulu, teman-teman... " +
        "Jawabannya adalah, peti! Hebat! " +
        "Peti itu dihanyutkan ke sungai, dan Allah menjaganya.",
      quiz: {
        question: "Nabi Musa saat bayi diletakkan di dalam apa?",
        options: ["Keranjang buah", "Peti", "Perahu layar"],
        answer: 1,
        revealPhrase: "Jawabannya adalah",
      },
      sfx: [
        { sound: "pop", at: { phrase: "Keranjang buah." }, volume: 0.5 },
        { sound: "pop", at: { phrase: "Peti." }, volume: 0.5 },
        { sound: "pop", at: { phrase: "Perahu layar." }, volume: 0.5 },
        { sound: "yay", at: { phrase: "Hebat" }, volume: 0.5 },
      ],
    },
    {
      id: "13-penutup",
      visual: "outro",
      text:
        "Semoga Allah menjadikan kita anak-anak yang berani, taat, dan selalu percaya kepada janji-Nya. Aamiin. " +
        "Ayo, ceritakan lagi kisah ini ke Ayah atau Bunda! " +
        "Sampai jumpa di kisah nabi berikutnya, bersama Ghu! " +
        "Wassalamu'alaikum warahmatullahi wabarakatuh!",
      sfx: [
        { sound: "sparkle", at: { phrase: "Aamiin" }, volume: 0.6 },
        { sound: "ding", at: { phrase: "Sampai jumpa" }, volume: 0.5 },
      ],
    },
  ],
};
