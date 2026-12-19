import type { Story } from "../types";
import { pembuka } from "./common";

// Kisah Nabi Syu'aib 'alaihissalam & Timbangan yang Jujur
//
// Pedoman sumber: alur kisah hanya dari Al-Qur'an, QS. Hud: 84–95, QS. Al-A'raf: 85–93, dan
// QS. Asy-Syu'ara: 176–191. QS. Al-Muthaffifin: 1–3 dipakai hanya sebagai pesan/hikmah (ayat umum tentang curang).
// Terjemahan mengikuti makna terjemahan Kemenag, disederhanakan untuk anak.
//
// Disebut terang sebagai perbedaan pendapat ulama tafsir: apakah Ashhabul Aikah sama dengan penduduk Madyan.
// Detail tanpa dalil / israiliyyat TIDAK dipakai: Nabi Syu'aib buta, gelar "khathibul anbiya'", Nabi Syu'aib
// sebagai mertua Nabi Musa, dan rincian api pada "hari naungan".
//
// Catatan adab: Nabi Syu'aib TIDAK digambarkan (tanpa wajah, tubuh, siluet, bayangan, tangan). Kaum Madyan,
// orang beriman, dan manusia lain juga tidak digambar. Yang digambar: negeri & pepohonan, lapak pasar kosong,
// timbangan, batu anak timbangan, takaran gandum, koin, langit, jejak kaki, kota yang sepi.
// Azab cukup lewat getaran, suara gemuruh, dan kota yang sepi (tanpa jasad).
// Satu-satunya karakter yang digambar adalah Ghu sang narator.

export const syuaib: Story = {
  id: "syuaib",
  title: "Kisah Nabi Syu'aib",
  subtitle: "Timbangan yang Jujur",
  titlePhrase: "Nabi Syu'aib 'alaihissalam",
  introHook: {
    phrase: "Pernahkah kamu melihat timbangan",
    art: "scale",
    cardPhrase: "timbangan yang jujur",
    cardTitle: "Timbangan yang jujur",
  },
  accent: "#B5653A",
  sources: [
    "QS. Hud: 84 dan QS. Al-A'raf: 85 (Nabi Syu'aib diutus kepada penduduk Madyan; jangan kurangi takaran dan timbangan)",
    "QS. Asy-Syu'ara: 176–177 (Nabi Syu'aib dan Ashhabul Aikah; sama atau tidaknya dengan Madyan = perbedaan pendapat ulama tafsir)",
    "QS. Hud: 85–86 (penuhilah takaran dan timbangan dengan adil; sisa yang halal dari Allah lebih baik)",
    "QS. Asy-Syu'ara: 181–183 (timbanglah dengan timbangan yang benar)",
    "QS. Hud: 87 (jawaban kaum: apakah shalatmu menyuruhmu…)",
    "QS. Hud: 88 (Wa maa taufiiqii illaa billaah, 'alaihi tawakkaltu wa ilaihi uniib)",
    "QS. Hud: 90 (mohonlah ampunan dan bertobatlah)",
    "QS. Al-A'raf: 88 dan QS. Hud: 93 (ancaman kaum; jawaban Nabi Syu'aib)",
    "QS. Hud: 94–95 dan QS. Al-A'raf: 91 (Nabi Syu'aib & orang beriman diselamatkan; suara mengguntur dan gempa)",
    "QS. Al-Muthaffifin: 1–3 (celakalah orang-orang yang curang) — sebagai pesan umum",
  ],
  scenes: [
    {
      id: "01-intro",
      visual: "intro",
      text:
        pembuka("Nabi Syu'aib 'alaihissalam dan timbangan yang jujur") +
        "Pernahkah kamu melihat timbangan di pasar? Bagaimana kalau timbangannya curang? " +
        "Nabi Syu'aib mengajak kaumnya memakai timbangan yang jujur. Yuk, kita simak kisahnya!",
      sfx: [
        { sound: "ding", at: 0.3, volume: 0.5 },
        { sound: "sparkle", at: { phrase: "Pernahkah kamu melihat timbangan" }, volume: 0.6 },
        { sound: "pop", at: { phrase: "timbangannya curang" }, volume: 0.5 },
        { sound: "sparkle", at: { phrase: "timbangan yang jujur" }, volume: 0.6 },
      ],
    },
    {
      id: "02-madyan",
      visual: "madyan",
      label: "Negeri Madyan",
      sumber: "QS. Hud: 84 · Asy-Syu'ara: 176–177",
      text:
        "Teman-teman, dahulu ada sebuah negeri bernama Madyan. " +
        "Penduduknya pandai berdagang. Pasar mereka ramai dengan barang dan makanan. " +
        "Allah mengutus kepada mereka saudara mereka sendiri, yaitu Nabi Syu'aib. " +
        "Al-Qur'an juga menyebut Nabi Syu'aib diutus kepada Ashhabul Aikah, yaitu penduduk negeri yang banyak pepohonannya. " +
        "Ulama tafsir berbeda pendapat: sebagian mengatakan mereka adalah penduduk Madyan juga, sebagian lagi mengatakan kaum yang lain.",
      shots: [
        { phrase: "Penduduknya pandai", visual: "market" },
        {
          phrase: "Allah mengutus",
          visual: "book",
          card: { title: "Diutus kepada penduduk Madyan", subtitle: "QS. Hud: 84" },
        },
        { phrase: "Al-Qur'an juga", visual: "aikah" },
        {
          phrase: "Ulama tafsir",
          visual: "book",
          card: { title: "Madyan & Aikah: ada dua pendapat", subtitle: "Penjelasan ulama tafsir" },
        },
      ],
      sfx: [
        { sound: "burung", at: 0.4, volume: 0.3 },
        { sound: "pop", at: { phrase: "pandai berdagang" }, volume: 0.45 },
        { sound: "sparkle", at: { phrase: "Nabi Syu'aib." }, volume: 0.55 },
        { sound: "pop", at: { phrase: "Ulama tafsir" }, volume: 0.4 },
      ],
    },
    {
      id: "03-curang",
      visual: "scaleCheat",
      label: "Timbangan yang Curang",
      sumber: "QS. Hud: 84–85",
      text:
        "Tapi sayang, banyak penduduk Madyan berbuat curang. " +
        "Saat menjual, mereka mengurangi takaran dan timbangan. " +
        "Gandumnya tidak penuh, batu timbangannya dibuat lebih ringan. " +
        "Pembelinya rugi, padahal sudah membayar dengan uang yang cukup. " +
        "Mereka juga menyembah selain Allah.",
      shots: [
        { phrase: "Saat menjual", visual: "measureCheat" },
        { phrase: "Gandumnya tidak penuh", visual: "scaleCheat" },
        { phrase: "Pembelinya rugi", visual: "coins" },
        { phrase: "Mereka juga", visual: "marketDusk" },
      ],
      sfx: [
        { sound: "pop", at: { phrase: "berbuat curang" }, volume: 0.5 },
        { sound: "dung", at: { phrase: "mengurangi takaran" }, volume: 0.4 },
        { sound: "pop", at: { phrase: "lebih ringan" }, volume: 0.45 },
        { sound: "dung", at: { phrase: "Pembelinya rugi" }, volume: 0.4 },
      ],
    },
    {
      id: "04-seruan",
      visual: "scaleFair",
      label: "Penuhilah Timbangan!",
      sumber: "QS. Hud: 84–86 · Asy-Syu'ara: 181–183",
      text:
        "Nabi Syu'aib menasihati kaumnya dengan lembut. " +
        "Wahai kaumku, sembahlah Allah, tidak ada tuhan bagimu selain Dia. Janganlah kamu kurangi takaran dan timbangan. " +
        "Penuhilah takaran dan timbangan dengan adil, dan janganlah kamu merugikan hak-hak orang lain. " +
        "Timbanglah dengan timbangan yang benar. " +
        "Keuntungan yang halal dari Allah, itu lebih baik bagimu, jika kamu orang yang beriman.",
      shots: [
        {
          phrase: "Wahai kaumku",
          visual: "book",
          card: { title: "Jangan kurangi takaran & timbangan", subtitle: "QS. Hud: 84" },
        },
        { phrase: "Penuhilah takaran", visual: "measureFair" },
        { phrase: "Timbanglah dengan", visual: "scaleFair" },
        {
          phrase: "Keuntungan yang halal",
          visual: "book",
          card: { title: "Yang halal dari Allah lebih baik", subtitle: "QS. Hud: 86" },
        },
      ],
      sfx: [
        { sound: "ding", at: { phrase: "dengan lembut" }, volume: 0.4 },
        { sound: "sparkle", at: { phrase: "Penuhilah takaran" }, volume: 0.55 },
        { sound: "ding", at: { phrase: "timbangan yang benar" }, volume: 0.5 },
        { sound: "sparkle", at: { phrase: "lebih baik bagimu" }, volume: 0.6 },
      ],
    },
    {
      id: "05-ampunan",
      visual: "aikah",
      label: "Mohonlah Ampunan",
      sumber: "QS. Hud: 90",
      text:
        "Nabi Syu'aib juga berkata: mohonlah ampunan kepada Tuhanmu, lalu bertobatlah kepada-Nya. " +
        "Sungguh, Tuhanku Maha Penyayang, Maha Pengasih. " +
        "Teman-teman, pintu tobat selalu terbuka. Allah sangat sayang kepada hamba yang mau kembali.",
      shots: [
        {
          phrase: "Sungguh, Tuhanku",
          visual: "book",
          card: { title: "Tuhanku Maha Penyayang, Maha Pengasih", subtitle: "QS. Hud: 90" },
        },
        { phrase: "Teman-teman, pintu", visual: "doorLight" },
      ],
      sfx: [
        { sound: "ding", at: { phrase: "mohonlah ampunan" }, volume: 0.45 },
        { sound: "sparkle", at: { phrase: "Maha Penyayang" }, volume: 0.6 },
        { sound: "sparkle", at: { phrase: "pintu tobat" }, volume: 0.6 },
      ],
    },
    {
      id: "06-jawab",
      visual: "marketDusk",
      label: "Kaum yang Menolak",
      sumber: "QS. Hud: 87",
      text:
        "Tapi kaumnya malah mengejek. Mereka berkata: wahai Syu'aib, apakah shalatmu yang menyuruhmu, " +
        "agar kami meninggalkan apa yang disembah nenek moyang kami? " +
        "Atau melarang kami mengelola harta kami sesuka hati kami? " +
        "Mereka tidak mau berubah. Mereka merasa, curang itu tidak apa-apa, asal untung banyak.",
      shots: [
        {
          phrase: "Mereka berkata",
          visual: "book",
          card: { title: "Apakah shalatmu menyuruhmu…?", subtitle: "QS. Hud: 87" },
        },
        { phrase: "Atau melarang", visual: "coins" },
        { phrase: "Mereka tidak mau", visual: "scaleCheat" },
      ],
      sfx: [
        { sound: "pop", at: { phrase: "malah mengejek" }, volume: 0.45 },
        { sound: "dung", at: { phrase: "tidak mau berubah" }, volume: 0.4 },
      ],
    },
    {
      id: "07-perbaikan",
      visual: "madyan",
      label: "Aku Hanya Ingin Perbaikan",
      sumber: "QS. Hud: 88",
      text:
        "Nabi Syu'aib tetap sabar. Beliau berkata: wahai kaumku, aku tidak ingin melakukan apa yang aku larang kepadamu. " +
        "Aku hanya ingin perbaikan, selama aku masih sanggup. " +
        "Dan tidak ada yang memberiku petunjuk, kecuali Allah. Kepada-Nya aku bertawakal, dan kepada-Nya aku kembali. " +
        "Teman-teman, Nabi Syu'aib mengajak kebaikan dengan contoh, bukan hanya dengan kata-kata.",
      shots: [
        {
          phrase: "Aku hanya ingin",
          visual: "book",
          card: { title: "Aku hanya ingin perbaikan", subtitle: "QS. Hud: 88" },
        },
        { phrase: "Dan tidak ada", visual: "doorLight" },
        { phrase: "Teman-teman, Nabi Syu'aib", visual: "scaleFair" },
      ],
      sfx: [
        { sound: "ding", at: { phrase: "tetap sabar" }, volume: 0.4 },
        { sound: "sparkle", at: { phrase: "perbaikan" }, volume: 0.55 },
        { sound: "sparkle", at: { phrase: "aku bertawakal" }, volume: 0.6 },
      ],
    },
    {
      id: "08-doa",
      visual: "doa",
      label: "Ucapan Nabi Syu'aib",
      text:
        "Ucapan Nabi Syu'aib ini indah sekali untuk kita hafalkan: " +
        "Wa maa taufiiqii illaa billaah, 'alaihi tawakkaltu wa ilaihi uniib. " +
        "Artinya: dan petunjuk yang aku ikuti hanya dari Allah. Kepada-Nya aku bertawakal, dan kepada-Nya aku kembali. " +
        "Yuk, kita ucapkan bersama-sama!",
      doa: {
        arab: "وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ ۚ عَلَيْهِ تَوَكَّلْتُ وَإِلَيْهِ أُنِيبُ",
        latin: "Wa maa taufiiqii illaa billaah, 'alaihi tawakkaltu wa ilaihi uniib",
        arti: "Dan petunjuk yang aku ikuti hanya dari Allah. Kepada-Nya aku bertawakal dan kepada-Nya (pula) aku kembali.",
        sumber: "QS. Hud: 88",
        glowPhrase: "Yuk, kita ucapkan",
      },
      sfx: [
        { sound: "sparkle", at: { phrase: "Wa maa" }, volume: 0.5 },
        { sound: "sparkle", at: { phrase: "Yuk, kita ucapkan" }, volume: 0.7 },
      ],
    },
    {
      id: "09-ancaman",
      visual: "marketDusk",
      label: "Ancaman Kaum Madyan",
      sumber: "QS. Al-A'raf: 88 · Hud: 93",
      text:
        "Para pemuka kaum yang sombong malah mengancam: wahai Syu'aib, kami akan mengusirmu dan orang-orang yang beriman dari negeri kami! " +
        "Nabi Syu'aib menjawab dengan tenang: wahai kaumku, berbuatlah sesuai kemampuanmu, aku pun berbuat. " +
        "Kelak kamu akan mengetahui, siapa yang benar.",
      shots: [
        {
          phrase: "Nabi Syu'aib menjawab",
          visual: "book",
          card: { title: "Kelak kamu akan mengetahui", subtitle: "QS. Hud: 93" },
        },
        { phrase: "Kelak kamu", visual: "skyCloud" },
      ],
      sfx: [
        { sound: "dung", at: { phrase: "mengancam" }, volume: 0.45 },
        { sound: "ding", at: { phrase: "dengan tenang" }, volume: 0.4 },
      ],
    },
    {
      id: "10-selamat",
      visual: "footprints",
      label: "Diselamatkan dengan Rahmat Allah",
      sumber: "QS. Hud: 94–95 · Al-A'raf: 91",
      text:
        "Lalu, datanglah keputusan Allah. " +
        "Allah menyelamatkan Nabi Syu'aib dan orang-orang yang beriman bersamanya, dengan rahmat-Nya. " +
        "Adapun orang-orang yang zalim, mereka ditimpa suara yang sangat keras dan gempa. " +
        "Negeri itu menjadi sepi, seolah-olah mereka belum pernah tinggal di sana.",
      shots: [
        {
          phrase: "Allah menyelamatkan",
          visual: "book",
          card: { title: "Diselamatkan dengan rahmat Allah", subtitle: "QS. Hud: 94" },
        },
        { phrase: "Adapun orang-orang", visual: "quake" },
        { phrase: "Negeri itu", visual: "cityQuiet" },
      ],
      sfx: [
        { sound: "ding", at: { phrase: "keputusan Allah" }, volume: 0.45 },
        { sound: "sparkle", at: { phrase: "dengan rahmat-Nya" }, volume: 0.6 },
        { sound: "dung", at: { phrase: "suara yang sangat keras" }, volume: 0.55 },
      ],
    },
    {
      id: "11-pesan",
      visual: "scaleFair",
      label: "Pesan untuk Kita",
      sumber: "QS. Al-Muthaffifin: 1–3",
      text:
        "Teman-teman, Allah juga berfirman dalam surah Al-Muthaffifin: celakalah orang-orang yang curang. " +
        "Yaitu orang yang kalau menerima takaran dari orang lain, minta dipenuhi. Tapi kalau menakar atau menimbang untuk orang lain, mereka mengurangi. " +
        "Jadi, kalau berbagi kue dengan adik, bagilah dengan adil. Kalau bermain, jujurlah menunggu giliran.",
      shots: [
        {
          phrase: "Teman-teman, Allah",
          visual: "book",
          card: { title: "Celakalah orang-orang yang curang", subtitle: "QS. Al-Muthaffifin: 1" },
        },
        { phrase: "Yaitu orang", visual: "measureFair" },
        { phrase: "Jadi, kalau", visual: "shareCake" },
      ],
      sfx: [
        { sound: "ding", at: { phrase: "Al-Muthaffifin" }, volume: 0.45 },
        { sound: "pop", at: { phrase: "berbagi kue" }, volume: 0.5 },
        { sound: "sparkle", at: { phrase: "jujurlah" }, volume: 0.6 },
      ],
    },
    {
      id: "12-hikmah",
      visual: "hikmah",
      text:
        "Nah, teman-teman, apa saja hikmah dari kisah ini? " +
        "Pertama, jujurlah saat menimbang, menakar, dan berjual beli. " +
        "Kedua, jangan mengambil hak orang lain, walaupun sedikit. " +
        "Ketiga, ajaklah kepada kebaikan dengan lembut dan sabar, walaupun ditolak. " +
        "Dan keempat, bertawakallah kepada Allah dalam semua urusan.",
      hikmah: [
        { icon: "heart", title: "Jujur menimbang", phrase: "Pertama" },
        { icon: "hands", title: "Jaga hak orang lain", phrase: "Kedua" },
        { icon: "sprout", title: "Lembut & sabar", phrase: "Ketiga" },
        { icon: "star", title: "Bertawakal kepada Allah", phrase: "keempat" },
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
        "Apa yang dikurangi oleh penduduk Madyan saat berdagang? " +
        "Pilihannya: Air sungai. Takaran dan timbangan. Jumlah bintang. " +
        "Coba tebak dulu, teman-teman... " +
        "Jawabannya adalah, takaran dan timbangan! Hebat! " +
        "Karena itu, Nabi Syu'aib mengajak mereka berlaku jujur.",
      quiz: {
        question: "Apa yang dikurangi penduduk Madyan?",
        options: ["Air sungai", "Takaran dan timbangan", "Jumlah bintang"],
        answer: 1,
        revealPhrase: "Jawabannya adalah",
      },
      sfx: [
        { sound: "pop", at: { phrase: "Air sungai." }, volume: 0.5 },
        { sound: "pop", at: { phrase: "Takaran dan timbangan." }, volume: 0.5 },
        { sound: "pop", at: { phrase: "Jumlah bintang." }, volume: 0.5 },
        { sound: "yay", at: { phrase: "Hebat" }, volume: 0.5 },
      ],
    },
    {
      id: "14-penutup",
      visual: "outro",
      text:
        "Semoga Allah menjadikan kita anak-anak yang jujur, adil, dan selalu bertawakal kepada-Nya. Aamiin. " +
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
