import type { Story } from "../types";
import { pembuka } from "./common";

// Kisah Nabi Shalih 'alaihissalam & Unta Betina
//
// Pedoman sumber: alur kisah hanya dari Al-Qur'an, QS. Al-A'raf: 73–79, Hud: 61–68, Asy-Syu'ara: 141–159,
// Asy-Syams: 11–15, Al-Qamar: 23–31, Al-Fajr: 9, dan hadits shahih (Bukhari 3379, 3380, 2363).
// Terjemahan mengikuti makna terjemahan Kemenag, disederhanakan untuk anak.
//
// Detail tanpa dalil / israiliyyat TIDAK dipakai: unta keluar dari batu atas permintaan kaum, anak unta menangis,
// nama penyembelih unta, wajah kuning-merah-hitam selama tiga hari.
//
// Catatan adab: Nabi Shalih dan Nabi Muhammad TIDAK digambarkan (tanpa wajah, tubuh, siluet, bayangan, tangan).
// Kaum Tsamud, orang beriman, dan sahabat juga tidak digambar. Yang digambar: gunung batu berukir, kebun, mata air,
// unta betina, sumur, papan giliran, jejak, dan kota yang sepi. Tanpa adegan penyembelihan, darah, atau jasad.
// Satu-satunya karakter manusia yang digambar adalah Ghu sang narator.

export const shalih: Story = {
  id: "shalih",
  title: "Kisah Nabi Shalih",
  subtitle: "Unta Betina yang Istimewa",
  titlePhrase: "Nabi Shalih 'alaihissalam",
  introHook: {
    phrase: "Pernahkah kamu melihat unta",
    art: "camel",
    cardPhrase: "giliran minum",
    cardTitle: "Unta punya giliran minum?",
  },
  accent: "#A8612F",
  sources: [
    "QS. Al-A'raf: 73–74 dan QS. Hud: 61 (Nabi Shalih diutus kepada kaum Tsamud; sembahlah Allah, mohonlah ampunan)",
    "QS. Asy-Syu'ara: 146–149 dan QS. Al-Fajr: 9 (kebun, mata air, dan rumah yang dipahat di gunung batu)",
    "QS. Hud: 62 dan QS. Asy-Syu'ara: 153–154 (kaum menolak dan meminta tanda)",
    "QS. Al-A'raf: 73 dan QS. Hud: 64 (unta betina dari Allah sebagai mukjizat; jangan diganggu)",
    "QS. Asy-Syu'ara: 155–156 dan QS. Al-Qamar: 27–28 (giliran minum unta dan giliran minum kaum)",
    "QS. Asy-Syams: 11–14, QS. Hud: 65, dan QS. Asy-Syu'ara: 157 (mereka membunuh unta itu, lalu menyesal)",
    "QS. Hud: 66–68 dan QS. Al-A'raf: 78–79 (Nabi Shalih dan orang beriman diselamatkan)",
    "QS. Al-Hijr: 80–84 (penduduk Al-Hijr; rumah yang dipahat di gunung tidak dapat menolong mereka)",
    "HR. Bukhari no. 3379 & Muslim no. 2981 (di Al-Hijr, Nabi Muhammad ﷺ menyuruh mengambil air dari sumur yang dahulu didatangi unta betina)",
    "HR. Bukhari no. 3380 & Muslim no. 2980 (jangan masuk ke tempat tinggal orang-orang zalim, kecuali sambil menangis)",
    "HR. Bukhari no. 2363 & Muslim no. 2244 (ada pahala dalam berbuat baik kepada setiap makhluk yang bernyawa) — sebagai pesan",
  ],
  scenes: [
    {
      id: "01-intro",
      visual: "intro",
      text:
        pembuka("Nabi Shalih 'alaihissalam dan unta betina yang istimewa") +
        "Pernahkah kamu melihat unta yang sedang minum? " +
        "Unta yang ini punya giliran minum sendiri! Kok bisa? Yuk, kita simak kisahnya!",
      sfx: [
        { sound: "ding", at: 0.3, volume: 0.5 },
        { sound: "sparkle", at: { phrase: "Pernahkah kamu melihat unta" }, volume: 0.6 },
        { sound: "pop", at: { phrase: "giliran minum" }, volume: 0.5 },
      ],
    },
    {
      id: "02-tsamud",
      visual: "rockCity",
      label: "Negeri Kaum Tsamud",
      sumber: "QS. Al-A'raf: 74 · Asy-Syu'ara: 147–149 · Hud: 62",
      text:
        "Teman-teman, dahulu ada kaum yang bernama Tsamud. Mereka hidup sesudah kaum 'Ad. " +
        "Mereka pandai sekali memahat gunung batu, menjadi rumah-rumah yang megah. " +
        "Allah memberi mereka kebun, mata air, tanaman, dan pohon kurma yang lembut mayangnya. " +
        "Nikmat Allah banyak sekali! Tapi sayang, mereka menyembah selain Allah, dan tidak bersyukur.",
      shots: [
        { phrase: "Mereka pandai", visual: "rockCarve" },
        { phrase: "Allah memberi mereka", visual: "oasis" },
        { phrase: "Tapi sayang", visual: "rockCityDusk" },
      ],
      sfx: [
        { sound: "burung", at: 0.4, volume: 0.3 },
        { sound: "pop", at: { phrase: "memahat gunung" }, volume: 0.45 },
        { sound: "sparkle", at: { phrase: "mata air" }, volume: 0.55 },
        { sound: "dung", at: { phrase: "Tapi sayang" }, volume: 0.3 },
      ],
    },
    {
      id: "03-seruan",
      visual: "rockCity",
      label: "Sembahlah Allah",
      sumber: "QS. Hud: 61",
      text:
        "Lalu, Allah mengutus kepada kaum Tsamud saudara mereka sendiri, yaitu Nabi Shalih. " +
        "Nabi Shalih berkata: wahai kaumku, sembahlah Allah! Tidak ada tuhan bagimu selain Dia. " +
        "Dia telah menciptakanmu dari tanah, dan menjadikanmu pemakmurnya. " +
        "Karena itu, mohonlah ampunan kepada-Nya, kemudian bertobatlah kepada-Nya.",
      shots: [
        {
          phrase: "Nabi Shalih berkata",
          visual: "book",
          card: { title: "Wahai kaumku, sembahlah Allah!", subtitle: "QS. Hud: 61" },
        },
        { phrase: "Dia telah menciptakanmu", visual: "sproutLand" },
        { phrase: "Karena itu", visual: "nearNight" },
      ],
      sfx: [
        { sound: "ding", at: { phrase: "Nabi Shalih." }, volume: 0.45 },
        { sound: "tumbuh", at: { phrase: "menjadikanmu pemakmurnya" }, volume: 0.45 },
        { sound: "sparkle", at: { phrase: "mohonlah ampunan" }, volume: 0.6 },
      ],
    },
    {
      id: "04-dekat",
      visual: "doa",
      label: "Allah Itu Dekat",
      text:
        "Nabi Shalih juga menyampaikan kalimat yang indah untuk kita hafalkan: " +
        "Inna rabbii qariibum mujiib. " +
        "Artinya: sesungguhnya Tuhanku sangat dekat, lagi Maha Memperkenankan doa hamba-Nya. " +
        "Masya Allah! Jadi, kapan pun kita berdoa, Allah mendengar kita. " +
        "Yuk, kita ucapkan bersama-sama! Inna rabbii qariibum mujiib.",
      doa: {
        arab: "إِنَّ رَبِّي قَرِيبٌ مُجِيبٌ",
        latin: "Inna rabbii qariibum mujiib",
        arti: "Sesungguhnya Tuhanku sangat dekat lagi Maha Memperkenankan (doa hamba-Nya).",
        sumber: "potongan QS. Hud: 61",
        glowPhrase: "Yuk, kita ucapkan",
        ajakan: "Yuk, hafalkan potongan ayatnya!",
      },
      sfx: [
        { sound: "sparkle", at: { phrase: "Inna rabbii" }, volume: 0.5 },
        { sound: "sparkle", at: { phrase: "Yuk, kita ucapkan" }, volume: 0.7 },
      ],
    },
    {
      id: "05-tanda",
      visual: "rockCityDusk",
      label: "Kaum yang Meminta Tanda",
      sumber: "QS. Hud: 62 · Asy-Syu'ara: 153–154",
      text:
        "Tapi, banyak dari kaumnya menolak. " +
        "Mereka berkata: apakah engkau melarang kami menyembah apa yang disembah nenek moyang kami? " +
        "Engkau hanyalah manusia seperti kami. Maka, datangkanlah tanda, jika engkau termasuk orang yang benar! " +
        "Lalu, tanda apa yang Allah berikan kepada mereka?",
      shots: [
        {
          phrase: "Mereka berkata",
          visual: "book",
          card: { title: "Datangkanlah tanda!", subtitle: "QS. Asy-Syu'ara: 154" },
        },
        { phrase: "Lalu, tanda apa", visual: "nearNight" },
      ],
      sfx: [
        { sound: "pop", at: { phrase: "menolak" }, volume: 0.45 },
        { sound: "sparkle", at: { phrase: "Lalu, tanda apa" }, volume: 0.55 },
      ],
    },
    {
      id: "06-unta",
      visual: "camelGraze",
      label: "Unta Betina dari Allah",
      sumber: "QS. Al-A'raf: 73 · Hud: 64",
      text:
        "Seekor unta betina! Unta itu bukan unta biasa. Ia adalah mukjizat, tanda kebesaran Allah. " +
        "Nabi Shalih berkata: ini adalah unta betina dari Allah untuk kamu. " +
        "Biarkanlah ia makan di bumi Allah, dan janganlah kamu mengganggunya. " +
        "Kalau kaum Tsamud menyakitinya, mereka akan ditimpa azab.",
      shots: [
        {
          phrase: "Nabi Shalih berkata",
          visual: "book",
          card: { title: "Ini unta betina dari Allah", subtitle: "QS. Al-A'raf: 73" },
        },
        { phrase: "Biarkanlah ia makan", visual: "camelMeadow" },
        { phrase: "Kalau kaum Tsamud", visual: "cloudOasis" },
      ],
      sfx: [
        { sound: "sparkle", at: { phrase: "Seekor unta" }, volume: 0.6 },
        { sound: "ding", at: { phrase: "mukjizat" }, volume: 0.5 },
        { sound: "langkah", at: { phrase: "Biarkanlah ia makan" }, volume: 0.35 },
      ],
    },
    {
      id: "07-giliran",
      visual: "camelWell",
      label: "Giliran Minum",
      sumber: "QS. Asy-Syu'ara: 155 · Al-Qamar: 27–28",
      text:
        "Lalu, bagaimana dengan airnya? Airnya harus dibagi! " +
        "Unta itu punya giliran minum, dan kaum Tsamud punya giliran minum juga, pada hari yang sudah ditentukan. " +
        "Jadi, saat giliran unta, biarkan unta minum dengan tenang. Saat giliran mereka, barulah mereka mengambil air. " +
        "Ini adalah ujian dari Allah. Apakah mereka mau taat, dan sabar menunggu giliran?",
      shots: [
        { phrase: "Unta itu punya", visual: "turnBoard" },
        { phrase: "Jadi, saat giliran", visual: "camelWell" },
        { phrase: "Saat giliran mereka", visual: "wellJars" },
        {
          phrase: "Ini adalah ujian",
          visual: "book",
          card: { title: "Setiap pihak punya giliran minum", subtitle: "QS. Al-Qamar: 28" },
        },
      ],
      sfx: [
        { sound: "gulp", at: { phrase: "bagaimana dengan airnya" }, volume: 0.4 },
        { sound: "ding", at: { phrase: "Unta itu punya" }, volume: 0.5 },
        { sound: "pop", at: { phrase: "kaum Tsamud punya" }, volume: 0.5 },
        { sound: "gulp", at: { phrase: "biarkan unta minum" }, volume: 0.45 },
        { sound: "splash", at: { phrase: "mengambil air" }, volume: 0.3 },
      ],
    },
    {
      id: "08-melanggar",
      visual: "rockCityDusk",
      label: "Mereka Melanggar",
      sumber: "QS. Asy-Syams: 11–14 · Hud: 65 · Asy-Syu'ara: 157",
      text:
        "Sayang sekali, mereka tidak mau taat. " +
        "Nabi Shalih sudah mengingatkan: biarkanlah unta betina Allah ini, beserta minumannya. " +
        "Tapi mereka tidak percaya, dan membunuh unta itu. Innalillahi. " +
        "Nabi Shalih pun berkata: bersukarialah kamu di rumahmu selama tiga hari. Itu janji yang tidak dapat didustakan. Itu adalah peringatan untuk mereka. " +
        "Akhirnya mereka menyesal, tapi sudah terlambat.",
      shots: [
        {
          phrase: "Nabi Shalih sudah",
          visual: "book",
          card: { title: "Biarkanlah unta betina Allah ini", subtitle: "QS. Asy-Syams: 13" },
        },
        { phrase: "Tapi mereka tidak", visual: "wellEmpty" },
        { phrase: "Nabi Shalih pun", visual: "threeDays" },
        { phrase: "Akhirnya mereka", visual: "cloudOasis" },
      ],
      sfx: [
        { sound: "pop", at: { phrase: "tidak mau taat" }, volume: 0.4 },
        { sound: "angin", at: { phrase: "Tapi mereka tidak" }, volume: 0.3 },
        { sound: "ding", at: { phrase: "tiga hari" }, volume: 0.4 },
      ],
    },
    {
      id: "09-selamat",
      visual: "footprints",
      label: "Diselamatkan dengan Rahmat Allah",
      sumber: "QS. Hud: 66–68 · Al-Hijr: 82–84 · Al-A'raf: 79",
      text:
        "Ketika keputusan Allah datang, Allah menyelamatkan Nabi Shalih dan orang-orang yang beriman bersamanya, dengan rahmat-Nya. " +
        "Adapun orang-orang yang zalim, mereka ditimpa suara yang menggelegar. " +
        "Rumah batu yang kuat itu, tidak bisa melindungi mereka. Negeri itu menjadi sepi. " +
        "Nabi Shalih berkata: wahai kaumku, sungguh aku telah menyampaikan amanat Tuhanku, dan aku telah menasihatimu.",
      shots: [
        {
          phrase: "Allah menyelamatkan",
          visual: "book",
          card: { title: "Diselamatkan dengan rahmat Allah", subtitle: "QS. Hud: 66" },
        },
        { phrase: "Adapun orang-orang", visual: "rockRumble" },
        { phrase: "Rumah batu", visual: "rockQuiet" },
        { phrase: "Nabi Shalih berkata", visual: "footprints" },
      ],
      sfx: [
        { sound: "sparkle", at: { phrase: "dengan rahmat-Nya" }, volume: 0.6 },
        { sound: "dung", at: { phrase: "suara yang menggelegar" }, volume: 0.4 },
        { sound: "angin", at: { phrase: "menjadi sepi" }, volume: 0.3 },
      ],
    },
    {
      id: "10-hijr",
      visual: "rockQuiet",
      label: "Sumur Unta Betina",
      sumber: "HR. Bukhari 3379 & 3380",
      text:
        "Negeri itu bernama Al-Hijr. Dalam hadits shahih, " +
        "Nabi Muhammad shallallahu 'alaihi wa sallam pernah melewatinya bersama para sahabat. " +
        "Beliau menyuruh mereka mengambil air dari sumur yang dahulu didatangi unta betina itu. " +
        "Beliau juga berpesan, jangan masuk ke tempat tinggal orang-orang yang zalim, kecuali sambil menangis, agar tidak tertimpa seperti yang menimpa mereka. " +
        "Jadi, kita mengambil pelajaran, dan takut kepada Allah.",
      shots: [
        {
          phrase: "Dalam hadits shahih",
          visual: "book",
          card: { title: "Melewati negeri Al-Hijr", subtitle: "HR. Bukhari no. 3379" },
        },
        { phrase: "Beliau menyuruh", visual: "wellOld" },
        { phrase: "Beliau juga", visual: "rockQuiet" },
        { phrase: "Jadi, kita", visual: "nearNight" },
      ],
      sfx: [
        { sound: "ding", at: { phrase: "Dalam hadits shahih" }, volume: 0.45 },
        { sound: "splash", at: { phrase: "mengambil air" }, volume: 0.3 },
        { sound: "sparkle", at: { phrase: "mengambil pelajaran" }, volume: 0.55 },
      ],
    },
    {
      id: "11-pesan",
      visual: "petCare",
      label: "Sayangi Hewan",
      sumber: "HR. Bukhari 2363 & Muslim 2244",
      text:
        "Teman-teman, hewan juga makhluk Allah. " +
        "Nabi Muhammad shallallahu 'alaihi wa sallam mengajarkan, ada pahala dalam berbuat baik kepada setiap makhluk yang bernyawa. " +
        "Jadi, kalau ada kucing yang haus, kita bisa menaruh semangkuk air, ditemani Ayah atau Bunda. " +
        "Dan saat bermain ayunan, sabarlah menunggu giliran, ya!",
      shots: [
        {
          phrase: "Nabi Muhammad",
          visual: "book",
          card: { title: "Berbuat baik kepada hewan, berpahala", subtitle: "HR. Bukhari no. 2363" },
        },
        { phrase: "Jadi, kalau ada", visual: "petCare" },
        { phrase: "Dan saat bermain", visual: "swingTurn" },
      ],
      sfx: [
        { sound: "burung", at: 0.3, volume: 0.3 },
        { sound: "sparkle", at: { phrase: "ada pahala" }, volume: 0.55 },
        { sound: "pop", at: { phrase: "semangkuk air" }, volume: 0.5 },
        { sound: "ding", at: { phrase: "menunggu giliran" }, volume: 0.5 },
      ],
    },
    {
      id: "12-hikmah",
      visual: "hikmah",
      text:
        "Nah, apa saja hikmah dari kisah ini? " +
        "Pertama, sembahlah Allah saja, dan syukuri nikmat-Nya. " +
        "Kedua, Allah itu dekat. Berdoalah dan mohonlah ampunan kepada-Nya. " +
        "Ketiga, hormati giliran, dan jangan mengambil hak yang lain. " +
        "Dan keempat, sayangilah hewan, jangan menyakitinya.",
      hikmah: [
        { icon: "star", title: "Sembah Allah, bersyukur", phrase: "Pertama" },
        { icon: "hands", title: "Allah dekat, berdoalah", phrase: "Kedua" },
        { icon: "light", title: "Hormati giliran", phrase: "Ketiga" },
        { icon: "heart", title: "Sayangi hewan", phrase: "keempat" },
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
        "Hewan apa yang menjadi mukjizat untuk kaum Tsamud? " +
        "Pilihannya: Burung merpati. Unta betina. Ikan besar. " +
        "Coba tebak dulu, teman-teman... " +
        "Jawabannya adalah, unta betina! Hebat! " +
        "Unta itu punya giliran minum sendiri.",
      quiz: {
        question: "Hewan apa mukjizat untuk kaum Tsamud?",
        options: ["Burung merpati", "Unta betina", "Ikan besar"],
        answer: 1,
        revealPhrase: "Jawabannya adalah",
      },
      sfx: [
        { sound: "pop", at: { phrase: "Burung merpati." }, volume: 0.5 },
        { sound: "pop", at: { phrase: "Unta betina." }, volume: 0.5 },
        { sound: "pop", at: { phrase: "Ikan besar." }, volume: 0.5 },
        { sound: "yay", at: { phrase: "Hebat" }, volume: 0.5 },
      ],
    },
    {
      id: "14-penutup",
      visual: "outro",
      text:
        "Semoga Allah menjadikan kita anak-anak yang taat, pandai bersyukur, dan sayang kepada hewan. Aamiin. " +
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
