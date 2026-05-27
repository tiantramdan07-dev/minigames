// Bank Soal Cangkriman Bahasa Jawa
export const questionBank = [
  // Cangkriman Wancahan (Singkatan)
  {
    id: 1,
    type: "CANGKRIMAN WANCANAN",
    typeDesc: "Singkatan",
    soal: "BOCAH SING ORA GELEM SENENG?",
    options: ["Bocah dolan", "Bocah sekolah", "Bocah seneng", "Bocah nakal"],
    answer: 1, // index 0-3, B = index 1
    explanation: "Bocah sekolah — 'ora gelem seneng' tegese bocah sing kerja keras ing sekolah"
  },
  {
    id: 2,
    type: "CANGKRIMAN WANCANAN",
    typeDesc: "Singkatan",
    soal: "PAKBOLETUS = ?",
    options: ["Pak bole tutup", "Tapak kebo lelene satus", "Pak bolet ngutus", "Tapak kebo gunung"],
    answer: 1,
    explanation: "PAK-BO-LE-TUS = TaPAK KeBo LELene susTUS — cangkriman wancahan saka tembung-tembung sing disambung"
  },
  {
    id: 3,
    type: "CANGKRIMAN WANCANAN",
    typeDesc: "Singkatan",
    soal: "NASBUNG = ?",
    options: ["Nasi bungkus", "Nas mabung", "Anak kembung", "Nanas bungkus"],
    answer: 0,
    explanation: "NASBUNG = NASi BUNGkus — cangkriman wancahan saka tembung sing dicekak"
  },
  // Cangkriman Blenderan (Plesetan)
  {
    id: 4,
    type: "CANGKRIMAN BLENDERAN",
    typeDesc: "Plesetan",
    soal: "WONG ADOL TEMPE DITALENI — SING DITALENI APO?",
    options: ["Wong adol tempe", "Tempe-ne", "Tali-ne", "Bocah-e"],
    answer: 1,
    explanation: "Sing ditaleni TEMPE-NE, dudu wong sing adol — blenderan/plesetan maknane"
  },
  {
    id: 5,
    type: "CANGKRIMAN BLENDERAN",
    typeDesc: "Plesetan",
    soal: "APA BEDANE GAJAH LAN SEMUT?",
    options: ["Ukurane", "Abote", "Jenenge", "Ora ono bedane"],
    answer: 3,
    explanation: "Ora ono bedane — loro-lorone duwe jeneng 'kewan' — blenderan!"
  },
  // Cangkriman Pepindhan (Perumpamaan)
  {
    id: 6,
    type: "CANGKRIMAN PEPINDHAN",
    typeDesc: "Perumpamaan",
    soal: "GAJAH NGUNTAL SANGKRAH = ?",
    options: ["Gudang", "Pawon / Luweng", "Kandang gajah", "Sumur"],
    answer: 1,
    explanation: "PAWON/LUWENG — gajah = pawon gedhe, sangkrah = kayu bakar sing diuntal ing geni"
  },
  {
    id: 7,
    type: "CANGKRIMAN PEPINDHAN",
    typeDesc: "Perumpamaan",
    soal: "BAPAK DEMANG KLAMBI ABANG DISUDUK MANTHUK-MANTHUK, BOCAH APA?",
    options: ["Jantung Gedhang", "Lombok Abang", "Kembang Mawar", "Gedhang Mateng"],
    answer: 0,
    explanation: "JANTUNG GEDHANG — klambi abang = warnane abang, disuduk manthuk-manthuk = nalika digawe sayur"
  },
  {
    id: 8,
    type: "CANGKRIMAN PEPINDHAN",
    typeDesc: "Perumpamaan",
    soal: "PITIK WALIK SABA KEBON, BOCAH APA?",
    options: ["Nanas", "Nangka", "Durian", "Salak"],
    answer: 0,
    explanation: "NANAS — pitik walik = kulite sing kayak bulu pitik dibalik, saba kebon = urip ing kebon"
  },
  {
    id: 9,
    type: "CANGKRIMAN WANCANAN",
    typeDesc: "Singkatan",
    soal: "BURNAS KOPONG = ?",
    options: ["Bubur panas kopong", "Sumber nasib kosong", "Sumber nasib panjang", "Bubur nasi kopong"],
    answer: 0,
    explanation: "BURNAS KOPONG = BUbuR NAS(i) KOPong (ora ana isine)"
  },
  {
    id: 10,
    type: "CANGKRIMAN PEPINDHAN",
    typeDesc: "Perumpamaan",
    soal: "DIKETHOK MALAH DAWA, DIJUNJUNG MALAH CENDHEK, BOCAH APA?",
    options: ["Celana panjang", "Sumur", "Parit / got", "Benang"],
    answer: 1,
    explanation: "SUMUR — dikethok (digali/diuruk) malah dawa, dijunjung (ember) malah cendhek ilange"
  },
  {
    id: 11,
    type: "CANGKRIMAN BLENDERAN",
    typeDesc: "Plesetan",
    soal: "KEBO NUSU GUDEL TEGESE APA?",
    options: ["Sapi nyusoni anake", "Wong tuwa jaluk tulung anake", "Gudel momong kebo", "Kebo cilik nyusu"],
    answer: 1,
    explanation: "Wong tuwa jaluk tulung anake — kebo = wong tuwa, gudel = anak, nusu = minta pertolongan"
  },
  {
    id: 12,
    type: "CANGKRIMAN PEPINDHAN",
    typeDesc: "Perumpamaan",
    soal: "EMBOKE DIIDAK-IDAK ANAKE DIGENDONG, BOCAH APA?",
    options: ["Sandal", "Gedhang", "Genthong", "Sepatu"],
    answer: 1,
    explanation: "GEDHANG (pisang) — emboke = wit gedhang diidak-idak, anake = woh gedhang digendong/gawa"
  }
];

export const WINNING_SCORE = 7;
export const QUESTION_TIME = 15; // seconds per question
