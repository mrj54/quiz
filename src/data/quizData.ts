import { Question, QuizMode, QUESTIONS_PER_TEAM } from "@/types/quiz";

export const hijaiyahQuestions: Question[] = [
  { id: 1, prompt: "Huruf apakah ini?", arabic: "ب", options: ["Ba", "Ta", "Nun", "Ya"], correctIndex: 0, explanation: "Huruf ب dibaca 'Ba'." },
  { id: 2, prompt: "Huruf apakah ini?", arabic: "ت", options: ["Jim", "Ta", "Ha", "Kha"], correctIndex: 1, explanation: "Huruf ت dibaca 'Ta'." },
  { id: 3, prompt: "Huruf apakah ini?", arabic: "ث", options: ["Tsa", "Sin", "Syin", "Shad"], correctIndex: 0, explanation: "Huruf ث dibaca 'Tsa'." },
  { id: 4, prompt: "Huruf apakah ini?", arabic: "ج", options: ["Ha", "Jim", "Kha", "Kaf"], correctIndex: 1, explanation: "Huruf ج dibaca 'Jim'." },
  { id: 5, prompt: "Huruf apakah ini?", arabic: "ح", options: ["Kha", "Ha (ح)", "Ha (ه)", "Ain"], correctIndex: 1, explanation: "Huruf ح adalah 'Ha' tebal dari tenggorokan." },
  { id: 6, prompt: "Huruf apakah ini?", arabic: "خ", options: ["Kha", "Ha", "Ghain", "Qaf"], correctIndex: 0, explanation: "Huruf خ dibaca 'Kha'." },
  { id: 7, prompt: "Huruf apakah ini?", arabic: "د", options: ["Dal", "Dzal", "Ra", "Zay"], correctIndex: 0, explanation: "Huruf د dibaca 'Dal'." },
  { id: 8, prompt: "Huruf apakah ini?", arabic: "ذ", options: ["Dal", "Dzal", "Zay", "Zha"], correctIndex: 1, explanation: "Huruf ذ dibaca 'Dzal'." },
  { id: 9, prompt: "Huruf apakah ini?", arabic: "ر", options: ["Dal", "Ra", "Zay", "Sin"], correctIndex: 1, explanation: "Huruf ر dibaca 'Ra'." },
  { id: 10, prompt: "Huruf apakah ini?", arabic: "ز", options: ["Ra", "Zay", "Dzal", "Sin"], correctIndex: 1, explanation: "Huruf ز dibaca 'Zay'." },
  { id: 11, prompt: "Huruf apakah ini?", arabic: "س", options: ["Syin", "Sin", "Shad", "Dhad"], correctIndex: 1, explanation: "Huruf س dibaca 'Sin'." },
  { id: 12, prompt: "Huruf apakah ini?", arabic: "ش", options: ["Sin", "Syin", "Shad", "Tsa"], correctIndex: 1, explanation: "Huruf ش dibaca 'Syin'." },
  { id: 13, prompt: "Huruf apakah ini?", arabic: "ص", options: ["Sin", "Syin", "Shad", "Dhad"], correctIndex: 2, explanation: "Huruf ص dibaca 'Shad'." },
  { id: 14, prompt: "Huruf apakah ini?", arabic: "ط", options: ["Ta (ت)", "Tha (ط)", "Zha", "Dhad"], correctIndex: 1, explanation: "Huruf ط dibaca 'Tha'." },
  { id: 15, prompt: "Huruf apakah ini?", arabic: "ع", options: ["Ain", "Ghain", "Hamzah", "Kha"], correctIndex: 0, explanation: "Huruf ع dibaca 'Ain'." },
  { id: 16, prompt: "Huruf apakah ini?", arabic: "غ", options: ["Ain", "Ghain", "Qaf", "Kha"], correctIndex: 1, explanation: "Huruf غ dibaca 'Ghain'." },
  { id: 17, prompt: "Huruf apakah ini?", arabic: "ف", options: ["Qaf", "Fa", "Kaf", "Ghain"], correctIndex: 1, explanation: "Huruf ف dibaca 'Fa'." },
  { id: 18, prompt: "Huruf apakah ini?", arabic: "ق", options: ["Kaf", "Qaf", "Fa", "Ghain"], correctIndex: 1, explanation: "Huruf ق dibaca 'Qaf'." },
  { id: 19, prompt: "Huruf apakah ini?", arabic: "م", options: ["Nun", "Mim", "Lam", "Wau"], correctIndex: 1, explanation: "Huruf م dibaca 'Mim'." },
  { id: 20, prompt: "Huruf apakah ini?", arabic: "ه", options: ["Ha (ه)", "Ha (ح)", "Kha", "Hamzah"], correctIndex: 0, explanation: "Huruf ه adalah 'Ha' lembut." },
];

export const tajwidQuestions: Question[] = [
  { id: 1, prompt: "Nun mati bertemu huruf ب, hukum bacaannya adalah?", options: ["Izhar", "Iqlab", "Idgham", "Ikhfa"], correctIndex: 1, explanation: "Nun mati bertemu ب dibaca Iqlab (berubah menjadi mim)." },
  { id: 2, prompt: "Nun mati bertemu huruf ء (hamzah) dibaca?", options: ["Izhar", "Ikhfa", "Idgham", "Iqlab"], correctIndex: 0, explanation: "Bertemu huruf halqi seperti hamzah dibaca Izhar (jelas)." },
  { id: 3, prompt: "Nun mati bertemu ي, ن, م, و dibaca?", options: ["Izhar", "Ikhfa", "Idgham", "Iqlab"], correctIndex: 2, explanation: "Bertemu huruf yanmu dibaca Idgham (dilebur)." },
  { id: 4, prompt: "Berapa jumlah huruf ikhfa?", options: ["6", "10", "15", "4"], correctIndex: 2, explanation: "Huruf ikhfa berjumlah 15." },
  { id: 5, prompt: "Mad thabi'i dibaca sepanjang?", options: ["1 harakat", "2 harakat", "4 harakat", "6 harakat"], correctIndex: 1, explanation: "Mad thabi'i (asli) dibaca 2 harakat." },
  { id: 6, prompt: "Mim mati bertemu ب dibaca?", options: ["Ikhfa Syafawi", "Izhar Syafawi", "Idgham Mimi", "Iqlab"], correctIndex: 0, explanation: "Mim mati bertemu ب dibaca Ikhfa Syafawi." },
  { id: 7, prompt: "Mim mati bertemu م dibaca?", options: ["Izhar Syafawi", "Idgham Mimi", "Ikhfa Syafawi", "Iqlab"], correctIndex: 1, explanation: "Mim mati bertemu mim dibaca Idgham Mimi/Mutamatsilain." },
  { id: 8, prompt: "Huruf qalqalah ada pada kata...", options: ["قطب جد", "ي ر م ل", "ا و ي", "خ ص ض"], correctIndex: 0, explanation: "Huruf qalqalah terkumpul dalam 'qatbu jadin' (ق ط ب ج د)." },
  { id: 9, prompt: "Bacaan panjang 5 harakat karena bertemu hamzah dalam satu kata disebut?", options: ["Mad Wajib Muttashil", "Mad Jaiz Munfashil", "Mad Thabi'i", "Mad Iwadh"], correctIndex: 0, explanation: "Mad bertemu hamzah dalam satu kata: Mad Wajib Muttashil." },
  { id: 10, prompt: "Lam pada lafaz Allah setelah harakat kasrah dibaca?", options: ["Tafkhim (tebal)", "Tarqiq (tipis)", "Qalqalah", "Ghunnah"], correctIndex: 1, explanation: "Setelah kasrah, lam jalalah dibaca tipis (tarqiq)." },
  { id: 11, prompt: "Idgham bighunnah memiliki huruf?", options: ["ي ن م و", "ل ر", "ب", "ا ح خ"], correctIndex: 0, explanation: "Idgham bighunnah: ي ن م و." },
  { id: 12, prompt: "Idgham bilaghunnah memiliki huruf?", options: ["ل ر", "ي ن م و", "ب", "ع ح"], correctIndex: 0, explanation: "Idgham bilaghunnah: ل dan ر (tanpa dengung)." },
  { id: 13, prompt: "Ghunnah adalah?", options: ["Dengung", "Panjang", "Jelas", "Berhenti"], correctIndex: 0, explanation: "Ghunnah berarti suara dengung." },
  { id: 14, prompt: "Berapa jumlah huruf izhar halqi?", options: ["6", "4", "15", "2"], correctIndex: 0, explanation: "Huruf izhar halqi ada 6: ء ه ع ح غ خ." },
  { id: 15, prompt: "Tanwin bertemu huruf ت dibaca?", options: ["Ikhfa", "Izhar", "Iqlab", "Idgham"], correctIndex: 0, explanation: "ت termasuk huruf ikhfa, maka dibaca ikhfa." },
  { id: 16, prompt: "Waqaf berarti?", options: ["Berhenti", "Terus", "Dengung", "Memanjang"], correctIndex: 0, explanation: "Waqaf artinya berhenti membaca." },
  { id: 17, prompt: "Mad 'aridh lissukun dibaca berapa harakat?", options: ["2, 4, atau 6", "hanya 2", "hanya 6", "1"], correctIndex: 0, explanation: "Mad 'aridh lissukun boleh 2, 4, atau 6 harakat." },
  { id: 18, prompt: "Qalqalah kubra terjadi ketika huruf qalqalah?", options: ["Diwaqafkan di akhir", "Berharakat", "Di awal kata", "Bertemu mad"], correctIndex: 0, explanation: "Qalqalah kubra terjadi saat huruf qalqalah diwaqafkan (mati di akhir)." },
  { id: 19, prompt: "Ra dibaca tafkhim (tebal) ketika berharakat?", options: ["Fathah/dhammah", "Kasrah", "Sukun setelah kasrah", "Selalu tipis"], correctIndex: 0, explanation: "Ra berharakat fathah atau dhammah dibaca tebal (tafkhim)." },
  { id: 20, prompt: "Nun mati bertemu huruf ح dibaca?", options: ["Izhar", "Ikhfa", "Idgham", "Iqlab"], correctIndex: 0, explanation: "ح termasuk huruf halqi, dibaca izhar (jelas)." },
];

export const tahsinQuestions: Question[] = [
  { id: 1, prompt: "Makhraj huruf ب keluar dari?", options: ["Dua bibir", "Ujung lidah", "Tenggorokan", "Rongga hidung"], correctIndex: 0, explanation: "Huruf ب keluar dari dua bibir (syafatain)." },
  { id: 2, prompt: "Tempat keluarnya huruf ا, و, ي (mad) adalah?", options: ["Rongga mulut/tenggorokan (jauf)", "Bibir", "Ujung lidah", "Pangkal hidung"], correctIndex: 0, explanation: "Huruf mad keluar dari jauf (rongga)." },
  { id: 3, prompt: "Huruf ق keluar dari?", options: ["Pangkal lidah dekat langit-langit", "Ujung lidah", "Dua bibir", "Tenggorokan bawah"], correctIndex: 0, explanation: "ق keluar dari pangkal lidah menempel langit-langit lunak." },
  { id: 4, prompt: "Sifat huruf yang keluar dengan aliran nafas disebut?", options: ["Hams", "Jahr", "Syiddah", "Isti'la"], correctIndex: 0, explanation: "Hams: keluarnya nafas saat mengucapkan huruf." },
  { id: 5, prompt: "Huruf ط, ص, ض, ظ termasuk sifat?", options: ["Isti'la (terangkat/tebal)", "Istifal", "Hams", "Rakhawah"], correctIndex: 0, explanation: "Huruf-huruf ini isti'la, dibaca tebal." },
  { id: 6, prompt: "Makhraj huruf ف adalah?", options: ["Bibir bawah & ujung gigi atas", "Dua bibir", "Ujung lidah", "Tenggorokan"], correctIndex: 0, explanation: "ف keluar dari perut bibir bawah menyentuh ujung gigi atas." },
  { id: 7, prompt: "Ghunnah paling sempurna terdapat pada?", options: ["Nun/Mim bertasydid", "Alif mad", "Ra sukun", "Lam ta'rif"], correctIndex: 0, explanation: "Nun dan mim bertasydid memiliki ghunnah paling sempurna." },
  { id: 8, prompt: "Huruf isti'la yang benar adalah?", options: ["خ ص ض غ ط ق ظ", "ي ر م ل", "ا و ي", "ب ت ث"], correctIndex: 0, explanation: "Huruf isti'la terkumpul: خص ضغط قظ." },
  { id: 9, prompt: "Membaca terlalu cepat sehingga huruf tidak jelas termasuk?", options: ["Kesalahan (kurang tartil)", "Tartil yang baik", "Tahqiq", "Tadwir"], correctIndex: 0, explanation: "Tahsin menuntut tartil; terlalu cepat menghilangkan hak huruf." },
  { id: 10, prompt: "Makhraj huruf ل, ن, ر berada di?", options: ["Ujung lidah", "Pangkal lidah", "Dua bibir", "Rongga"], correctIndex: 0, explanation: "ل ن ر keluar dari ujung lidah dengan posisi berbeda." },
  { id: 11, prompt: "Sifat 'jahr' artinya?", options: ["Tertahannya nafas", "Mengalirnya nafas", "Bergetar", "Memantul"], correctIndex: 0, explanation: "Jahr: nafas tertahan saat mengucap huruf." },
  { id: 12, prompt: "Sifat qalqalah artinya huruf?", options: ["Memantul", "Mengalir", "Berdengung", "Memanjang"], correctIndex: 0, explanation: "Qalqalah: pantulan suara pada huruf ق ط ب ج د." },
  { id: 13, prompt: "Huruf yang keluar dari tenggorokan (halq) adalah?", options: ["ء ه ع ح غ خ", "ب م و", "ت د ط", "ف ق ك"], correctIndex: 0, explanation: "Huruf halqiyah: ء ه ع ح غ خ." },
  { id: 14, prompt: "Membaca Al-Quran dengan pelan dan jelas disebut?", options: ["Tartil", "Hadr", "Tadwir", "Talqin"], correctIndex: 0, explanation: "Tartil: membaca perlahan sesuai kaidah tajwid." },
  { id: 15, prompt: "Huruf ص dibaca dengan?", options: ["Tebal (tafkhim)", "Tipis (tarqiq)", "Dengung", "Memantul"], correctIndex: 0, explanation: "ص termasuk isti'la, dibaca tebal." },
  { id: 16, prompt: "Sifat 'lin' terdapat pada huruf?", options: ["و dan ي sukun didahului fathah", "ا saja", "ر sukun", "ن bertasydid"], correctIndex: 0, explanation: "Huruf lin: و dan ي sukun yang didahului fathah." },
  { id: 17, prompt: "Makhraj huruf ك keluar dari?", options: ["Pangkal lidah (di bawah makhraj qaf)", "Ujung lidah", "Bibir", "Tenggorokan"], correctIndex: 0, explanation: "ك keluar dari pangkal lidah, sedikit di bawah makhraj ق." },
  { id: 18, prompt: "Menyamakan panjang mad agar konsisten termasuk bagian dari?", options: ["Tahsin bacaan", "Menghafal", "Menulis", "Terjemah"], correctIndex: 0, explanation: "Konsistensi panjang mad adalah bagian penyempurnaan bacaan (tahsin)." },
  { id: 19, prompt: "Huruf ت, د, ط keluar dari?", options: ["Ujung lidah & pangkal gigi atas", "Dua bibir", "Tenggorokan", "Rongga"], correctIndex: 0, explanation: "ت د ط keluar dari ujung lidah menempel pangkal gigi seri atas." },
  { id: 20, prompt: "Istifal (lawan isti'la) berarti huruf dibaca?", options: ["Tipis", "Tebal", "Panjang", "Memantul"], correctIndex: 0, explanation: "Istifal: lidah turun, huruf dibaca tipis (tarqiq)." },
];

const BANKS: Record<QuizMode, Question[]> = {
  hijaiyah: hijaiyahQuestions,
  tajwid: tajwidQuestions,
  tahsin: tahsinQuestions,
};

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function shuffleOptions(q: Question): Question {
  const correctValue = q.options[q.correctIndex];
  const options = shuffle(q.options);
  return { ...q, options, correctIndex: options.indexOf(correctValue) };
}

export function getQuestions(mode: QuizMode): Question[] {
  return shuffle(BANKS[mode]).slice(0, QUESTIONS_PER_TEAM);
}

// Each call returns an independently shuffled question order AND shuffled
// answer positions, so two teams playing the same mode see different layouts
// (anti-cheat for split-screen simultaneous play).
export function getTeamQuestions(mode: QuizMode): Question[] {
  return shuffle(BANKS[mode])
    .slice(0, QUESTIONS_PER_TEAM)
    .map(shuffleOptions);
}
