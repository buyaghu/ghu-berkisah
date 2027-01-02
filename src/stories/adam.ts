import type { Story } from "../types";
import { pembuka } from "./common";

// Kisah Nabi Adam 'alaihissalam & doa taubat
//
// Pedoman sumber: alur kisah hanya dari Al-Qur'an, QS. Al-Baqarah: 30–38, Al-A'raf: 11–25, Thaha: 115–123,
// Al-Kahfi: 50, Ali 'Imran: 59, dan hadits shahih (Bukhari 3326, 3330; Muslim 2841).
// Terjemahan mengikuti makna terjemahan Kemenag, disederhanakan untuk anak.
//
// Detail tanpa dalil / israiliyyat TIDAK dipakai: jenis pohon atau buahnya, ular dan merak, tempat turun di bumi,
// Hawa sebagai penggoda (QS. Thaha: 121 menyebut keduanya). Aurat (QS. Al-A'raf: 22) dibahasakan halus.
// Tiga hal disebut terang sebagai penjelasan ulama: arti khalifah, sujud penghormatan, dan "kalimat" QS. Al-Baqarah: 37.
//
// Catatan adab: Nabi Adam, Hawa, malaikat, dan Iblis TIDAK digambarkan (tanpa wajah, tubuh, siluet, bayangan, tangan,
// maupun lambang pengganti). Yang digambar: bumi, tanah, benda-benda, taman, satu pohon tanpa buah, daun, langit, cahaya.
// Satu-satunya karakter manusia yang digambar adalah Ghu sang narator.

export const adam: Story = {
  id: "adam",
  title: "Kisah Nabi Adam",
  subtitle: "Satu Pohon dan Doa Taubat",
  titlePhrase: "Nabi Adam 'alaihissalam",
  introHook: {
    phrase: "Lihat, ada satu pohon",
    art: "tree",
    cardPhrase: "Bunyinya apa",
    cardTitle: "Doa saat berbuat salah?",
    teaser: "Pohon apa ini?",
  },
  accent: "#4E8A4A",
  sources: [
    "QS. Al-Baqarah: 30–33 (Allah hendak menjadikan khalifah di bumi; Nabi Adam diajari nama-nama semuanya)",
    "QS. Ali 'Imran: 59 (Allah menciptakan Nabi Adam dari tanah)",
    "QS. Al-Baqarah: 34, Al-A'raf: 11–12 & Al-Kahfi: 50 (perintah sujud; Iblis dari golongan jin menolak dan sombong)",
    "QS. Al-Baqarah: 35, Al-A'raf: 19 & Thaha: 117–119 (tinggal di surga; satu pohon yang tidak boleh didekati; setan adalah musuh)",
    "QS. Al-A'raf: 20–22 & Thaha: 115, 120–121 (bisikan dan sumpah palsu setan; Nabi Adam lupa; keduanya memakan dari pohon itu)",
    "QS. Al-A'raf: 23 (doa taubat Nabi Adam dan istrinya)",
    "QS. Al-Baqarah: 37 & Thaha: 122 (Allah menerima tobatnya)",
    "QS. Al-Baqarah: 36, 38 & Al-A'raf: 24 (turun ke bumi; petunjuk Allah)",
    "HR. Bukhari no. 3326 & Muslim no. 2841 (tinggi Nabi Adam enam puluh hasta; salam kepada para malaikat)",
    "HR. Bukhari no. 3330 (nama Hawa)",
  ],
  scenes: [
    {
      id: "01-intro",
      visual: "intro",
      text:
        pembuka("Nabi Adam 'alaihissalam, manusia pertama") +
        "Lihat, ada satu pohon yang tidak boleh didekati! Lalu, ada doa pendek saat kita berbuat salah. Bunyinya apa, ya? " +
        "Ini petunjuknya: doa itu dimulai dengan kata, Rabbanaa. Yuk, kita simak kisahnya!",
      sfx: [
        { sound: "ding", at: 0.3, volume: 0.5 },
        { sound: "tumbuh", at: { phrase: "Lihat, ada satu pohon" }, volume: 0.4 },
        { sound: "pop", at: { phrase: "Bunyinya apa" }, volume: 0.5 },
        { sound: "sparkle", at: { phrase: "Ini petunjuknya" }, volume: 0.5 },
      ],
    },
    {
      id: "02-tanah",
      visual: "earthEmpty",
      label: "Manusia Pertama",
      sumber: "QS. Al-Baqarah: 30 · Ali 'Imran: 59",
      text:
        "Teman-teman, dahulu, belum ada satu pun manusia. " +
        "Lalu Allah berfirman kepada para malaikat: Aku hendak menjadikan khalifah di bumi. " +
        "Kata para ulama, khalifah itu yang diberi amanah untuk mengurus bumi. " +
        "Para malaikat pun bertanya. Allah menjawab: sungguh, Aku mengetahui apa yang tidak kamu ketahui. " +
        "Kemudian, Allah menciptakan Nabi Adam dari tanah. Masya Allah!",
      shots: [
        {
          phrase: "Lalu Allah berfirman",
          visual: "book",
          card: { title: "Aku hendak menjadikan khalifah di bumi", subtitle: "QS. Al-Baqarah: 30" },
        },
        { phrase: "Kata para ulama", visual: "earthGlobe" },
        { phrase: "Kemudian, Allah menciptakan", visual: "soil" },
      ],
      sfx: [
        { sound: "burung", at: 0.4, volume: 0.3 },
        { sound: "ding", at: { phrase: "Lalu Allah berfirman" }, volume: 0.4 },
        { sound: "sparkle", at: { phrase: "Masya Allah" }, volume: 0.55 },
      ],
    },
    {
      id: "03-nama",
      visual: "names",
      label: "Diajari Nama-Nama",
      sumber: "QS. Al-Baqarah: 31–33",
      text:
        "Allah mengajarkan kepada Nabi Adam nama-nama semuanya. " +
        "Lalu Allah bertanya kepada para malaikat: sebutkanlah nama semua ini! " +
        "Para malaikat menjawab: Mahasuci Engkau. Tidak ada pengetahuan bagi kami, selain yang telah Engkau ajarkan kepada kami. " +
        "Kemudian, Nabi Adam menyebutkan nama-nama itu. " +
        "Jadi, semua ilmu itu dari Allah. Kalau kita belum tahu, tidak apa-apa bilang: aku belum tahu. Lalu, kita belajar!",
      shots: [
        {
          phrase: "Para malaikat menjawab",
          visual: "book",
          card: { title: "Mahasuci Engkau", subtitle: "Jawaban para malaikat · QS. Al-Baqarah: 32" },
        },
        { phrase: "Kemudian, Nabi Adam", visual: "names" },
        { phrase: "Jadi, semua ilmu", visual: "learn" },
      ],
      sfx: [
        { sound: "pop", at: 0.8, volume: 0.45 },
        { sound: "pop", at: { phrase: "nama-nama semuanya" }, volume: 0.45 },
        { sound: "ding", at: { phrase: "Para malaikat menjawab" }, volume: 0.4 },
        { sound: "sparkle", at: { phrase: "Jadi, semua ilmu" }, volume: 0.55 },
      ],
    },
    {
      id: "04-salam",
      visual: "salamSky",
      label: "Salam Nabi Adam",
      sumber: "HR. Bukhari 3326 · HR. Muslim 2841",
      text:
        "Dalam hadits shahih, Nabi Muhammad shallallahu 'alaihi wa sallam bercerita, tinggi Nabi Adam enam puluh hasta. Tinggi sekali! " +
        "Lalu Allah menyuruh Nabi Adam memberi salam kepada para malaikat. " +
        "Nabi Adam mengucapkan: Assalamu'alaikum. " +
        "Para malaikat menjawab: Assalamu'alaika wa rahmatullah. Mereka menambahkan, wa rahmatullah. " +
        "Jadi, saat kita mengucapkan salam, kita mengikuti salam Nabi Adam. Indah, ya!",
      shots: [
        {
          phrase: "Nabi Adam mengucapkan",
          visual: "book",
          card: { title: "Assalamu'alaikum", subtitle: "HR. Bukhari no. 3326" },
        },
        { phrase: "Jadi, saat kita", visual: "salamHome" },
      ],
      sfx: [
        { sound: "pop", at: { phrase: "Tinggi sekali" }, volume: 0.45 },
        { sound: "ding", at: { phrase: "Nabi Adam mengucapkan" }, volume: 0.45 },
        { sound: "sparkle", at: { phrase: "Jadi, saat kita" }, volume: 0.55 },
      ],
    },
    {
      id: "05-sujud",
      visual: "salamSky",
      label: "Jangan Sombong",
      sumber: "QS. Al-Baqarah: 34 · Al-A'raf: 11–12 · Al-Kahfi: 50",
      text:
        "Allah juga memerintahkan para malaikat: sujudlah kamu kepada Adam! Mereka pun langsung taat. " +
        "Kata para ulama, itu sujud penghormatan, karena menaati Allah, bukan menyembah Nabi Adam. Kita hanya menyembah Allah. " +
        "Tapi, Iblis menolak. Iblis itu dari golongan jin. " +
        "Ia berkata: aku lebih baik daripada dia. Engkau ciptakan aku dari api, sedangkan dia dari tanah. " +
        "Wah, itu namanya sombong. Kita jangan merasa lebih baik daripada orang lain, ya!",
      shots: [
        {
          phrase: "Kata para ulama",
          visual: "book",
          card: { title: "Kita hanya menyembah Allah", subtitle: "Sujud penghormatan · penjelasan ulama tafsir" },
        },
        { phrase: "Tapi, Iblis menolak", visual: "duskLand" },
        { phrase: "Engkau ciptakan aku", visual: "fireSoil" },
        { phrase: "Kita jangan merasa", visual: "earthEmpty" },
      ],
      sfx: [
        { sound: "sparkle", at: { phrase: "Mereka pun langsung taat" }, volume: 0.5 },
        { sound: "dung", at: { phrase: "Tapi, Iblis menolak" }, volume: 0.3 },
        { sound: "pop", at: { phrase: "dari api" }, volume: 0.45 },
        { sound: "pop", at: { phrase: "dari tanah" }, volume: 0.45 },
      ],
    },
    {
      id: "06-surga",
      visual: "paradise",
      label: "Satu Pohon",
      sumber: "QS. Al-A'raf: 19 · Thaha: 117–119 · HR. Bukhari 3330",
      text:
        "Lalu, Allah menyuruh Nabi Adam dan istrinya tinggal di surga. Dalam hadits shahih, namanya Hawa. " +
        "Di sana, mereka tidak kelaparan, tidak kehausan, dan tidak kepanasan. Mereka boleh makan apa saja yang mereka suka. " +
        "Tapi, ada satu larangan. Allah berfirman: janganlah kamu dekati pohon yang satu ini! " +
        "Pohon apa itu, ya? Al-Qur'an tidak menyebutkan namanya. Jadi, kita jawab: Allahu a'lam, Allah yang lebih tahu. " +
        "Allah juga mengingatkan, setan itu musuh bagi mereka.",
      shots: [
        { phrase: "Tapi, ada satu larangan", visual: "oneTree" },
        {
          phrase: "Jadi, kita jawab",
          visual: "book",
          card: { title: "Allahu a'lam", subtitle: "Allah yang lebih tahu" },
        },
        { phrase: "Allah juga mengingatkan", visual: "oneTree" },
      ],
      sfx: [
        { sound: "burung", at: 0.4, volume: 0.3 },
        { sound: "ding", at: { phrase: "Tapi, ada satu larangan" }, volume: 0.45 },
        { sound: "pop", at: { phrase: "Pohon apa itu" }, volume: 0.5 },
        { sound: "sparkle", at: { phrase: "Allahu a'lam" }, volume: 0.5 },
      ],
    },
    {
      id: "07-bisikan",
      visual: "treeDusk",
      label: "Bisikan Setan",
      sumber: "QS. Al-A'raf: 20–22 · Thaha: 120",
      text:
        "Kemudian, setan membisikkan pikiran jahat kepada mereka. " +
        "Katanya, itu pohon keabadian. Ia bahkan bersumpah: sesungguhnya aku ini benar-benar pemberi nasihat bagimu. " +
        "Padahal, itu bohong! Setan hanya ingin menipu. " +
        "Teman-teman, kalau ada bisikan untuk berbuat salah, jangan diikuti, ya! " +
        "Kita berlindung kepada Allah. Yuk, ucapkan bersama Ghu: A'uudzu billaahi minasy syaithaanir rajiim.",
      shots: [
        {
          phrase: "Padahal, itu bohong",
          visual: "book",
          card: { title: "Setan menipu", subtitle: "Makna QS. Al-A'raf: 20–22" },
        },
        { phrase: "Teman-teman, kalau ada", visual: "nightGlow" },
      ],
      sfx: [
        { sound: "angin", at: 0.4, volume: 0.2 },
        { sound: "ding", at: { phrase: "Padahal, itu bohong" }, volume: 0.45 },
        { sound: "sparkle", at: { phrase: "A'uudzu billaahi" }, volume: 0.6 },
      ],
    },
    {
      id: "08-lupa",
      visual: "leavesFall",
      label: "Nabi Adam Lupa",
      sumber: "QS. Thaha: 115, 121 · Al-A'raf: 22",
      text:
        "Nabi Adam lupa akan pesan Allah. Lalu, mereka berdua memakan dari pohon itu. " +
        "Ingat ya, keduanya, bukan salah satu saja. " +
        "Setelah itu, mereka menutupi diri dengan daun-daun surga. " +
        "Allah menyeru mereka: bukankah Aku telah melarang kamu dari pohon itu? " +
        "Lalu, apa yang mereka lakukan? Yuk, kita belajar dari mereka!",
      shots: [
        {
          phrase: "Allah menyeru mereka",
          visual: "book",
          card: { title: "Bukankah Aku telah melarang kamu dari pohon itu?", subtitle: "QS. Al-A'raf: 22" },
        },
        { phrase: "Lalu, apa yang", visual: "nightGlow" },
      ],
      sfx: [
        { sound: "dung", at: { phrase: "Lalu, mereka berdua" }, volume: 0.25 },
        { sound: "ding", at: { phrase: "Allah menyeru mereka" }, volume: 0.4 },
        { sound: "pop", at: { phrase: "Yuk, kita belajar" }, volume: 0.5 },
      ],
    },
    {
      id: "09-mengaku",
      visual: "nightGlow",
      label: "Mengaku Salah",
      sumber: "QS. Al-A'raf: 23",
      text:
        "Nabi Adam dan istrinya tidak mencari alasan. Mereka mengaku salah, dan segera memohon ampun kepada Allah. " +
        "Teman-teman, kita juga bisa lupa dan berbuat salah. Misalnya, menumpahkan air, lalu diam saja. " +
        "Yang baik itu, mengaku, minta maaf, dan minta ampun kepada Allah. " +
        "Nah, inilah doa yang dimulai dengan, Rabbanaa. Yuk, kita baca!",
      shots: [
        { phrase: "Teman-teman, kita juga", visual: "spill" },
        { phrase: "Nah, inilah doa", visual: "dawnLight" },
      ],
      sfx: [
        { sound: "splash", at: { phrase: "menumpahkan air" }, volume: 0.3 },
        { sound: "ding", at: { phrase: "Yang baik itu" }, volume: 0.45 },
        { sound: "sparkle", at: { phrase: "Nah, inilah doa" }, volume: 0.6 },
      ],
    },
    {
      id: "10-doa",
      visual: "doa",
      label: "Doa Taubat Nabi Adam",
      text:
        "Rabbanaa zhalamnaa anfusanaa, wa il lam taghfir lanaa wa tarhamnaa, lanakuunanna minal khaasiriin. " +
        "Artinya: Ya Tuhan kami, kami telah menzalimi diri kami sendiri. " +
        "Jika Engkau tidak mengampuni kami dan tidak merahmati kami, niscaya kami termasuk orang-orang yang rugi. " +
        "Jadi, kalau kita berbuat salah, baca doanya, ya! Dan jangan diulangi lagi.",
      doa: {
        arab: "رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ",
        latin: "Rabbanaa zhalamnaa anfusanaa, wa il lam taghfir lanaa wa tarhamnaa, lanakuunanna minal khaasiriin.",
        arti: "Ya Tuhan kami, kami telah menzalimi diri kami sendiri. Jika Engkau tidak mengampuni kami dan tidak merahmati kami, niscaya kami termasuk orang-orang yang rugi.",
        sumber: "QS. Al-A'raf: 23",
        glowPhrase: "Jadi, kalau kita",
      },
      sfx: [
        { sound: "sparkle", at: { phrase: "Rabbanaa" }, volume: 0.5 },
        { sound: "sparkle", at: { phrase: "Jadi, kalau kita" }, volume: 0.65 },
      ],
    },
    {
      id: "11-diterima",
      visual: "dawnLight",
      label: "Tobatnya Diterima",
      sumber: "QS. Al-Baqarah: 37 · Thaha: 122",
      text:
        "Apakah Allah menerima tobat Nabi Adam? Ya! Alhamdulillah! " +
        "Dalam Al-Qur'an disebutkan, Nabi Adam menerima beberapa kalimat dari Tuhannya, lalu Allah menerima tobatnya. " +
        "Menurut penjelasan banyak ulama tafsir, kalimat itu adalah doa yang tadi kita baca. " +
        "Sungguh, Allah Maha Penerima tobat, Maha Penyayang.",
      shots: [
        {
          phrase: "Dalam Al-Qur'an",
          visual: "book",
          card: { title: "Allah menerima tobatnya", subtitle: "QS. Al-Baqarah: 37" },
        },
        { phrase: "Sungguh, Allah Maha", visual: "bloom" },
      ],
      sfx: [
        { sound: "yay", at: { phrase: "Alhamdulillah" }, volume: 0.35 },
        { sound: "tumbuh", at: { phrase: "Sungguh, Allah Maha" }, volume: 0.45 },
      ],
    },
    {
      id: "12-bumi",
      visual: "earthGlobe",
      label: "Tinggal di Bumi",
      sumber: "QS. Al-Baqarah: 36, 38 · Al-A'raf: 24",
      text:
        "Kemudian, Allah menyuruh Nabi Adam dan istrinya turun, dan tinggal di bumi. Di bumi bagian mana? Allahu a'lam. " +
        "Allah berjanji akan memberi petunjuk. " +
        "Siapa yang mengikuti petunjuk Allah, tidak ada rasa takut pada mereka, dan mereka tidak bersedih hati. " +
        "Kita semua adalah anak cucu Nabi Adam. Jadi, kita bersaudara, dan ayo ikuti petunjuk Allah!",
      shots: [
        { phrase: "Allah berjanji", visual: "lightPath" },
        { phrase: "Kita semua adalah", visual: "earthEmpty" },
      ],
      sfx: [
        { sound: "ding", at: { phrase: "Allah berjanji" }, volume: 0.4 },
        { sound: "sparkle", at: { phrase: "Siapa yang mengikuti" }, volume: 0.5 },
        { sound: "burung", at: { phrase: "Kita semua adalah" }, volume: 0.3 },
      ],
    },
    {
      id: "13-hikmah",
      visual: "hikmah",
      text:
        "Nah, apa saja hikmah dari kisah ini? " +
        "Pertama, semua ilmu dari Allah, jadi kita rajin belajar. " +
        "Kedua, jangan sombong, dan jangan merasa paling baik. " +
        "Ketiga, jangan ikuti bisikan setan. " +
        "Dan keempat, kalau berbuat salah, segera mengaku dan bertobat.",
      hikmah: [
        { icon: "light", title: "Rajin belajar", phrase: "Pertama" },
        { icon: "star", title: "Jangan sombong", phrase: "Kedua" },
        { icon: "heart", title: "Jangan ikuti bisikan setan", phrase: "Ketiga" },
        { icon: "hands", title: "Segera bertobat", phrase: "keempat" },
      ],
      sfx: [
        { sound: "ding", at: { phrase: "Pertama" }, volume: 0.6 },
        { sound: "ding", at: { phrase: "Kedua" }, volume: 0.6 },
        { sound: "ding", at: { phrase: "Ketiga" }, volume: 0.6 },
        { sound: "ding", at: { phrase: "keempat" }, volume: 0.6 },
      ],
    },
    {
      id: "14-tebak",
      visual: "quiz",
      label: "Ayo Tebak!",
      text:
        "Sekarang, ayo kita main tebak-tebakan! " +
        "Dari apa Allah menciptakan Nabi Adam? " +
        "Pilihannya: Dari api. Dari tanah. Dari awan. " +
        "Coba tebak dulu, teman-teman... " +
        "Jawabannya adalah, dari tanah! Hebat! " +
        "Semua ciptaan Allah, jadi kita tidak boleh sombong, ya.",
      quiz: {
        question: "Dari apa Nabi Adam diciptakan?",
        options: ["Dari api", "Dari tanah", "Dari awan"],
        answer: 1,
        revealPhrase: "Jawabannya adalah",
      },
      sfx: [
        { sound: "pop", at: { phrase: "Dari api." }, volume: 0.5 },
        { sound: "pop", at: { phrase: "Dari tanah." }, volume: 0.5 },
        { sound: "pop", at: { phrase: "Dari awan." }, volume: 0.5 },
        { sound: "yay", at: { phrase: "Hebat" }, volume: 0.5 },
      ],
    },
    {
      id: "15-penutup",
      visual: "outro",
      text:
        "Semoga Allah mengampuni kita, dan menjadikan kita anak-anak yang rendah hati dan jujur. Aamiin. " +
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
