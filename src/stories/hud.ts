import type { Story } from "../types";
import { pembuka } from "./common";

// Kisah Nabi Hud 'alaihissalam & kaum 'Ad
//
// Pedoman sumber: alur kisah hanya dari Al-Qur'an, QS. Al-A'raf: 65–72, Hud: 50–60, Asy-Syu'ara: 123–140,
// Fussilat: 15–16, Al-Ahqaf: 21–25, Al-Haqqah: 6–8, Al-Fajr: 6–8, dan hadits shahih (Bukhari 3205, 3206, 4829;
// Muslim 899, 900). Terjemahan mengikuti makna terjemahan Kemenag, disederhanakan untuk anak.
//
// Detail tanpa dalil / israiliyyat TIDAK dipakai: kota emas atau "surga Syaddad", angka tinggi badan kaum 'Ad,
// utusan 'Ad ke Makkah, pilihan tiga warna awan.
//
// Catatan adab: Nabi Hud dan Nabi Muhammad TIDAK digambarkan (tanpa wajah, tubuh, siluet, bayangan, tangan).
// Kaum 'Ad, orang beriman, dan Aisyah juga tidak digambar. Yang digambar: lembah pasir, tiang dan bangunan tinggi,
// kebun, ternak, awan, angin, hujan, dan rumah kosong. Azab dibahasakan lembut, tanpa jasad.
// Satu-satunya karakter manusia yang digambar adalah Ghu sang narator.

export const hud: Story = {
  id: "hud",
  title: "Kisah Nabi Hud",
  subtitle: "Awan Besar dan Kaum 'Ad",
  titlePhrase: "Nabi Hud 'alaihissalam",
  introHook: {
    phrase: "Lihat, ada awan",
    art: "cloud",
    cardPhrase: "Hujan, atau bukan",
    cardTitle: "Hujan, atau bukan, ya?",
    teaser: "Awan apa ini?",
  },
  accent: "#3F7C9E",
  sources: [
    "QS. Al-A'raf: 65–70, 72 (Nabi Hud diutus kepada kaum 'Ad; nikmat tubuh yang tinggi, besar, dan kuat; jawaban Nabi Hud saat diejek; Nabi Hud dan orang beriman diselamatkan)",
    "QS. Hud: 50–53 (sembahlah Allah, tanpa meminta imbalan; mohonlah ampunan, niscaya Allah menurunkan hujan dan menambah kekuatan; kaum 'Ad menolak meninggalkan sembahan mereka)",
    "QS. Hud: 54–56 (Nabi Hud bertawakal kepada Allah) dan QS. Hud: 58 (Nabi Hud dan orang beriman diselamatkan)",
    "QS. Asy-Syu'ara: 128–134 (istana dan benteng; hewan ternak, anak-anak, kebun, dan mata air)",
    "QS. Fussilat: 15 (kaum 'Ad menyombongkan diri: siapa yang lebih hebat kekuatannya daripada kami?)",
    "QS. Al-Fajr: 6–8 (bangunan-bangunan yang tinggi)",
    "QS. Al-Ahqaf: 21–25 (lembah Al-Ahqaf; awan yang disangka hujan, ternyata angin; tinggal bekas tempat tinggal mereka)",
    "QS. Al-Haqqah: 6–7 (angin yang sangat dingin, tujuh malam delapan hari)",
    "HR. Bukhari no. 3205 & Muslim no. 900 (kaum 'Ad dibinasakan dengan angin dabur, angin dari barat)",
    "HR. Bukhari no. 3206, 4829 & Muslim no. 899 (Nabi Muhammad ﷺ khawatir saat melihat awan, dan lega saat hujan turun)",
    "HR. Muslim no. 899 (doa saat angin bertiup kencang)",
  ],
  scenes: [
    {
      id: "01-intro",
      visual: "intro",
      text:
        pembuka("Nabi Hud 'alaihissalam dan kaum 'Ad") +
        "Lihat, ada awan besar datang! Hujan, atau bukan, ya? " +
        "Ini petunjuknya: ia tidak terlihat, tapi bisa kita rasakan. Yuk, kita simak kisahnya!",
      sfx: [
        { sound: "ding", at: 0.3, volume: 0.5 },
        { sound: "angin", at: { phrase: "Lihat, ada awan" }, volume: 0.3 },
        { sound: "pop", at: { phrase: "Hujan, atau bukan" }, volume: 0.5 },
        { sound: "sparkle", at: { phrase: "Ini petunjuknya" }, volume: 0.5 },
      ],
    },
    {
      id: "02-ad",
      visual: "adValley",
      label: "Negeri Kaum 'Ad",
      sumber: "QS. Al-A'raf: 69 · Al-Ahqaf: 21 · Asy-Syu'ara: 133–134 · Al-Fajr: 7",
      text:
        "Teman-teman, dahulu ada kaum yang bernama 'Ad. Mereka hidup sesudah kaum Nabi Nuh, di lembah yang bernama Al-Ahqaf. " +
        "Allah memberi mereka tubuh yang tinggi, besar, dan kuat. " +
        "Allah juga memberi mereka hewan ternak, anak-anak, kebun-kebun, dan mata air. " +
        "Bangunan mereka pun tinggi-tinggi. Masya Allah, banyak sekali nikmat dari Allah!",
      shots: [
        { phrase: "Allah memberi mereka tubuh", visual: "adStrong" },
        { phrase: "Allah juga memberi", visual: "adGarden" },
        { phrase: "Bangunan mereka", visual: "adPillars" },
      ],
      sfx: [
        { sound: "burung", at: 0.4, volume: 0.3 },
        { sound: "pop", at: { phrase: "tinggi, besar" }, volume: 0.45 },
        { sound: "sparkle", at: { phrase: "mata air" }, volume: 0.55 },
        { sound: "ding", at: { phrase: "Masya Allah" }, volume: 0.45 },
      ],
    },
    {
      id: "03-sombong",
      visual: "adValleyDusk",
      label: "Kaum yang Sombong",
      sumber: "QS. Hud: 50, 53 · Fussilat: 15 · Asy-Syu'ara: 128–129",
      text:
        "Tapi sayang, mereka menyembah selain Allah. Mereka juga menjadi sombong. " +
        "Mereka berkata: siapakah yang lebih hebat kekuatannya daripada kami? " +
        "Mereka mendirikan istana di tanah yang tinggi untuk bermegah-megahan, dan membuat benteng, dengan harapan hidup kekal. " +
        "Padahal, Allah yang menciptakan mereka, lebih hebat kekuatan-Nya daripada mereka.",
      shots: [
        {
          phrase: "Mereka berkata",
          visual: "book",
          card: { title: "Siapa yang lebih kuat dari kami?", subtitle: "Ucapan sombong kaum 'Ad · QS. Fussilat: 15" },
        },
        { phrase: "Mereka mendirikan", visual: "adPalace" },
        { phrase: "Padahal, Allah", visual: "adNight" },
      ],
      sfx: [
        { sound: "dung", at: { phrase: "Tapi sayang" }, volume: 0.3 },
        { sound: "pop", at: { phrase: "mendirikan istana" }, volume: 0.45 },
        { sound: "sparkle", at: { phrase: "Padahal, Allah" }, volume: 0.6 },
      ],
    },
    {
      id: "04-seruan",
      visual: "adDawn",
      label: "Sembahlah Allah",
      sumber: "QS. Hud: 50–51 · Al-A'raf: 68",
      text:
        "Lalu, Allah mengutus kepada kaum 'Ad saudara mereka sendiri, yaitu Nabi Hud. " +
        "Nabi Hud berkata: wahai kaumku, sembahlah Allah! Tidak ada tuhan bagimu selain Dia. " +
        "Nabi Hud tidak meminta imbalan sedikit pun. Imbalannya hanya dari Allah. " +
        "Beliau adalah penasihat yang tepercaya, yang menyampaikan amanat dari Tuhannya.",
      shots: [
        {
          phrase: "Nabi Hud berkata",
          visual: "book",
          card: { title: "Wahai kaumku, sembahlah Allah!", subtitle: "QS. Hud: 50" },
        },
        { phrase: "Nabi Hud tidak meminta", visual: "adPath" },
        { phrase: "Beliau adalah", visual: "adDawn" },
      ],
      sfx: [
        { sound: "ding", at: { phrase: "Nabi Hud." }, volume: 0.45 },
        { sound: "sparkle", at: { phrase: "sembahlah Allah" }, volume: 0.55 },
        { sound: "burung", at: { phrase: "Beliau adalah" }, volume: 0.25 },
      ],
    },
    {
      id: "05-istigfar",
      visual: "book",
      card: { title: "Mohonlah ampunan kepada Tuhanmu", subtitle: "QS. Hud: 52" },
      label: "Yuk, Istigfar",
      sumber: "QS. Hud: 52",
      text:
        "Nabi Hud juga berkata: mohonlah ampunan kepada Tuhanmu, kemudian bertobatlah kepada-Nya. " +
        "Niscaya Dia menurunkan untukmu hujan yang sangat deras, dan menambahkan kekuatan melebihi kekuatanmu. " +
        "Teman-teman, kita juga pernah berbuat salah, kan? Kalau salah, kita segera minta ampun kepada Allah. " +
        "Yuk, ucapkan bersama Ghu! Astaghfirullah.",
      shots: [
        { phrase: "Niscaya Dia", visual: "rainGift" },
        { phrase: "Teman-teman, kita", visual: "adNight" },
      ],
      sfx: [
        { sound: "tumbuh", at: { phrase: "hujan yang sangat deras" }, volume: 0.45 },
        { sound: "ding", at: { phrase: "Teman-teman, kita" }, volume: 0.4 },
        { sound: "sparkle", at: { phrase: "Astaghfirullah" }, volume: 0.65 },
      ],
    },
    {
      id: "06-menolak",
      visual: "adValleyDusk",
      label: "Dijawab dengan Baik",
      sumber: "QS. Al-A'raf: 66–67 · Al-Ahqaf: 22",
      text:
        "Tapi, para pemuka kaum 'Ad menolak. Mereka malah mengejek Nabi Hud, katanya beliau kurang akal. " +
        "Apakah Nabi Hud membalas dengan ejekan? Tidak! " +
        "Beliau menjawab: wahai kaumku, tidak ada padaku kekurangan akal sedikit pun, tetapi aku adalah rasul dari Tuhan semesta alam. " +
        "Mereka tetap tidak mau percaya. Mereka malah menantang: datangkanlah azab yang engkau janjikan itu! Azab itu hukuman dari Allah.",
      shots: [
        { phrase: "Apakah Nabi Hud", visual: "adPath" },
        {
          phrase: "Beliau menjawab",
          visual: "book",
          card: { title: "Aku adalah rasul dari Tuhan semesta alam", subtitle: "QS. Al-A'raf: 67" },
        },
        { phrase: "Mereka tetap", visual: "adPalace" },
      ],
      sfx: [
        { sound: "pop", at: { phrase: "menolak" }, volume: 0.45 },
        { sound: "ding", at: { phrase: "Tidak!" }, volume: 0.5 },
        { sound: "dung", at: { phrase: "Mereka malah menantang" }, volume: 0.3 },
      ],
    },
    {
      id: "07-tawakal",
      visual: "adNight",
      label: "Bertawakal kepada Allah",
      sumber: "QS. Hud: 54–56",
      text:
        "Nabi Hud tidak gentar. Beliau berkata: sesungguhnya aku bertawakal kepada Allah, Tuhanku dan Tuhanmu. " +
        "Tidak ada satu pun makhluk yang bergerak di bumi, melainkan Allah yang menguasainya. " +
        "Teman-teman, semut yang kecil, burung yang terbang, dan unta yang besar, semuanya dalam kekuasaan Allah. " +
        "Bertawakal itu, kita berusaha, lalu berserah diri kepada Allah.",
      shots: [
        {
          phrase: "Beliau berkata",
          visual: "book",
          card: { title: "Aku bertawakal kepada Allah", subtitle: "QS. Hud: 56" },
        },
        { phrase: "Tidak ada satu pun", visual: "creatures" },
        { phrase: "Bertawakal itu", visual: "adDawn" },
      ],
      sfx: [
        { sound: "sparkle", at: { phrase: "aku bertawakal" }, volume: 0.6 },
        { sound: "pop", at: { phrase: "semut yang kecil" }, volume: 0.5 },
        { sound: "burung", at: { phrase: "burung yang terbang" }, volume: 0.35 },
        { sound: "pop", at: { phrase: "unta yang besar" }, volume: 0.5 },
      ],
    },
    {
      id: "08-awan",
      visual: "cloudComing",
      label: "Awan Besar Datang",
      sumber: "QS. Al-Ahqaf: 24",
      text:
        "Kemudian, kaum 'Ad melihat awan, menuju ke lembah-lembah mereka. " +
        "Mereka berkata: inilah awan yang akan menurunkan hujan kepada kita! " +
        "Benarkah itu hujan? Ternyata, bukan! Itulah azab, hukuman dari Allah, yang dulu mereka minta supaya cepat datang. " +
        "Yang datang adalah angin. Nah, itu jawaban teka-teki kita! Tidak terlihat, tapi bisa kita rasakan. Angin!",
      shots: [
        {
          phrase: "Mereka berkata",
          visual: "book",
          card: { title: "Inilah awan yang akan menurunkan hujan!", subtitle: "Sangkaan kaum 'Ad · QS. Al-Ahqaf: 24" },
        },
        { phrase: "Benarkah itu", visual: "cloudOver" },
        { phrase: "Yang datang adalah", visual: "windSigns" },
      ],
      sfx: [
        { sound: "angin", at: 0.4, volume: 0.25 },
        { sound: "ding", at: { phrase: "Benarkah itu" }, volume: 0.45 },
        { sound: "angin", at: { phrase: "Yang datang adalah" }, volume: 0.4 },
        { sound: "sparkle", at: { phrase: "Nah, itu jawaban" }, volume: 0.55 },
      ],
    },
    {
      id: "09-angin",
      visual: "windValley",
      label: "Tujuh Malam Delapan Hari",
      sumber: "QS. Al-Haqqah: 6–7 · Al-Ahqaf: 25 · HR. Bukhari 3205",
      text:
        "Angin itu sangat dingin, dan sangat kencang. Allah menimpakannya selama tujuh malam delapan hari, terus-menerus. " +
        "Dalam hadits shahih, Nabi Muhammad shallallahu 'alaihi wa sallam menyebutnya angin dabur, yaitu angin dari barat. " +
        "Kaum 'Ad yang merasa paling kuat, ternyata tidak bisa melawan angin. " +
        "Mereka pun binasa, dan yang terlihat hanya bekas tempat tinggal mereka.",
      shots: [
        { phrase: "Allah menimpakannya", visual: "windDays" },
        { phrase: "Dalam hadits shahih", visual: "westWind" },
        { phrase: "Kaum 'Ad yang", visual: "windValley" },
        { phrase: "Mereka pun binasa", visual: "adQuiet" },
      ],
      sfx: [
        { sound: "angin", at: 0.3, volume: 0.4 },
        { sound: "ding", at: { phrase: "Dalam hadits shahih" }, volume: 0.4 },
        { sound: "angin", at: { phrase: "Kaum 'Ad yang" }, volume: 0.35 },
      ],
    },
    {
      id: "10-selamat",
      visual: "adSafe",
      label: "Diselamatkan dengan Rahmat Allah",
      sumber: "QS. Hud: 58 · Al-A'raf: 72",
      text:
        "Lalu, bagaimana dengan Nabi Hud? " +
        "Allah menyelamatkan Nabi Hud, dan orang-orang yang beriman bersamanya, dengan rahmat-Nya. Alhamdulillah! " +
        "Jadi, sekuat apa pun kita, kita tetap butuh pertolongan Allah.",
      shots: [
        {
          phrase: "Allah menyelamatkan",
          visual: "book",
          card: { title: "Diselamatkan dengan rahmat Allah", subtitle: "QS. Hud: 58" },
        },
        { phrase: "Jadi, sekuat", visual: "adSafe" },
      ],
      sfx: [
        { sound: "sparkle", at: { phrase: "dengan rahmat-Nya" }, volume: 0.6 },
        { sound: "burung", at: { phrase: "Jadi, sekuat" }, volume: 0.3 },
      ],
    },
    {
      id: "11-khawatir",
      visual: "windowCloud",
      label: "Saat Langit Berawan",
      sumber: "HR. Muslim 899 · HR. Bukhari 3206 · QS. Al-Ahqaf: 24",
      text:
        "Teman-teman, Nabi Muhammad shallallahu 'alaihi wa sallam pun teringat kisah kaum 'Ad. " +
        "Mereka menyangka awan itu membawa hujan, padahal membawa angin azab. " +
        "Aisyah radhiyallahu 'anha bercerita, saat langit gelap berawan, beliau terlihat khawatir. " +
        "Kalau hujan sudah turun, barulah beliau lega. " +
        "Lalu, doa apa yang beliau baca, saat angin bertiup kencang?",
      shots: [
        {
          phrase: "Aisyah radhiyallahu",
          visual: "book",
          card: { title: "Khawatir melihat awan, lega saat hujan", subtitle: "HR. Muslim no. 899" },
        },
        { phrase: "Kalau hujan", visual: "windowRain" },
        { phrase: "Lalu, doa apa", visual: "windHome" },
      ],
      sfx: [
        { sound: "ding", at: { phrase: "Aisyah radhiyallahu" }, volume: 0.4 },
        { sound: "tumbuh", at: { phrase: "Kalau hujan" }, volume: 0.4 },
        { sound: "angin", at: { phrase: "Lalu, doa apa" }, volume: 0.35 },
      ],
    },
    {
      id: "12-doa",
      visual: "doa",
      label: "Doa Saat Angin Kencang",
      text:
        "Inilah doanya: " +
        "Allahumma innii as-aluka khairahaa, wa khaira maa fiihaa, wa khaira maa ursilat bih. " +
        "Wa a'uudzu bika min syarrihaa, wa syarri maa fiihaa, wa syarri maa ursilat bih. " +
        "Artinya: Ya Allah, aku memohon kepada-Mu kebaikan angin ini, kebaikan yang ada di dalamnya, dan kebaikan yang dibawanya. " +
        "Dan aku berlindung kepada-Mu dari keburukannya, keburukan yang ada di dalamnya, dan keburukan yang dibawanya. " +
        "Jadi, saat angin kencang, baca doanya, ya! Dan supaya aman, masuklah ke dalam rumah.",
      doa: {
        arab: "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا وَخَيْرَ مَا فِيهَا وَخَيْرَ مَا أُرْسِلَتْ بِهِ وَأَعُوذُ بِكَ مِنْ شَرِّهَا وَشَرِّ مَا فِيهَا وَشَرِّ مَا أُرْسِلَتْ بِهِ",
        latin:
          "Allahumma innii as-aluka khairahaa, wa khaira maa fiihaa, wa khaira maa ursilat bih. Wa a'uudzu bika min syarrihaa, wa syarri maa fiihaa, wa syarri maa ursilat bih.",
        arti: "Ya Allah, aku memohon kepada-Mu kebaikan angin ini, kebaikan yang ada di dalamnya, dan kebaikan yang dibawanya. Dan aku berlindung kepada-Mu dari keburukannya, keburukan yang ada di dalamnya, dan keburukan yang dibawanya.",
        sumber: "HR. Muslim no. 899",
        glowPhrase: "Jadi, saat angin",
      },
      sfx: [
        { sound: "sparkle", at: { phrase: "Allahumma" }, volume: 0.5 },
        { sound: "sparkle", at: { phrase: "Jadi, saat angin" }, volume: 0.65 },
      ],
    },
    {
      id: "13-hikmah",
      visual: "hikmah",
      text:
        "Nah, apa saja hikmah dari kisah ini? " +
        "Pertama, jangan sombong. Semua kekuatan kita dari Allah. " +
        "Kedua, kalau berbuat salah, segera istigfar. " +
        "Ketiga, kalau diejek, jangan membalas dengan ejekan. " +
        "Dan keempat, saat angin kencang, berdoalah kepada Allah.",
      hikmah: [
        { icon: "star", title: "Jangan sombong", phrase: "Pertama" },
        { icon: "light", title: "Segera istigfar", phrase: "Kedua" },
        { icon: "heart", title: "Jangan balas mengejek", phrase: "Ketiga" },
        { icon: "hands", title: "Berdoa saat angin kencang", phrase: "keempat" },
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
        "Kaum 'Ad menyangka awan itu membawa hujan. Ternyata, apa yang datang? " +
        "Pilihannya: Salju putih. Pelangi. Angin kencang. " +
        "Coba tebak dulu, teman-teman... " +
        "Jawabannya adalah, angin kencang! Hebat! " +
        "Kalau angin bertiup kencang, jangan lupa baca doanya, ya.",
      quiz: {
        question: "Awan itu ternyata membawa apa?",
        options: ["Salju putih", "Pelangi", "Angin kencang"],
        answer: 2,
        revealPhrase: "Jawabannya adalah",
      },
      sfx: [
        { sound: "pop", at: { phrase: "Salju putih." }, volume: 0.5 },
        { sound: "pop", at: { phrase: "Pelangi." }, volume: 0.5 },
        { sound: "pop", at: { phrase: "Angin kencang." }, volume: 0.5 },
        { sound: "yay", at: { phrase: "Hebat" }, volume: 0.5 },
      ],
    },
    {
      id: "15-penutup",
      visual: "outro",
      text:
        "Semoga Allah menjadikan kita anak-anak yang rendah hati, rajin istigfar, dan selalu berdoa. Aamiin. " +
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
