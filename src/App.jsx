import { useState, useEffect, useRef, useCallback } from "react";

/* ═══════════════════════════════════════════════
   DATA SOAL
═══════════════════════════════════════════════ */
const QBJ = [
  {id:1,type:"CANGKRIMAN WANCANAN",typeDesc:"Singkatan",soal:"BOCAH SING ORA GELEM SENENG?",options:["Bocah dolan","Bocah sekolah","Bocah seneng","Bocah nakal"],answer:1,explanation:"Bocah sekolah — 'ora gelem seneng' tegese bocah sing kerja keras ing sekolah, ora sempat dolanan."},
  {id:2,type:"CANGKRIMAN WANCANAN",typeDesc:"Singkatan",soal:"PAKBOLETUS = ?",options:["Pak bole tutup","Tapak kebo lelene satus","Pak bolet ngutus","Tapak kebo gunung"],answer:1,explanation:"PAK-BO-LE-TUS = TaPAK KeBo LELene susTUS — wancahan saka tembung-tembung sing disambung suku katane."},
  {id:3,type:"CANGKRIMAN WANCANAN",typeDesc:"Singkatan",soal:"NASBUNG = ?",options:["Nasi bungkus","Nas mabung","Anak kembung","Nanas bungkus"],answer:0,explanation:"NASBUNG = NASi BUNGkus — cangkriman wancahan saka tembung sing dicekak suku katane."},
  {id:4,type:"CANGKRIMAN BLENDERAN",typeDesc:"Plesetan",soal:"WONG ADOL TEMPE DITALENI — SING DITALENI APO?",options:["Wong adol tempe","Tempe-ne","Tali-ne","Bocah-e"],answer:1,explanation:"Sing ditaleni TEMPE-NE, dudu wong sing adol — blenderan/plesetan bermain pergeseran makna."},
  {id:5,type:"CANGKRIMAN BLENDERAN",typeDesc:"Plesetan",soal:"APA BEDANE GAJAH LAN SEMUT?",options:["Ukurane","Abote","Jenenge","Ora ono bedane"],answer:3,explanation:"Ora ono bedane — loro-lorone duwe jeneng 'kewan' (hewan) — ini blenderan jenaka!"},
  {id:6,type:"CANGKRIMAN PEPINDHAN",typeDesc:"Perumpamaan",soal:"GAJAH NGUNTAL SANGKRAH = ?",options:["Gudang","Pawon / Luweng","Kandang gajah","Sumur"],answer:1,explanation:"PAWON/LUWENG (dapur) — gajah = tungku besar, sangkrah = kayu bakar yang dimasukkan ke dalam api."},
  {id:7,type:"CANGKRIMAN PEPINDHAN",typeDesc:"Perumpamaan",soal:"BAPAK DEMANG KLAMBI ABANG DISUDUK MANTHUK-MANTHUK?",options:["Jantung Gedhang","Lombok Abang","Kembang Mawar","Gedhang Mateng"],answer:0,explanation:"JANTUNG GEDHANG — klambi abang = warnane abang, disuduk manthuk-manthuk = nalika diiris saat dimasak."},
  {id:8,type:"CANGKRIMAN PEPINDHAN",typeDesc:"Perumpamaan",soal:"PITIK WALIK SABA KEBON, BOCAH APA?",options:["Nanas","Nangka","Durian","Salak"],answer:0,explanation:"NANAS — pitik walik = kulite seperti bulu ayam yang balik (mata nanas), saba kebon = hidup di kebun."},
  {id:9,type:"CANGKRIMAN WANCANAN",typeDesc:"Singkatan",soal:"BURNAS KOPONG = ?",options:["Bubur panas kopong","Sumber nasib kosong","Sumber nasib panjang","Bubur nasi kopong"],answer:0,explanation:"BURNAS KOPONG = BUbuR NASi KOPong — singkatan dari suku kata bubur nasi yang tidak ada isinya (kosong)."},
  {id:10,type:"CANGKRIMAN PEPINDHAN",typeDesc:"Perumpamaan",soal:"DIKETHOK MALAH DAWA, DIJUNJUNG MALAH CENDHEK?",options:["Celana panjang","Sumur","Parit / got","Benang"],answer:1,explanation:"SUMUR — semakin digali (dikethok) makin dalam, semakin diambil airnya (dijunjung) makin berkurang."},
  {id:11,type:"CANGKRIMAN BLENDERAN",typeDesc:"Plesetan",soal:"KEBO NUSU GUDEL TEGESE APA?",options:["Sapi nyusoni anake","Wong tuwa jaluk tulung anake","Gudel momong kebo","Kebo cilik nyusu"],answer:1,explanation:"Wong tuwa jaluk tulung anake — kebo = orang tua, gudel = anak, nusu = minta bantuan/pertolongan."},
  {id:12,type:"CANGKRIMAN PEPINDHAN",typeDesc:"Perumpamaan",soal:"EMBOKE DIIDAK-IDAK ANAKE DIGENDONG?",options:["Sandal","Gedhang","Genthong","Sepatu"],answer:1,explanation:"GEDHANG (pisang) — emboke = batang pohon pisang diinjak, anake = buah pisang yang dipetik/dibawa."},
];
const QMATH = [
  {id:1,type:"MATEMATIKA",typeDesc:"Perkalian",soal:"Berapa hasil dari 15 × 8?",options:["100","110","120","130"],answer:2,explanation:"120 — Cara: (10×8) + (5×8) = 80 + 40 = 120."},
  {id:2,type:"MATEMATIKA",typeDesc:"Pecahan",soal:"1/2 + 1/4 = ?",options:["1/6","2/6","3/4","1/3"],answer:2,explanation:"3/4 — Samakan penyebut: 1/2 = 2/4, maka 2/4 + 1/4 = 3/4."},
  {id:3,type:"MATEMATIKA",typeDesc:"Keliling",soal:"Keliling persegi dengan sisi 7 cm adalah...",options:["14 cm","21 cm","28 cm","49 cm"],answer:2,explanation:"28 cm — Rumus keliling persegi = 4 × sisi = 4 × 7 = 28 cm."},
  {id:4,type:"MATEMATIKA",typeDesc:"FPB",soal:"FPB dari 12 dan 18 adalah...",options:["2","3","6","9"],answer:2,explanation:"6 — Faktor 12: 1,2,3,4,6,12. Faktor 18: 1,2,3,6,9,18. FPB = 6."},
  {id:5,type:"MATEMATIKA",typeDesc:"Persentase",soal:"25% dari 80 adalah...",options:["15","20","25","30"],answer:1,explanation:"20 — 25% = 1/4, jadi 1/4 × 80 = 20."},
  {id:6,type:"MATEMATIKA",typeDesc:"Pembagian",soal:"84 ÷ 12 = ?",options:["6","7","8","9"],answer:1,explanation:"7 — Karena 12 × 7 = 84."},
  {id:7,type:"MATEMATIKA",typeDesc:"Luas",soal:"Luas persegi panjang 8 cm × 5 cm adalah...",options:["26 cm²","30 cm²","40 cm²","46 cm²"],answer:2,explanation:"40 cm² — Luas = panjang × lebar = 8 × 5 = 40 cm²."},
];
const QIPA = [
  {id:1,type:"IPA",typeDesc:"Fotosintesis",soal:"Proses fotosintesis pada tumbuhan menghasilkan...",options:["CO₂ dan air","O₂ dan glukosa","H₂O dan mineral","N₂ dan protein"],answer:1,explanation:"O₂ dan glukosa — Fotosintesis: CO₂ + H₂O + cahaya → C₆H₁₂O₆ + O₂."},
  {id:2,type:"IPA",typeDesc:"Tata Surya",soal:"Planet yang paling dekat dengan Matahari adalah...",options:["Venus","Bumi","Merkurius","Mars"],answer:2,explanation:"Merkurius — Planet terdekat dari Matahari, berjarak ±57,9 juta km."},
  {id:3,type:"IPA",typeDesc:"Gaya",soal:"Gaya yang ditimbulkan oleh magnet disebut gaya...",options:["Gesek","Gravitasi","Magnet","Pegas"],answer:2,explanation:"Gaya Magnet — dapat menarik benda besi/baja tanpa bersentuhan langsung."},
  {id:4,type:"IPA",typeDesc:"Ekosistem",soal:"Organisme yang memakan tumbuhan disebut...",options:["Produsen","Konsumen I","Konsumen II","Decomposer"],answer:1,explanation:"Konsumen I (herbivora) — memperoleh energi langsung dari tumbuhan (produsen)."},
  {id:5,type:"IPA",typeDesc:"Konduksi",soal:"Benda yang dapat menghantarkan panas dengan baik disebut...",options:["Isolator","Konduktor","Semikonduktor","Resistor"],answer:1,explanation:"Konduktor — bahan yang mudah menghantarkan panas, contoh: logam (besi, tembaga, aluminium)."},
  {id:6,type:"IPA",typeDesc:"Metamorfosis",soal:"Metamorfosis sempurna terjadi pada...",options:["Belalang","Nyamuk","Kecoa","Capung"],answer:1,explanation:"Nyamuk — metamorfosis sempurna: telur → larva (jentik) → pupa → imago (nyamuk dewasa)."},
];
const QIPS = [
  {id:1,type:"IPS",typeDesc:"Geografi",soal:"Ibu kota negara Indonesia adalah...",options:["Surabaya","Bandung","Jakarta","Yogyakarta"],answer:2,explanation:"Jakarta — ibu kota Indonesia sejak kemerdekaan 1945. Ibu kota baru (Nusantara) sedang dibangun di Kalimantan Timur."},
  {id:2,type:"IPS",typeDesc:"Sejarah",soal:"Proklamasi kemerdekaan Indonesia dibacakan pada...",options:["17 Agustus 1945","17 Agustus 1944","17 Juli 1945","17 September 1945"],answer:0,explanation:"17 Agustus 1945 — Dibacakan Soekarno-Hatta di Jalan Pegangsaan Timur 56, Jakarta."},
  {id:3,type:"IPS",typeDesc:"Ekonomi",soal:"Kegiatan ekonomi yang menghasilkan barang/jasa disebut...",options:["Konsumsi","Distribusi","Produksi","Investasi"],answer:2,explanation:"Produksi — kegiatan membuat/menghasilkan barang/jasa. Tiga kegiatan ekonomi: produksi, distribusi, konsumsi."},
  {id:4,type:"IPS",typeDesc:"Peta",soal:"Garis khayal yang membagi bumi menjadi belahan utara dan selatan disebut...",options:["Garis bujur","Garis lintang","Garis ekuator","Garis datang"],answer:2,explanation:"Garis Ekuator (Khatulistiwa) — garis lintang 0° yang membagi bumi menjadi belahan utara dan selatan."},
];
const QBING = [
  {id:1,type:"BAHASA INGGRIS",typeDesc:"Vocabulary",soal:"What is the English word for 'Rumah'?",options:["Home","School","Garden","Market"],answer:0,explanation:"Home — 'Rumah' dalam Bahasa Inggris adalah 'Home' atau 'House'. Both are correct!"},
  {id:2,type:"BAHASA INGGRIS",typeDesc:"Grammar",soal:"Complete: 'She ___ to school every day.'",options:["go","goes","going","gone"],answer:1,explanation:"Goes — Untuk subjek orang ketiga tunggal (she/he/it) dalam simple present, kata kerja ditambah -s/-es."},
  {id:3,type:"BAHASA INGGRIS",typeDesc:"Vocabulary",soal:"What is the plural of 'child'?",options:["childs","childes","children","childrens"],answer:2,explanation:"Children — 'Child' adalah kata benda tidak beraturan. Plural-nya adalah 'children', bukan 'childs'."},
];

const INIT_TEACHERS = {
  bj:    {id:"bj",   name:"Guru Bahasa Jawa",   subject:"Bahasa Jawa",   pass:"bj123",    color:"#16a085", icon:"📚", q:[...QBJ],   cfg:{time:15,win:7}},
  math:  {id:"math", name:"Guru Matematika",    subject:"Matematika",    pass:"math123",  color:"#2980b9", icon:"🔢", q:[...QMATH], cfg:{time:20,win:7}},
  ipa:   {id:"ipa",  name:"Guru IPA",           subject:"IPA",           pass:"ipa123",   color:"#8e44ad", icon:"🔬", q:[...QIPA],  cfg:{time:15,win:7}},
  ips:   {id:"ips",  name:"Guru IPS",           subject:"IPS",           pass:"ips123",   color:"#d35400", icon:"🌍", q:[...QIPS],  cfg:{time:15,win:7}},
  bing:  {id:"bing", name:"Guru Bahasa Inggris",subject:"Bahasa Inggris",pass:"bing123",  color:"#c0392b", icon:"🌐", q:[...QBING], cfg:{time:20,win:5}},
  admin: {id:"admin",name:"Administrator",      subject:"Admin",         pass:"admin123", color:"#7f8c8d", icon:"⚙️", q:[],         cfg:{time:15,win:7}},
};

const OL = ['A','B','C','D'];
const OC = ['#c0392b','#d4a017','#27ae60','#2471a3'];
const RDUR = 2200;
const JDECO = "ꦲꦤꦕꦫꦏ";
function shuf(a){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b;}

/* ═══════════════════════════════════════════════
   CSS INJECTION
═══════════════════════════════════════════════ */
function useStyles() {
  useEffect(() => {
    const id = 'tt-game-styles';
    if (document.getElementById(id)) return;
    const s = document.createElement('style');
    s.id = id;
    s.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;600;700;900&display=swap');
      *,*::before,*::after{box-sizing:border-box;}
      :root{
        --scoreboard-h:72px;--qpanel-maxh:220px;
        --icon-sm:52px;--fs-xs:11px;--fs-sm:13px;
        --fs-lg:19px;--fs-score:38px;--fs-timer:42px;
        --gap-sm:10px;--radius-sm:8px;
      }
      @media(max-width:767px){
        :root{--scoreboard-h:56px;--qpanel-maxh:180px;--fs-timer:32px;--fs-score:28px;}
      }
      @keyframes timerBlink{0%,100%{opacity:1}50%{opacity:0.15}}
      @keyframes floatIn{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
      @keyframes slideUp{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:translateY(0)}}
      @keyframes pulseGold{0%,100%{filter:brightness(1)}50%{filter:brightness(1.18)}}
      @keyframes pullLeft{0%,100%{transform:translateX(0)}50%{transform:translateX(-6px)}}
      @keyframes pullRight{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
      @keyframes victoryBounce{0%,100%{transform:scale(1) translateY(0)}50%{transform:scale(1.09) translateY(-7px)}}
      @keyframes cloudDrift{from{transform:translateX(-100px)}to{transform:translateX(105vw)}}
      @keyframes confettiFall{from{opacity:1;transform:translateY(-10px) rotate(0deg)}to{opacity:0;transform:translateY(95vh) rotate(720deg)}}
      @keyframes sparkle{0%{opacity:0;transform:scale(0.4) rotate(0deg)}50%{opacity:1;transform:scale(1.3) rotate(180deg)}100%{opacity:0;transform:scale(1) rotate(360deg)}}
      @keyframes musicPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.25)}}
      @keyframes ropeWiggle{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.06)}}
      @keyframes shimmer{0%{background-position:200% center}100%{background-position:-200% center}}
      ::-webkit-scrollbar{width:5px;}
      ::-webkit-scrollbar-track{background:rgba(0,0,0,0.2);}
      ::-webkit-scrollbar-thumb{background:#8b5e00;border-radius:3px;}
      .question-panel-scroll{scrollbar-width:thin;scrollbar-color:#8b5e00 transparent;}
    `;
    document.head.appendChild(s);
  }, []);
}

/* ═══════════════════════════════════════════════
   useViewport
═══════════════════════════════════════════════ */
function useViewport() {
  const [d, setD] = useState({w: typeof window!=='undefined'?window.innerWidth:1280, h: typeof window!=='undefined'?window.innerHeight:800});
  useEffect(()=>{
    const h=()=>setD({w:window.innerWidth,h:window.innerHeight});
    window.addEventListener('resize',h);
    return()=>window.removeEventListener('resize',h);
  },[]);
  return {
    width:d.w, height:d.h,
    isMobile:d.w<480, isSmallTablet:d.w>=480&&d.w<768,
    isTablet:d.w>=768&&d.w<1280, isLarge:d.w>=1280, is4K:d.w>=2560,
    isTouch:typeof window!=='undefined'&&('ontouchstart' in window),
  };
}

/* ═══════════════════════════════════════════════
   BACKGROUND MUSIC (Web Audio API – Gamelan feel)
═══════════════════════════════════════════════ */
function useBgMusic() {
  const ctxRef = useRef(null);
  const masterRef = useRef(null);
  const schedRef = useRef(null);
  const liveRef = useRef(false);

  const stopMusic = useCallback(() => {
    liveRef.current = false;
    clearTimeout(schedRef.current);
    if (masterRef.current && ctxRef.current) {
      try { masterRef.current.gain.setTargetAtTime(0.001, ctxRef.current.currentTime, 0.5); } catch(e){}
    }
  }, []);

  const startMusic = useCallback(() => {
    try {
      if (!ctxRef.current || ctxRef.current.state==='closed') {
        ctxRef.current = new (window.AudioContext || window.webkitAudioContext)();
      }
      const ctx = ctxRef.current;
      if (ctx.state==='suspended') ctx.resume();
      if (!masterRef.current) {
        masterRef.current = ctx.createGain();
        masterRef.current.connect(ctx.destination);
        masterRef.current.gain.value = 0;
      }
      masterRef.current.gain.setTargetAtTime(0.2, ctx.currentTime, 0.7);
      liveRef.current = true;

      const P = [261.6,293.7,329.6,370.0,415.3,466.2,523.3,587.3]; // pelog-inspired
      const MEL = [0,2,4,5,4,2,1,0, 2,4,6,5,4,2,0,2, 1,3,5,6,5,3,1,2, 4,5,4,2,0,1,2,0];
      const BAS = [0,0,2,2,4,4,0,0, 2,2,4,4,2,2,0,0, 1,1,3,3,5,5,1,1, 4,4,2,2,0,0,2,0];
      const bpm=132, beat=60/bpm/2;
      const patLen=MEL.length*beat;

      const note=(freq,t,dur,vol,type='triangle')=>{
        const o=ctx.createOscillator(), g=ctx.createGain();
        o.type=type; o.frequency.value=freq;
        o.connect(g); g.connect(masterRef.current);
        g.gain.setValueAtTime(0,t);
        g.gain.linearRampToValueAtTime(vol,t+0.013);
        g.gain.exponentialRampToValueAtTime(0.001,t+dur);
        o.start(t); o.stop(t+dur+0.05);
      };

      const schedPat=(t0)=>{
        if(!liveRef.current) return;
        MEL.forEach((ni,i)=>{
          note(P[ni%P.length], t0+i*beat, beat*0.72, 0.11);
          if(i%4===0) note(P[(ni+2)%P.length], t0+i*beat, beat*0.5, 0.055,'sine');
        });
        BAS.forEach((ni,i)=>{
          if(i%2!==0) return;
          note(P[ni%P.length]*0.5, t0+i*beat, beat*1.7, 0.09,'sine');
        });
        [0,8,16,24].forEach(i=>{
          const t=t0+i*beat;
          try{
            const buf=ctx.createBuffer(1,Math.floor(ctx.sampleRate*0.055),ctx.sampleRate);
            const d=buf.getChannelData(0);
            for(let j=0;j<d.length;j++) d[j]=(Math.random()*2-1)*Math.exp(-j/(ctx.sampleRate*0.011));
            const s=ctx.createBufferSource(),gp=ctx.createGain();
            s.buffer=buf; s.connect(gp); gp.connect(masterRef.current);
            gp.gain.value=i===0?0.085:0.05;
            s.start(t);
          }catch(e){}
        });
        schedRef.current=setTimeout(()=>{if(liveRef.current) schedPat(ctx.currentTime+0.08);},(patLen-0.2)*1000);
      };
      schedPat(ctx.currentTime+0.18);
    } catch(e){ console.warn('Music err:',e); }
  }, []);

  return { startMusic, stopMusic };
}

/* ═══════════════════════════════════════════════
   CHARACTER SVG – rope-gripping pose
═══════════════════════════════════════════════ */
function Character({ team, state='idle', index=0, size=52 }) {
  const isA = team==='A';
  const cloth = isA?'#c0392b':'#2471a3';
  const hband = isA?'#ff8c00':'#33aaff';
  const skin = '#D4A76A';
  const dark = '#8B6530';
  const hair = '#3d1f00';
  const lean = {idle:isA?-13:13, pulling:isA?-22:22, stumbling:isA?-5:5, victory:0}[state]??0;
  const h = Math.round(size*1.35);

  return (
    <div style={{width:`${size}px`,height:`${h}px`,flexShrink:0,animationDelay:`${index*0.04}s`}}>
      <svg viewBox="0 0 52 70" width={size} height={h} style={{overflow:'visible'}}>
        <ellipse cx="26" cy="69" rx="17" ry="3.5" fill="rgba(0,0,0,0.22)"/>
        <g transform={`rotate(${lean},26,68)`}>
          {/* Legs */}
          <rect x={isA?14:28} y="48" width="10" height="22" rx="3.5" fill={dark}/>
          <rect x={isA?28:14} y="50" width="10" height="20" rx="3.5" fill="#6B4A20"
            transform={`rotate(${isA?5:-5},${isA?33:19},50)`}/>
          {/* Batik torso */}
          <rect x="13" y="25" width="26" height="26" rx="5" fill={cloth}/>
          <path d="M15,33 C18,31 22,35 26,33 C30,31 34,35 37,33" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" fill="none"/>
          <path d="M15,40 C18,38 22,42 26,40 C30,38 34,42 37,40" stroke="rgba(255,255,255,0.11)" strokeWidth="1.5" fill="none"/>
          {[19,25,31].map(x=>(
            <path key={x} d={`M${x},27 L${x+3},30 L${x},33 L${x-3},30 Z`} fill="rgba(255,255,255,0.07)"/>
          ))}
          {/* GRIPPING ARM (toward rope / center) */}
          {isA ? (
            <g>
              <rect x="37" y="25" width="16" height="7" rx="3.5" fill={skin} transform="rotate(-18,37,28.5)"/>
              <ellipse cx="51" cy="21" rx="5" ry="5" fill={skin}/>
              <path d="M48,19 C50,18 53,19 53,21" stroke={dark} strokeWidth="1" fill="none" opacity="0.5"/>
            </g>
          ) : (
            <g>
              <rect x="-1" y="25" width="16" height="7" rx="3.5" fill={skin} transform="rotate(18,15,28.5)"/>
              <ellipse cx="1" cy="21" rx="5" ry="5" fill={skin}/>
              <path d="M4,19 C2,18 -1,19 -1,21" stroke={dark} strokeWidth="1" fill="none" opacity="0.5"/>
            </g>
          )}
          {/* Back / counterbalance arm */}
          {isA ? (
            <rect x="2" y="28" width="13" height="7" rx="3.5" fill={skin} transform="rotate(22,8.5,31.5)"/>
          ) : (
            <rect x="37" y="28" width="13" height="7" rx="3.5" fill={skin} transform="rotate(-22,43.5,31.5)"/>
          )}
          {/* Head */}
          <ellipse cx="26" cy="18" rx="12" ry="12" fill={skin}/>
          <ellipse cx="26" cy="10" rx="11" ry="6.5" fill={hair}/>
          <rect x="14" y="13" width="24" height="4.5" rx="2.5" fill={hband}/>
          <ellipse cx={isA?38:14} cy="15" rx="3.5" ry="2" fill={hband} opacity="0.72"/>
          {/* Eyes */}
          <ellipse cx="21" cy="18" rx="2.5" ry="3" fill="#1a1a1a"/>
          <ellipse cx="31" cy="18" rx="2.5" ry="3" fill="#1a1a1a"/>
          <ellipse cx="21" cy="17" rx="1" ry="1.4" fill="rgba(255,255,255,0.88)"/>
          <ellipse cx="31" cy="17" rx="1" ry="1.4" fill="rgba(255,255,255,0.88)"/>
          {state==='pulling' && (
            <>
              <path d="M18,10.5 L24,13" stroke={hair} strokeWidth="1.8" strokeLinecap="round"/>
              <path d="M28,13 L34,10.5" stroke={hair} strokeWidth="1.8" strokeLinecap="round"/>
            </>
          )}
          {/* Mouth */}
          {state==='pulling'  && <path d="M21,24 Q26,28 31,24" stroke="#1a1a1a" strokeWidth="1.5" fill="none" strokeLinecap="round"/>}
          {state==='stumbling'&& <path d="M21,25 Q26,21 31,25" stroke="#1a1a1a" strokeWidth="1.5" fill="none" strokeLinecap="round"/>}
          {state==='victory'  && <path d="M20,24 Q26,29 32,24" stroke="#1a1a1a" strokeWidth="2" fill="none" strokeLinecap="round"/>}
          {state==='idle'     && <path d="M21,23 Q26,26 31,23" stroke="#1a1a1a" strokeWidth="1.5" fill="none" strokeLinecap="round"/>}
          {state==='victory' && <text x={isA?"-3":"34"} y="8" fontSize="9" fill="#ffd700" opacity="0.9">✦</text>}
          {state==='stumbling' && <><ellipse cx="38" cy="12" rx="2" ry="3" fill="#88aaff" opacity="0.65"/><ellipse cx="42" cy="17" rx="1.5" ry="2.5" fill="#88aaff" opacity="0.45"/></>}
        </g>
      </svg>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   ARENA – improved rope spanning both teams
═══════════════════════════════════════════════ */
function Arena({ ropePosition, animState }) {
  const { isMobile, isSmallTablet, isTablet, isLarge, is4K } = useViewport();
  const compact = isMobile || isSmallTablet;
  const charCount = isMobile?3 : isSmallTablet?4 : isTablet?5 : 6;
  const charSize  = isMobile?32 : isSmallTablet?38 : isTablet?44 : isLarge?64 : is4K?80 : 52;
  const ropeShift = ropePosition*(isMobile?12:isTablet?16:18);
  const ropeW     = isMobile?160:isSmallTablet?200:isTablet?250:isLarge?360:280;
  const ropeH     = Math.round(ropeW*0.085);
  const overlap   = Math.round(charSize*0.3);
  const teamA = animState?.A||'idle';
  const teamB = animState?.B||'idle';

  return (
    <div style={{position:'relative',flex:1,overflow:'hidden',
      background:'linear-gradient(180deg,#87CEEB 0%,#b8e4f9 30%,#5a9e30 70%,#3d7a1a 100%)',minHeight:0}}>
      {/* Sky */}
      <div style={{position:'absolute',inset:0,background:'linear-gradient(180deg,#3a8fd9 0%,#87ceeb 28%,transparent 55%)'}}/>
      {/* Clouds */}
      {!isMobile && [{top:'8%',w:90,spd:32,dl:0},{top:'13%',w:62,spd:22,dl:-9},{top:'6%',w:115,spd:44,dl:-18},{top:'19%',w:74,spd:26,dl:-26}].map((c,i)=>(
        <div key={i} style={{position:'absolute',top:c.top,width:`${c.w}px`,height:`${Math.round(c.w*0.34)}px`,
          background:'rgba(255,255,255,0.7)',borderRadius:'50px',filter:'blur(5px)',opacity:0.52,
          animation:`cloudDrift ${c.spd}s linear infinite`,animationDelay:`${c.dl}s`}}/>
      ))}
      {/* Scene */}
      <div style={{position:'absolute',top:'4%',left:0,right:0,bottom:0}}>
        {/* Trees */}
        {!isMobile && [4,11,17,23,72,78,84,91].map((x,i)=>{
          const ts=isLarge?60:isTablet?46:38;
          return(
            <div key={i} style={{position:'absolute',left:`${x}%`,top:'14%'}}>
              <svg viewBox="0 0 44 66" width={ts} height={Math.round(ts*1.5)}>
                <rect x="18" y="44" width="8" height="22" fill="#5d3a1a"/>
                <ellipse cx="22" cy="30" rx="18" ry="22" fill="#2e7d32" opacity="0.8"/>
                <ellipse cx="22" cy="24" rx="14" ry="17" fill="#43a047"/>
                <ellipse cx="22" cy="18" rx="9" ry="12" fill="#66bb6a"/>
              </svg>
            </div>
          );
        })}
        {/* Buildings */}
        {!compact && (
          <>
            <div style={{position:'absolute',left:'22%',top:'4%'}}>
              <svg viewBox="0 0 130 110" width={isLarge?170:isTablet?110:130} height={isLarge?143:isTablet?93:110}>
                <rect x="18" y="58" width="94" height="52" fill="#d4a574"/>
                <polygon points="8,58 65,8 122,58" fill="#8B4513"/>
                <polygon points="20,58 65,16 110,58" fill="#A0522D"/>
                <rect x="48" y="75" width="30" height="35" fill="#3d1f00"/>
                <rect x="28" y="65" width="16" height="22" rx="2" fill="#87ceeb" opacity="0.55"/>
                <rect x="86" y="65" width="16" height="22" rx="2" fill="#87ceeb" opacity="0.55"/>
                <line x1="36" y1="65" x2="36" y2="87" stroke="rgba(0,0,0,0.15)" strokeWidth="1"/>
                <line x1="28" y1="76" x2="44" y2="76" stroke="rgba(0,0,0,0.15)" strokeWidth="1"/>
              </svg>
            </div>
            <div style={{position:'absolute',left:'50%',top:'0%',transform:'translateX(-50%)'}}>
              <svg viewBox="0 0 200 130" width={isLarge?260:isTablet?160:200} height={isLarge?169:isTablet?104:130}>
                <rect x="15" y="76" width="170" height="54" fill="#d4a574"/>
                <polygon points="0,76 100,8 200,76" fill="#6B3A1A"/>
                <polygon points="14,76 100,18 186,76" fill="#8B4513"/>
                <polygon points="28,76 100,26 172,76" fill="#A0522D"/>
                {[42,70,100,130,158].map((x,i)=><rect key={i} x={x} y="76" width="9" height="54" fill="#7a5c1e"/>)}
                <rect x="30" y="96" width="50" height="34" fill="#3d1f00"/>
                <rect x="120" y="96" width="50" height="34" fill="#3d1f00"/>
                <rect x="0" y="8" width="3" height="48" fill="#5d3a1a"/>
                <polygon points="3,8 22,20 3,32" fill="#cc0000"/>
                <rect x="197" y="8" width="3" height="48" fill="#5d3a1a"/>
                <polygon points="197,8 178,20 197,32" fill="#ffffff"/>
              </svg>
            </div>
            <div style={{position:'absolute',right:'22%',top:'4%'}}>
              <svg viewBox="0 0 130 110" width={isLarge?170:isTablet?110:130} height={isLarge?143:isTablet?93:110}>
                <rect x="18" y="58" width="94" height="52" fill="#d4a574"/>
                <polygon points="8,58 65,8 122,58" fill="#8B4513"/>
                <polygon points="20,58 65,16 110,58" fill="#A0522D"/>
                <rect x="48" y="75" width="30" height="35" fill="#3d1f00"/>
                <rect x="28" y="65" width="16" height="22" rx="2" fill="#87ceeb" opacity="0.55"/>
                <rect x="86" y="65" width="16" height="22" rx="2" fill="#87ceeb" opacity="0.55"/>
              </svg>
            </div>
          </>
        )}
      </div>
      {/* Ground */}
      <div style={{position:'absolute',bottom:0,left:0,right:0,height:'40%',
        background:'linear-gradient(180deg,#5a9e30 0%,#3d7a1a 40%,#2d5a12 100%)'}}>
        {!isMobile&&Array.from({length:20}).map((_,i)=>(
          <div key={i} style={{position:'absolute',left:`${i*5+2}%`,bottom:'80%',fontSize:isLarge?'20px':'14px',opacity:0.38}}>🌿</div>
        ))}
        {[8,22,45,60,78,92].map((x,i)=>(
          <div key={i} style={{position:'absolute',left:`${x}%`,bottom:'76%',fontSize:isMobile?'10px':isLarge?'18px':'12px',opacity:0.65}}>🌸</div>
        ))}
      </div>
      {/* CHARACTERS + ROPE */}
      <div style={{position:'absolute',bottom:'29%',left:0,right:0,display:'flex',alignItems:'flex-end',justifyContent:'center',padding:compact?'0 4px':'0 14px'}}>
        {/* Team A */}
        <div style={{display:'flex',alignItems:'flex-end',
          transform:`translateX(${ropeShift*0.5}px)`,transition:'transform 0.4s ease',
          animation:teamA==='pulling'?'pullLeft 0.38s ease infinite':'none',
          marginRight:`-${overlap}px`,zIndex:2}}>
          {Array.from({length:charCount}).map((_,i)=>(
            <Character key={i} team="A" state={teamA} index={i} size={charSize}/>
          ))}
        </div>
        {/* Wide realistic rope */}
        <div style={{position:'relative',width:`${ropeW}px`,height:`${ropeH}px`,flexShrink:0,marginBottom:compact?'14px':'22px',zIndex:3}}>
          <svg viewBox={`0 0 ${ropeW} 22`} width={ropeW} height={ropeH} style={{overflow:'visible'}}>
            <defs>
              <linearGradient id="ropGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#d4924a"/>
                <stop offset="45%" stopColor="#8B4513"/>
                <stop offset="100%" stopColor="#4a1e00"/>
              </linearGradient>
            </defs>
            {/* Shadow */}
            <path d={`M0,18 Q${ropeW*.25},${16+ropePosition} ${ropeW*.5+ropeShift*.38},${17+ropePosition*.55} Q${ropeW*.75},${18-ropePosition*.38} ${ropeW},18`}
                  stroke="rgba(0,0,0,0.32)" strokeWidth="13" fill="none" strokeLinecap="round"/>
            {/* Main rope body */}
            <path d={`M0,12 Q${ropeW*.25},${10+ropePosition} ${ropeW*.5+ropeShift*.38},${11+ropePosition*.55} Q${ropeW*.75},${12-ropePosition*.38} ${ropeW},12`}
                  stroke="url(#ropGrad)" strokeWidth="9" fill="none" strokeLinecap="round"/>
            {/* Strand 1 – dashed */}
            <path d={`M0,11 Q${ropeW*.25},${9+ropePosition} ${ropeW*.5+ropeShift*.38},${10+ropePosition*.55} Q${ropeW*.75},${11-ropePosition*.38} ${ropeW},11`}
                  stroke="#a05c2a" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeDasharray="15,4" opacity="0.85"/>
            {/* Strand 2 – offset dashed */}
            <path d={`M0,9 Q${ropeW*.25},${7+ropePosition} ${ropeW*.5+ropeShift*.38},${8+ropePosition*.55} Q${ropeW*.75},${9-ropePosition*.38} ${ropeW},9`}
                  stroke="#c07840" strokeWidth="3" fill="none" strokeLinecap="round" strokeDasharray="9,7" opacity="0.75"/>
            {/* Highlight */}
            <path d={`M0,7 Q${ropeW*.3},${5+ropePosition*.35} ${ropeW*.5+ropeShift*.38},${6+ropePosition*.3} Q${ropeW*.7},${7-ropePosition*.3} ${ropeW},7`}
                  stroke="rgba(255,200,140,0.32)" strokeWidth="2" fill="none" strokeLinecap="round"/>
            {/* Center marker */}
            <circle cx={ropeW*.5+ropeShift*.38} cy={compact?10:11} r={compact?7:9} fill="#ffd700" stroke="#8b5e00" strokeWidth="2.5"/>
            <circle cx={ropeW*.5+ropeShift*.38} cy={compact?10:11} r={compact?4:5.5} fill="#ff4500"/>
            <circle cx={ropeW*.5+ropeShift*.38} cy={compact?10:11} r={compact?1.8:2.8} fill="#ffdd00"/>
          </svg>
        </div>
        {/* Team B */}
        <div style={{display:'flex',alignItems:'flex-end',
          transform:`translateX(${ropeShift*0.5}px)`,transition:'transform 0.4s ease',
          animation:teamB==='pulling'?'pullRight 0.38s ease infinite':'none',
          marginLeft:`-${overlap}px`,zIndex:2}}>
          {Array.from({length:charCount}).map((_,i)=>(
            <Character key={i} team="B" state={teamB} index={i} size={charSize}/>
          ))}
        </div>
      </div>
      {/* Tug indicator */}
      <div style={{position:'absolute',bottom:compact?'51%':'53%',left:'50%',
        transform:`translateX(calc(-50% + ${ropeShift*.3}px))`,transition:'transform 0.4s ease',zIndex:10}}>
        <div style={{display:'flex',alignItems:'center',gap:'4px',background:'rgba(0,0,0,0.55)',
          borderRadius:'20px',padding:compact?'2px 6px':'3px 10px',border:'1px solid rgba(255,215,0,0.3)'}}>
          <span style={{fontSize:compact?'9px':'10px',color:'#ff4444',fontFamily:'Rajdhani',fontWeight:700}}>A</span>
          <div style={{width:compact?'50px':'80px',height:'8px',background:'rgba(255,255,255,0.1)',borderRadius:'4px',overflow:'hidden',position:'relative'}}>
            <div style={{position:'absolute',left:0,top:0,bottom:0,width:`${50-ropePosition*5}%`,background:'linear-gradient(90deg,#ff4444,#ff8800)',borderRadius:'4px',transition:'width 0.4s ease'}}/>
            <div style={{position:'absolute',right:0,top:0,bottom:0,width:`${50+ropePosition*5}%`,background:'linear-gradient(270deg,#4488ff,#0044cc)',borderRadius:'4px',transition:'width 0.4s ease'}}/>
          </div>
          <span style={{fontSize:compact?'9px':'10px',color:'#4488ff',fontFamily:'Rajdhani',fontWeight:700}}>B</span>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   SCOREBOARD (original preserved + subject + music)
═══════════════════════════════════════════════ */
function Scoreboard({ scoreA, scoreB, timeLeft, winningScore, activeTeam, subject, musicOn, onToggleMusic }) {
  const { isMobile, isTablet } = useViewport();
  const compact = isMobile;
  const isLow = timeLeft<=5, isUrgent = timeLeft<=3;

  return (
    <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',
      background:'linear-gradient(180deg,#2d1200 0%,#1a0900 100%)',
      borderBottom:'3px solid #8b5e00',
      padding:compact?'0 8px':isTablet?'0 10px':'0 12px',
      height:'var(--scoreboard-h)',minHeight:'var(--scoreboard-h)',
      position:'relative',boxShadow:'0 4px 20px rgba(0,0,0,0.8)',flexShrink:0}}>
      <div style={{position:'absolute',top:0,left:0,right:0,height:'3px',
        background:'linear-gradient(90deg,transparent,#ffd700,#ff6600,#ffd700,transparent)'}}/>

      {/* TIM A */}
      <TeamPanel name={compact?'TIM A':'TIM A (MERAH)'} score={scoreA} side="left" color="#c0392b"
        glowColor="#ff4444" isActive={activeTeam==='A'} winningScore={winningScore}
        icon={<span style={{fontSize:compact?26:40}}>🦁</span>} iconSide="left" compact={compact} isTablet={isTablet}/>

      {/* CENTER */}
      <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:'1px',
        minWidth:compact?'80px':isTablet?'120px':'160px',flexShrink:0}}>
        {!compact&&<div style={{fontSize:'var(--fs-xs)',color:'#c8a45a',letterSpacing:'3px',fontFamily:'Rajdhani',fontWeight:600}}>WAKTU TERSISA</div>}
        <div style={{background:'radial-gradient(ellipse at center,#1a0800,#0d0400)',border:'2px solid #8b6914',
          borderRadius:'6px',padding:compact?'2px 10px':isTablet?'3px 16px':'4px 24px',
          boxShadow:'inset 0 0 20px rgba(0,0,0,0.8),0 0 15px rgba(255,140,0,0.3)',position:'relative'}}>
          {['tl','tr','bl','br'].map((p,i)=>(
            <div key={i} style={{position:'absolute',width:compact?'5px':'8px',height:compact?'5px':'8px',
              borderTop:p.startsWith('t')?'2px solid #ffd700':'none',borderBottom:p.startsWith('b')?'2px solid #ffd700':'none',
              borderLeft:p.endsWith('l')?'2px solid #ffd700':'none',borderRight:p.endsWith('r')?'2px solid #ffd700':'none',
              top:p.startsWith('t')?'2px':'auto',bottom:p.startsWith('b')?'2px':'auto',
              left:p.endsWith('l')?'2px':'auto',right:p.endsWith('r')?'2px':'auto'}}/>
          ))}
          <div style={{fontFamily:'Courier New,monospace',fontSize:'var(--fs-timer)',fontWeight:'bold',
            color:isUrgent?'#ff2200':isLow?'#ff8800':'#ffd700',
            textShadow:`0 0 15px ${isUrgent?'#ff2200':'#ffa500'},0 0 30px ${isUrgent?'#ff0000':'#ff6600'}`,
            lineHeight:1,animation:isUrgent?'timerBlink 0.5s infinite':isLow?'timerBlink 1s infinite':'none',
            minWidth:compact?'40px':'60px',textAlign:'center'}}>
            {String(timeLeft).padStart(2,'0')}
          </div>
        </div>
        {!compact&&<div style={{fontSize:'var(--fs-xs)',color:'#c8a45a',letterSpacing:'3px',fontFamily:'Rajdhani',fontWeight:600}}>DETIK</div>}
        {subject&&<div style={{fontSize:'9px',color:'#ffd700',letterSpacing:'1px',fontFamily:'Rajdhani',fontWeight:700,marginTop:'1px'}}>{subject.toUpperCase()}</div>}
        {!compact&&!isTablet&&<div style={{fontSize:'var(--fs-xs)',color:'#8b6914',letterSpacing:'2px',fontFamily:'serif',opacity:0.65}}>{JDECO}</div>}
        {/* Music toggle */}
        <button onClick={onToggleMusic} title={musicOn?'Matikan Musik':'Nyalakan Musik'}
          style={{background:'transparent',border:'none',cursor:'pointer',fontSize:'14px',opacity:0.65,padding:'0',
            animation:musicOn?'musicPulse 2s ease infinite':'none'}}>
          {musicOn?'🔊':'🔇'}
        </button>
      </div>

      {/* TIM B */}
      <TeamPanel name={compact?'TIM B':'TIM B (BIRU)'} score={scoreB} side="right" color="#2471a3"
        glowColor="#4488ff" isActive={activeTeam==='B'} winningScore={winningScore}
        icon={<span style={{fontSize:compact?26:40}}>🦅</span>} iconSide="right" compact={compact} isTablet={isTablet}/>
    </div>
  );
}
function TeamPanel({ name, score, side, color, glowColor, isActive, winningScore, icon, iconSide, compact, isTablet }) {
  return (
    <div style={{display:'flex',alignItems:'center',gap:compact?'6px':'var(--gap-sm)',
      flexDirection:iconSide==='right'?'row-reverse':'row',
      minWidth:compact?'90px':isTablet?'150px':'200px',flex:compact?'0 0 auto':1}}>
      <div style={{width:'var(--icon-sm)',height:'var(--icon-sm)',borderRadius:'50%',
        background:`radial-gradient(circle,${color}99,${color}44)`,
        border:`${compact?2:3}px solid ${isActive?glowColor:color}`,
        display:compact?'none':'flex',alignItems:'center',justifyContent:'center',
        boxShadow:isActive?`0 0 20px ${glowColor},0 0 40px ${glowColor}44`:`0 0 10px ${color}44`,
        flexShrink:0,transition:'all 0.3s ease'}}>
        {icon}
      </div>
      <div style={{background:`linear-gradient(135deg,${color}cc,${color}88)`,
        border:`2px solid ${isActive?glowColor:color}`,borderRadius:'var(--radius-sm)',
        padding:compact?'3px 8px':isTablet?'4px 12px':'6px 16px',
        textAlign:iconSide==='right'?'right':'left',
        boxShadow:isActive?`0 0 15px ${glowColor}88`:'none',transition:'all 0.3s ease',
        minWidth:compact?'68px':undefined}}>
        <div style={{fontFamily:'Rajdhani',fontWeight:700,fontSize:'var(--fs-xs)',color:'#fff',letterSpacing:'0.5px',whiteSpace:'nowrap'}}>{name}</div>
        <div style={{fontFamily:'Courier New,monospace',fontSize:'var(--fs-score)',fontWeight:900,color:'#fff',textShadow:`0 0 10px ${glowColor}`,lineHeight:1}}>{score}</div>
        <div style={{fontSize:'var(--fs-xs)',color:'rgba(255,255,255,0.6)',fontFamily:'Rajdhani',fontWeight:500}}>TARGET: {winningScore}</div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   QUESTION PANEL (original fully preserved)
═══════════════════════════════════════════════ */
const OPTION_LABELS = ['A','B','C','D'];
const OPTION_COLORS = ['#c0392b','#d4a017','#27ae60','#2471a3'];
function QuestionPanel({ question, answerA, answerB, onAnswerA, onAnswerB, resultA, resultB, isRevealing }) {
  const { isMobile, isSmallTablet, isTablet, isLarge } = useViewport();
  const compact = isMobile||isSmallTablet;
  if (!question) return null;
  return (
    <div className="question-panel-scroll" style={{background:'linear-gradient(180deg,#f5e6c8 0%,#ede0b8 100%)',
      borderTop:'3px solid #8b5e00',padding:compact?'6px 8px 8px':isTablet?'8px 10px 10px':'10px 14px 10px',
      position:'relative',boxShadow:'0 -4px 20px rgba(0,0,0,0.5)',flexShrink:0,
      maxHeight:'var(--qpanel-maxh)',overflowY:'auto'}}>
      <div style={{position:'absolute',top:0,left:0,right:0,height:'3px',
        background:'linear-gradient(90deg,transparent,#ffd700,#ff6600,#ffd700,transparent)'}}/>
      {!isMobile&&['tl','tr','bl','br'].map(pos=>(
        <div key={pos} style={{position:'absolute',width:'16px',height:'16px',
          borderTop:pos.startsWith('t')?'2px solid #8b5e00':'none',borderBottom:pos.startsWith('b')?'2px solid #8b5e00':'none',
          borderLeft:pos.endsWith('l')?'2px solid #8b5e00':'none',borderRight:pos.endsWith('r')?'2px solid #8b5e00':'none',
          top:pos.startsWith('t')?'6px':'auto',bottom:pos.startsWith('b')?'6px':'auto',
          left:pos.endsWith('l')?'6px':'auto',right:pos.endsWith('r')?'6px':'auto'}}/>
      ))}
      <div style={{textAlign:'center',marginBottom:compact?'4px':'6px'}}>
        <div style={{display:'inline-flex',alignItems:'center',gap:'6px',color:'#1a4a8a',fontFamily:'Rajdhani',fontWeight:700,fontSize:compact?'11px':'var(--fs-sm)',letterSpacing:compact?'1px':'2px'}}>
          <span style={{color:'#8b5e00'}}>❧</span>
          {question.type}
          <span style={{background:'#2471a3',color:'white',padding:'1px 6px',borderRadius:'10px',fontSize:compact?'10px':'var(--fs-xs)'}}>({question.typeDesc})</span>
          <span style={{color:'#8b5e00'}}>❧</span>
        </div>
        <div style={{fontFamily:'Rajdhani',fontWeight:700,fontSize:compact?'15px':isTablet?'17px':'var(--fs-lg)',color:'#1a1a1a',letterSpacing:'0.5px',marginTop:'2px',textShadow:'1px 1px 0 rgba(255,255,255,0.5)',lineHeight:1.3}}>
          {question.soal}
        </div>
        <div style={{width:'50px',height:'2px',background:'linear-gradient(90deg,transparent,#8b5e00,transparent)',margin:'3px auto 0'}}/>
      </div>
      {compact ? (
        <div style={{display:'flex',flexDirection:'column',gap:'6px'}}>
          {question.options.map((opt,i)=>{
            const sA=answerA===i,sB=answerB===i;
            const bg=isRevealing&&i===question.answer?'rgba(0,180,0,0.15)':'rgba(255,255,255,0.5)';
            const border=isRevealing&&i===question.answer?'1.5px solid #00aa00':'1.5px solid rgba(0,0,0,0.1)';
            const btnA={bg:sA?(resultA==='correct'?'rgba(0,180,0,0.35)':resultA==='wrong'?'rgba(180,0,0,0.35)':'rgba(192,57,43,0.3)'):'rgba(192,57,43,0.1)',
              border:sA?(resultA==='correct'?'#00cc00':resultA==='wrong'?'#cc0000':'#c0392b'):'rgba(192,57,43,0.3)'};
            const btnB={bg:sB?(resultB==='correct'?'rgba(0,180,0,0.35)':resultB==='wrong'?'rgba(180,0,0,0.35)':'rgba(36,113,163,0.3)'):'rgba(36,113,163,0.1)',
              border:sB?(resultB==='correct'?'#00cc00':resultB==='wrong'?'#cc0000':'#2471a3'):'rgba(36,113,163,0.3)'};
            return(
              <div key={i} style={{display:'grid',gridTemplateColumns:'36px 1fr 36px',gap:'4px',alignItems:'center',background:bg,border,borderRadius:'6px',padding:'3px 4px',boxShadow:isRevealing&&i===question.answer?'0 0 6px rgba(0,180,0,0.3)':'none'}}>
                <button onClick={()=>!isRevealing&&answerA<0&&onAnswerA(i)} style={{width:'36px',height:'36px',background:btnA.bg,border:`2px solid ${btnA.border}`,borderRadius:'6px',cursor:isRevealing||answerA>=0?'default':'pointer',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'16px',opacity:isRevealing&&!sA?0.45:1,transition:'all 0.2s',transform:sA?'scale(1.05)':'scale(1)',touchAction:'manipulation'}}>🦁</button>
                <div style={{display:'flex',alignItems:'center',gap:'6px',padding:'0 4px'}}>
                  <div style={{background:OPTION_COLORS[i],color:'white',borderRadius:'4px',width:'22px',height:'22px',flexShrink:0,display:'flex',alignItems:'center',justifyContent:'center',fontSize:'11px',fontWeight:700}}>{OPTION_LABELS[i]}</div>
                  <span style={{fontFamily:'Rajdhani',fontWeight:600,fontSize:'13px',color:'#1a1a1a',lineHeight:1.2}}>{opt}</span>
                  {isRevealing&&i===question.answer&&<span style={{fontSize:'12px',marginLeft:'auto'}}>✅</span>}
                </div>
                <button onClick={()=>!isRevealing&&answerB<0&&onAnswerB(i)} style={{width:'36px',height:'36px',background:btnB.bg,border:`2px solid ${btnB.border}`,borderRadius:'6px',cursor:isRevealing||answerB>=0?'default':'pointer',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'16px',opacity:isRevealing&&!sB?0.45:1,transition:'all 0.2s',transform:sB?'scale(1.05)':'scale(1)',touchAction:'manipulation'}}>🦅</button>
              </div>
            );
          })}
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'6px',marginTop:'2px'}}>
            {[{team:'A',color:'#c0392b',sel:answerA,res:resultA},{team:'B',color:'#2471a3',sel:answerB,res:resultB}].map(({team,color,sel,res})=>(
              <div key={team} style={{textAlign:'center',fontSize:'11px',fontFamily:'Rajdhani',fontWeight:700,padding:'3px 6px',background:`${color}15`,borderRadius:'6px',border:`1px solid ${color}44`,color:res==='correct'?'#00aa00':res==='wrong'?'#cc0000':sel>=0?'#888':color}}>
                {res==='correct'?`✓ TIM ${team} BENAR!`:res==='wrong'?`✗ TIM ${team} SALAH`:sel>=0?`⏳ TIM ${team}...`:`⚡ TIM ${team}`}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div style={{display:'grid',gridTemplateColumns:'1fr auto 1fr',gap:isTablet?'8px':isLarge?'20px':'10px',alignItems:'start'}}>
          <QTeamPanel team="A" color="#c0392b" glowColor="#ff4444" label="TIM A (MERAH)" icon="🦁"
            answers={question.options} selected={answerA} result={resultA} onAnswer={onAnswerA}
            locked={isRevealing||answerA>=0} isTablet={isTablet}/>
          <div style={{display:'flex',flexDirection:'column',gap:isTablet?'4px':'6px',minWidth:isTablet?'160px':isLarge?'280px':'200px'}}>
            {question.options.map((opt,i)=>{
              const hA=resultA!==null&&answerA===i,hB=resultB!==null&&answerB===i;
              const cr=isRevealing&&i===question.answer;
              return(
                <div key={i} style={{display:'flex',alignItems:'center',gap:isTablet?'6px':'8px',padding:isTablet?'5px 8px':isLarge?'10px 16px':'7px 12px',
                  background:cr?'rgba(0,180,0,0.2)':'rgba(255,255,255,0.5)',border:cr?'1.5px solid #00aa00':'1.5px solid rgba(0,0,0,0.1)',
                  borderRadius:'8px',transition:'all 0.3s',boxShadow:cr?'0 0 8px rgba(0,180,0,0.3)':'none'}}>
                  <div style={{background:OPTION_COLORS[i],color:'white',borderRadius:'5px',width:isTablet?'20px':isLarge?'30px':'24px',height:isTablet?'20px':isLarge?'30px':'24px',display:'flex',alignItems:'center',justifyContent:'center',fontSize:isTablet?'11px':isLarge?'15px':'12px',fontWeight:700,flexShrink:0}}>{OPTION_LABELS[i]}</div>
                  <span style={{fontFamily:'Rajdhani',fontWeight:600,fontSize:isTablet?'13px':isLarge?'18px':'14px',color:'#1a1a1a',flex:1}}>{opt}</span>
                  <div style={{display:'flex',gap:'3px'}}>
                    {hA&&<span style={{fontSize:'14px',filter:resultA==='correct'?'none':'grayscale(100%) opacity(0.5)'}}>🦁</span>}
                    {hB&&<span style={{fontSize:'14px',filter:resultB==='correct'?'none':'grayscale(100%) opacity(0.5)'}}>🦅</span>}
                    {cr&&<span style={{fontSize:'14px'}}>✅</span>}
                  </div>
                </div>
              );
            })}
          </div>
          <QTeamPanel team="B" color="#2471a3" glowColor="#4488ff" label="TIM B (BIRU)" icon="🦅"
            answers={question.options} selected={answerB} result={resultB} onAnswer={onAnswerB}
            locked={isRevealing||answerB>=0} flipped isTablet={isTablet}/>
        </div>
      )}
      {isRevealing&&question.explanation&&(
        <div style={{marginTop:'6px',background:'rgba(0,80,0,0.08)',border:'1px solid rgba(0,120,0,0.2)',borderRadius:'6px',padding:compact?'4px 8px':'6px 12px',textAlign:'center',fontSize:compact?'11px':'var(--fs-sm)',color:'#2d5a00',fontFamily:'Rajdhani',fontWeight:600,animation:'floatIn 0.4s ease'}}>
          📚 {question.explanation}
        </div>
      )}
    </div>
  );
}
function QTeamPanel({ team, color, glowColor, label, icon, answers, selected, result, onAnswer, locked, flipped, isTablet }) {
  return (
    <div style={{background:`linear-gradient(135deg,${color}22,${color}11)`,border:`2px solid ${result==='correct'?'#00cc00':result==='wrong'?'#cc0000':color}44`,borderRadius:'10px',padding:isTablet?'6px':'8px',display:'flex',flexDirection:'column',gap:isTablet?'3px':'4px',transition:'all 0.3s',boxShadow:result==='correct'?'0 0 15px rgba(0,200,0,0.3)':result==='wrong'?'0 0 15px rgba(200,0,0,0.3)':'none'}}>
      <div style={{display:'flex',alignItems:'center',gap:'6px',justifyContent:flipped?'flex-end':'flex-start',marginBottom:'2px'}}>
        {!flipped&&<span style={{fontSize:isTablet?'13px':'16px'}}>{icon}</span>}
        <span style={{fontFamily:'Rajdhani',fontWeight:700,fontSize:isTablet?'11px':'var(--fs-xs)',color,letterSpacing:'1px'}}>{label}</span>
        {flipped&&<span style={{fontSize:isTablet?'13px':'16px'}}>{icon}</span>}
      </div>
      {answers.map((_,i)=>(
        <button key={i} onClick={()=>!locked&&onAnswer(i)} style={{display:'flex',alignItems:'center',gap:'6px',justifyContent:flipped?'flex-end':'flex-start',padding:isTablet?'5px 8px':'6px 10px',background:selected===i?(result==='correct'?'rgba(0,180,0,0.3)':result==='wrong'?'rgba(180,0,0,0.3)':`${color}44`):'rgba(255,255,255,0.4)',border:`1.5px solid ${selected===i?(result==='correct'?'#00cc00':result==='wrong'?'#cc0000':color):'rgba(0,0,0,0.1)'}`,borderRadius:'6px',cursor:locked?'default':'pointer',fontFamily:'Rajdhani',fontWeight:600,fontSize:isTablet?'12px':'var(--fs-sm)',color:'#1a1a1a',transition:'all 0.2s',opacity:locked&&selected!==i?0.6:1,transform:selected===i?'scale(1.02)':'scale(1)',touchAction:'manipulation'}}>
          {flipped?(<><span style={{opacity:0.6,fontSize:'10px'}}>{OPTION_LABELS[i]}</span><div style={{background:OPTION_COLORS[i],color:'white',borderRadius:'4px',width:isTablet?'18px':'20px',height:isTablet?'18px':'20px',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'11px',fontWeight:700,flexShrink:0}}>{OPTION_LABELS[i]}</div></>):(<><div style={{background:OPTION_COLORS[i],color:'white',borderRadius:'4px',width:isTablet?'18px':'20px',height:isTablet?'18px':'20px',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'11px',fontWeight:700,flexShrink:0}}>{OPTION_LABELS[i]}</div><span style={{opacity:0.6,fontSize:'10px'}}>{OPTION_LABELS[i]}</span></>)}
        </button>
      ))}
      <div style={{textAlign:'center',fontSize:'11px',fontFamily:'Rajdhani',fontWeight:600,marginTop:'2px',color:result==='correct'?'#00aa00':result==='wrong'?'#cc0000':selected>=0?'#888':color,letterSpacing:'0.5px'}}>
        {result==='correct'?'✓ BENAR! +1 POIN':result==='wrong'?'✗ SALAH!':selected>=0?'⏳ Menunggu...':`⚡ Tim ${team}`}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   LOGIN SCREEN
═══════════════════════════════════════════════ */
function LoginScreen({ teachers, onLogin, onAddTeacher }) {
  const [sel, setSel] = useState(null);
  const [pass, setPass] = useState('');
  const [err, setErr] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [newT, setNewT] = useState({name:'',subject:'',pass:'',color:'#16a085',icon:'📖'});

  const handleLogin = () => {
    if (!sel) { setErr('Pilih akun guru terlebih dahulu!'); return; }
    if (teachers[sel].pass !== pass) { setErr('Password salah!'); setPass(''); return; }
    onLogin(teachers[sel]);
  };

  const handleAdd = () => {
    if (!newT.name||!newT.subject||!newT.pass) { setErr('Isi semua field!'); return; }
    const id = newT.subject.toLowerCase().replace(/\s+/g,'_');
    onAddTeacher({...newT, id, q:[], cfg:{time:15,win:7}});
    setShowAdd(false);
    setNewT({name:'',subject:'',pass:'',color:'#16a085',icon:'📖'});
  };

  const iconOptions = ['📚','🔢','🔬','🌍','🌐','🎨','🎵','⚽','🏛️','💡','🧪','📐'];
  const colorOptions = ['#16a085','#2980b9','#8e44ad','#d35400','#c0392b','#27ae60','#2471a3','#7f8c8d'];

  return (
    <div style={{position:'fixed',inset:0,background:'linear-gradient(135deg,#0d0500 0%,#1a0900 50%,#0d0500 100%)',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'Rajdhani',overflow:'auto',zIndex:1000}}>
      {['top','bottom'].map(p=>(
        <div key={p} style={{position:'absolute',[p]:0,left:0,right:0,height:'5px',background:'linear-gradient(90deg,#8b5e00,#ffd700,#ff6600,#ffd700,#8b5e00)'}}/>
      ))}
      <div style={{position:'absolute',inset:0,backgroundImage:'radial-gradient(ellipse at 20% 50%,rgba(192,57,43,0.12) 0%,transparent 50%),radial-gradient(ellipse at 80% 50%,rgba(36,113,163,0.12) 0%,transparent 50%)'}}/>
      <div style={{maxWidth:'700px',width:'94%',zIndex:1,padding:'8px 0',maxHeight:'96vh',overflowY:'auto'}}>
        {/* Title */}
        <div style={{textAlign:'center',marginBottom:'20px',animation:'floatIn 0.6s ease'}}>
          <div style={{fontSize:'11px',color:'#c8a45a',letterSpacing:'5px',fontWeight:600,marginBottom:'6px'}}>MEDIA PEMBELAJARAN INTERAKTIF</div>
          <div style={{fontFamily:'Rajdhani',fontWeight:900,fontSize:'clamp(36px,8vw,60px)',lineHeight:1,background:'linear-gradient(180deg,#ffd700 0%,#ff8c00 50%,#ffd700 100%)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text',animation:'pulseGold 3s ease infinite',letterSpacing:'2px'}}>TARIK TAMBANG</div>
          <div style={{fontSize:'13px',color:'#c8a45a',fontWeight:600,letterSpacing:'3px',marginTop:'4px'}}>Teka-Teki Pembelajaran</div>
        </div>

        {/* Teacher Cards */}
        <div style={{background:'rgba(255,215,0,0.04)',border:'1px solid rgba(255,215,0,0.15)',borderRadius:'16px',padding:'18px',marginBottom:'14px',animation:'slideUp 0.5s ease 0.1s both'}}>
          <div style={{fontSize:'11px',color:'#c8a45a',letterSpacing:'3px',fontWeight:700,marginBottom:'14px',textAlign:'center'}}>PILIH AKUN GURU</div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(118px,1fr))',gap:'10px'}}>
            {Object.values(teachers).map(t=>(
              <button key={t.id} onClick={()=>{setSel(t.id);setErr('');setPass('');}}
                style={{background:sel===t.id?`${t.color}28`:'rgba(255,255,255,0.03)',border:`2px solid ${sel===t.id?t.color:'rgba(255,255,255,0.08)'}`,borderRadius:'12px',padding:'12px 6px',cursor:'pointer',display:'flex',flexDirection:'column',alignItems:'center',gap:'6px',transition:'all 0.2s',boxShadow:sel===t.id?`0 0 18px ${t.color}44`:'none',transform:sel===t.id?'scale(1.06)':'scale(1)'}}>
                <span style={{fontSize:'28px'}}>{t.icon}</span>
                <div style={{fontFamily:'Rajdhani',fontWeight:700,fontSize:'12px',color:sel===t.id?t.color:'#bbb',letterSpacing:'0.5px',textAlign:'center',lineHeight:1.2}}>{t.subject}</div>
              </button>
            ))}
            <button onClick={()=>setShowAdd(true)}
              style={{background:'rgba(255,215,0,0.04)',border:'2px dashed rgba(255,215,0,0.25)',borderRadius:'12px',padding:'12px 6px',cursor:'pointer',display:'flex',flexDirection:'column',alignItems:'center',gap:'6px',transition:'all 0.2s'}}>
              <span style={{fontSize:'28px',opacity:0.7}}>➕</span>
              <div style={{fontFamily:'Rajdhani',fontWeight:700,fontSize:'12px',color:'rgba(200,164,90,0.6)'}}>Tambah Guru</div>
            </button>
          </div>
        </div>

        {/* Password */}
        {sel && (
          <div style={{background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.09)',borderRadius:'12px',padding:'16px',marginBottom:'10px',animation:'floatIn 0.3s ease'}}>
            <div style={{fontSize:'11px',color:'#c8a45a',fontWeight:700,letterSpacing:'2px',marginBottom:'10px'}}>
              PASSWORD — <span style={{color:teachers[sel]?.color}}>{teachers[sel]?.name?.toUpperCase()}</span>
            </div>
            <div style={{display:'flex',gap:'8px'}}>
              <input type="password" value={pass} onChange={e=>{setPass(e.target.value);setErr('');}}
                onKeyDown={e=>e.key==='Enter'&&handleLogin()}
                placeholder="Masukkan password..."
                style={{flex:1,background:'rgba(255,255,255,0.06)',border:`1px solid ${err?'#ff4444':'rgba(255,255,255,0.18)'}`,borderRadius:'8px',padding:'10px 14px',color:'white',fontFamily:'Rajdhani',fontSize:'15px',outline:'none'}}/>
              <button onClick={handleLogin}
                style={{background:`linear-gradient(135deg,${teachers[sel]?.color||'#8b5e00'},${teachers[sel]?.color||'#8b5e00'}aa)`,border:`2px solid ${teachers[sel]?.color||'#ffd700'}`,borderRadius:'8px',padding:'10px 22px',color:'white',fontFamily:'Rajdhani',fontWeight:700,fontSize:'15px',cursor:'pointer',letterSpacing:'1px',whiteSpace:'nowrap'}}>
                MASUK
              </button>
            </div>
            {err&&<div style={{color:'#ff6666',fontSize:'12px',marginTop:'6px',fontWeight:600}}>⚠️ {err}</div>}
            <div style={{color:'rgba(200,164,90,0.45)',fontSize:'11px',marginTop:'6px'}}>
              💡 Password default: singkatan mapel + "123" (contoh: bj123, math123, ipa123)
            </div>
          </div>
        )}
        {!sel&&err&&<div style={{color:'#ff6666',fontSize:'12px',textAlign:'center',marginBottom:'8px',fontWeight:600}}>⚠️ {err}</div>}
      </div>

      {/* Add Teacher Modal */}
      {showAdd&&(
        <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.85)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:2000}}>
          <div style={{background:'linear-gradient(135deg,#1a0a00,#2d1500)',border:'2px solid rgba(255,215,0,0.3)',borderRadius:'16px',padding:'24px',width:'90%',maxWidth:'420px',animation:'floatIn 0.3s ease'}}>
            <div style={{fontFamily:'Rajdhani',fontWeight:700,color:'#ffd700',fontSize:'18px',marginBottom:'16px',letterSpacing:'2px'}}>➕ TAMBAH GURU BARU</div>
            {[
              {label:'Nama Guru',key:'name',placeholder:'cth: Guru Seni Budaya'},
              {label:'Mata Pelajaran',key:'subject',placeholder:'cth: Seni Budaya'},
              {label:'Password',key:'pass',placeholder:'Buat password login'},
            ].map(f=>(
              <div key={f.key} style={{marginBottom:'10px'}}>
                <div style={{fontSize:'11px',color:'#c8a45a',letterSpacing:'2px',fontWeight:700,marginBottom:'4px'}}>{f.label}</div>
                <input type={f.key==='pass'?'password':'text'} value={newT[f.key]} placeholder={f.placeholder}
                  onChange={e=>setNewT(p=>({...p,[f.key]:e.target.value}))}
                  style={{width:'100%',background:'rgba(255,255,255,0.07)',border:'1px solid rgba(255,255,255,0.18)',borderRadius:'8px',padding:'8px 12px',color:'white',fontFamily:'Rajdhani',fontSize:'14px',outline:'none'}}/>
              </div>
            ))}
            <div style={{marginBottom:'10px'}}>
              <div style={{fontSize:'11px',color:'#c8a45a',letterSpacing:'2px',fontWeight:700,marginBottom:'6px'}}>IKON</div>
              <div style={{display:'flex',flexWrap:'wrap',gap:'6px'}}>
                {iconOptions.map(ic=>(
                  <button key={ic} onClick={()=>setNewT(p=>({...p,icon:ic}))}
                    style={{fontSize:'22px',padding:'4px 8px',background:newT.icon===ic?'rgba(255,215,0,0.2)':'rgba(255,255,255,0.05)',border:`1.5px solid ${newT.icon===ic?'#ffd700':'rgba(255,255,255,0.1)'}`,borderRadius:'8px',cursor:'pointer'}}>
                    {ic}
                  </button>
                ))}
              </div>
            </div>
            <div style={{marginBottom:'16px'}}>
              <div style={{fontSize:'11px',color:'#c8a45a',letterSpacing:'2px',fontWeight:700,marginBottom:'6px'}}>WARNA TEMA</div>
              <div style={{display:'flex',gap:'6px',flexWrap:'wrap'}}>
                {colorOptions.map(c=>(
                  <button key={c} onClick={()=>setNewT(p=>({...p,color:c}))}
                    style={{width:'28px',height:'28px',borderRadius:'50%',background:c,border:`2px solid ${newT.color===c?'#ffd700':'rgba(255,255,255,0.2)'}`,cursor:'pointer',transform:newT.color===c?'scale(1.2)':'scale(1)',transition:'all 0.15s'}}/>
                ))}
              </div>
            </div>
            {err&&<div style={{color:'#ff6666',fontSize:'12px',marginBottom:'10px',fontWeight:600}}>⚠️ {err}</div>}
            <div style={{display:'flex',gap:'10px'}}>
              <button onClick={handleAdd} style={{flex:1,background:'linear-gradient(135deg,#16a085,#1abc9c)',border:'2px solid #1abc9c',borderRadius:'8px',padding:'10px',color:'white',fontFamily:'Rajdhani',fontWeight:700,fontSize:'14px',cursor:'pointer',letterSpacing:'1px'}}>SIMPAN</button>
              <button onClick={()=>{setShowAdd(false);setErr('');}} style={{flex:1,background:'rgba(255,255,255,0.06)',border:'1px solid rgba(255,255,255,0.15)',borderRadius:'8px',padding:'10px',color:'#aaa',fontFamily:'Rajdhani',fontWeight:700,fontSize:'14px',cursor:'pointer'}}>BATAL</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════
   TEACHER DASHBOARD
═══════════════════════════════════════════════ */
function TeacherDashboard({ teacher, onUpdate, onStartGame, onLogout }) {
  const [tab, setTab] = useState('soal'); // soal | settings
  const [editQ, setEditQ] = useState(null); // null | 'new' | question object
  const [form, setForm] = useState({type:'',typeDesc:'',soal:'',options:['','','',''],answer:0,explanation:''});
  const [searchQ, setSearchQ] = useState('');
  const [saved, setSaved] = useState(false);

  const openNew = () => {
    setForm({type:teacher.subject,typeDesc:'',soal:'',options:['','','',''],answer:0,explanation:''});
    setEditQ('new');
  };
  const openEdit = (q) => {
    setForm({...q});
    setEditQ(q);
  };
  const saveQ = () => {
    if(!form.soal.trim()||form.options.some(o=>!o.trim())) return;
    let newQ;
    if(editQ==='new'){
      newQ=[...teacher.q,{...form,id:Date.now()}];
    } else {
      newQ=teacher.q.map(q=>q.id===editQ.id?{...form,id:editQ.id}:q);
    }
    onUpdate({...teacher,q:newQ});
    setEditQ(null);
    setSaved(true); setTimeout(()=>setSaved(false),2000);
  };
  const delQ = (id) => {
    if(!window.confirm('Hapus soal ini?')) return;
    onUpdate({...teacher,q:teacher.q.filter(q=>q.id!==id)});
  };
  const saveCfg = (cfg) => {
    onUpdate({...teacher,cfg});
    setSaved(true); setTimeout(()=>setSaved(false),2000);
  };

  const filtered = teacher.q.filter(q=>q.soal.toLowerCase().includes(searchQ.toLowerCase())||q.type.toLowerCase().includes(searchQ.toLowerCase()));

  return (
    <div style={{position:'fixed',inset:0,background:'linear-gradient(135deg,#0d0500,#1a0900)',display:'flex',flexDirection:'column',fontFamily:'Rajdhani',zIndex:1000}}>
      {['top','bottom'].map(p=>(
        <div key={p} style={{position:'absolute',[p]:0,left:0,right:0,height:'4px',background:'linear-gradient(90deg,#8b5e00,#ffd700,#ff6600,#ffd700,#8b5e00)',zIndex:1}}/>
      ))}

      {/* Header */}
      <div style={{background:`linear-gradient(135deg,${teacher.color}33,${teacher.color}11)`,border:`0 0 2px 0 solid ${teacher.color}`,borderBottom:`2px solid ${teacher.color}44`,padding:'12px 16px',display:'flex',alignItems:'center',justifyContent:'space-between',flexShrink:0}}>
        <div style={{display:'flex',alignItems:'center',gap:'12px'}}>
          <span style={{fontSize:'32px'}}>{teacher.icon}</span>
          <div>
            <div style={{fontFamily:'Rajdhani',fontWeight:700,color:'#ffd700',fontSize:'18px',letterSpacing:'1px'}}>{teacher.name}</div>
            <div style={{fontSize:'12px',color:teacher.color,fontWeight:600,letterSpacing:'2px'}}>{teacher.subject.toUpperCase()} · {teacher.q.length} SOAL</div>
          </div>
        </div>
        <div style={{display:'flex',gap:'8px',alignItems:'center'}}>
          {saved&&<span style={{color:'#2ecc71',fontSize:'13px',fontWeight:700,animation:'floatIn 0.3s ease'}}>✓ Tersimpan!</span>}
          <button onClick={onStartGame}
            style={{background:`linear-gradient(135deg,${teacher.color},${teacher.color}aa)`,border:`2px solid ${teacher.color}`,borderRadius:'10px',padding:'8px 18px',color:'white',fontFamily:'Rajdhani',fontWeight:700,fontSize:'14px',cursor:'pointer',letterSpacing:'1px',boxShadow:`0 0 15px ${teacher.color}44`}}>
            ▶ MULAI GAME
          </button>
          <button onClick={onLogout}
            style={{background:'rgba(255,255,255,0.06)',border:'1px solid rgba(255,255,255,0.15)',borderRadius:'8px',padding:'8px 12px',color:'#aaa',fontFamily:'Rajdhani',fontWeight:700,fontSize:'13px',cursor:'pointer'}}>
            ⏎ Logout
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div style={{display:'flex',borderBottom:'1px solid rgba(255,215,0,0.15)',flexShrink:0}}>
        {[{key:'soal',label:'📝 Kelola Soal'},{key:'settings',label:'⚙️ Pengaturan'}].map(t=>(
          <button key={t.key} onClick={()=>setTab(t.key)}
            style={{padding:'10px 20px',background:tab===t.key?`${teacher.color}22`:'transparent',border:'none',borderBottom:`3px solid ${tab===t.key?teacher.color:'transparent'}`,color:tab===t.key?teacher.color:'#888',fontFamily:'Rajdhani',fontWeight:700,fontSize:'14px',cursor:'pointer',letterSpacing:'1px',transition:'all 0.2s'}}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{flex:1,overflow:'auto',padding:'16px'}}>
        {tab==='soal' && (
          <>
            {/* Search + Add */}
            <div style={{display:'flex',gap:'10px',marginBottom:'14px'}}>
              <input value={searchQ} onChange={e=>setSearchQ(e.target.value)}
                placeholder="🔍 Cari soal..."
                style={{flex:1,background:'rgba(255,255,255,0.06)',border:'1px solid rgba(255,255,255,0.15)',borderRadius:'8px',padding:'8px 12px',color:'white',fontFamily:'Rajdhani',fontSize:'14px',outline:'none'}}/>
              <button onClick={openNew}
                style={{background:`linear-gradient(135deg,#27ae60,#2ecc71)`,border:'2px solid #2ecc71',borderRadius:'8px',padding:'8px 16px',color:'white',fontFamily:'Rajdhani',fontWeight:700,fontSize:'14px',cursor:'pointer',whiteSpace:'nowrap'}}>
                + Tambah Soal
              </button>
            </div>
            {filtered.length===0&&(
              <div style={{textAlign:'center',color:'rgba(200,164,90,0.5)',padding:'40px',fontSize:'15px'}}>
                {teacher.q.length===0?'Belum ada soal. Klik "+ Tambah Soal" untuk mulai!':'Soal tidak ditemukan.'}
              </div>
            )}
            <div style={{display:'flex',flexDirection:'column',gap:'8px'}}>
              {filtered.map((q,i)=>(
                <div key={q.id} style={{background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.09)',borderRadius:'10px',padding:'12px 14px',display:'flex',gap:'12px',alignItems:'flex-start',transition:'all 0.2s'}}>
                  <div style={{background:`${teacher.color}33`,border:`1px solid ${teacher.color}55`,borderRadius:'6px',padding:'4px 8px',fontFamily:'Courier New',fontSize:'14px',fontWeight:700,color:teacher.color,flexShrink:0,minWidth:'32px',textAlign:'center'}}>
                    {i+1}
                  </div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontSize:'11px',color:teacher.color,fontWeight:700,letterSpacing:'1px',marginBottom:'3px'}}>{q.type} ({q.typeDesc})</div>
                    <div style={{fontFamily:'Rajdhani',fontWeight:700,fontSize:'14px',color:'#ddd',marginBottom:'6px',lineHeight:1.3}}>{q.soal}</div>
                    <div style={{display:'flex',flexWrap:'wrap',gap:'5px'}}>
                      {q.options.map((opt,oi)=>(
                        <span key={oi} style={{background:oi===q.answer?'rgba(46,204,113,0.2)':'rgba(255,255,255,0.06)',border:`1px solid ${oi===q.answer?'#2ecc71':'rgba(255,255,255,0.12)'}`,borderRadius:'5px',padding:'2px 8px',fontSize:'12px',color:oi===q.answer?'#2ecc71':'#999',fontWeight:oi===q.answer?700:400}}>
                          {OL[oi]}. {opt}{oi===q.answer?' ✓':''}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div style={{display:'flex',gap:'6px',flexShrink:0}}>
                    <button onClick={()=>openEdit(q)} style={{background:'rgba(52,152,219,0.2)',border:'1px solid #3498db44',borderRadius:'6px',padding:'5px 10px',color:'#3498db',fontFamily:'Rajdhani',fontWeight:700,fontSize:'12px',cursor:'pointer'}}>✏️ Edit</button>
                    <button onClick={()=>delQ(q.id)} style={{background:'rgba(192,57,43,0.2)',border:'1px solid #c0392b44',borderRadius:'6px',padding:'5px 10px',color:'#e74c3c',fontFamily:'Rajdhani',fontWeight:700,fontSize:'12px',cursor:'pointer'}}>🗑️</button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {tab==='settings' && (
          <div style={{maxWidth:'500px'}}>
            <div style={{background:'rgba(255,215,0,0.05)',border:'1px solid rgba(255,215,0,0.15)',borderRadius:'14px',padding:'20px',marginBottom:'14px'}}>
              <div style={{fontFamily:'Rajdhani',fontWeight:700,color:'#ffd700',fontSize:'16px',marginBottom:'16px',letterSpacing:'2px'}}>⏱️ WAKTU PER SOAL</div>
              <div style={{marginBottom:'12px'}}>
                <div style={{fontSize:'12px',color:'#c8a45a',marginBottom:'8px',fontWeight:700}}>Durasi (detik): <span style={{color:'#ffd700',fontSize:'16px'}}>{teacher.cfg.time}s</span></div>
                <input type="range" min="5" max="60" step="5" value={teacher.cfg.time}
                  onChange={e=>saveCfg({...teacher.cfg,time:parseInt(e.target.value)})}
                  style={{width:'100%',accentColor:teacher.color}}/>
                <div style={{display:'flex',justifyContent:'space-between',fontSize:'11px',color:'#888',marginTop:'3px'}}>
                  <span>5s</span><span>30s</span><span>60s</span>
                </div>
              </div>
            </div>
            <div style={{background:'rgba(255,215,0,0.05)',border:'1px solid rgba(255,215,0,0.15)',borderRadius:'14px',padding:'20px',marginBottom:'14px'}}>
              <div style={{fontFamily:'Rajdhani',fontWeight:700,color:'#ffd700',fontSize:'16px',marginBottom:'16px',letterSpacing:'2px'}}>🏆 TARGET SKOR MENANG</div>
              <div>
                <div style={{fontSize:'12px',color:'#c8a45a',marginBottom:'8px',fontWeight:700}}>Poin target: <span style={{color:'#ffd700',fontSize:'16px'}}>{teacher.cfg.win} poin</span></div>
                <input type="range" min="3" max="15" step="1" value={teacher.cfg.win}
                  onChange={e=>saveCfg({...teacher.cfg,win:parseInt(e.target.value)})}
                  style={{width:'100%',accentColor:teacher.color}}/>
                <div style={{display:'flex',justifyContent:'space-between',fontSize:'11px',color:'#888',marginTop:'3px'}}>
                  <span>3</span><span>7</span><span>15</span>
                </div>
              </div>
            </div>
            <div style={{background:'rgba(255,215,0,0.05)',border:'1px solid rgba(255,215,0,0.15)',borderRadius:'14px',padding:'20px'}}>
              <div style={{fontFamily:'Rajdhani',fontWeight:700,color:'#ffd700',fontSize:'16px',marginBottom:'12px',letterSpacing:'2px'}}>📊 INFO AKUN</div>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'8px'}}>
                {[
                  {label:'Mata Pelajaran',val:teacher.subject},
                  {label:'Total Soal',val:`${teacher.q.length} soal`},
                  {label:'Waktu/Soal',val:`${teacher.cfg.time} detik`},
                  {label:'Target Menang',val:`${teacher.cfg.win} poin`},
                ].map(({label,val})=>(
                  <div key={label} style={{background:'rgba(255,255,255,0.04)',borderRadius:'8px',padding:'8px 12px'}}>
                    <div style={{fontSize:'10px',color:'#888',letterSpacing:'1px'}}>{label}</div>
                    <div style={{fontFamily:'Rajdhani',fontWeight:700,color:'#ddd',fontSize:'15px'}}>{val}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Add/Edit Question Modal */}
      {editQ!==null&&(
        <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.88)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:2000,padding:'16px'}}>
          <div style={{background:'linear-gradient(135deg,#1a0a00,#2d1500)',border:'2px solid rgba(255,215,0,0.25)',borderRadius:'16px',padding:'22px',width:'100%',maxWidth:'560px',maxHeight:'90vh',overflowY:'auto',animation:'floatIn 0.3s ease'}}>
            <div style={{fontFamily:'Rajdhani',fontWeight:900,color:'#ffd700',fontSize:'17px',marginBottom:'16px',letterSpacing:'2px'}}>
              {editQ==='new'?'➕ TAMBAH SOAL BARU':'✏️ EDIT SOAL'}
            </div>
            {[
              {label:'Tipe Soal',key:'type',placeholder:'cth: CANGKRIMAN WANCANAN'},
              {label:'Keterangan Tipe',key:'typeDesc',placeholder:'cth: Singkatan'},
              {label:'Pertanyaan / Soal',key:'soal',placeholder:'Tulis soal di sini...'},
            ].map(f=>(
              <div key={f.key} style={{marginBottom:'10px'}}>
                <div style={{fontSize:'11px',color:'#c8a45a',letterSpacing:'2px',fontWeight:700,marginBottom:'4px'}}>{f.label}</div>
                <input value={form[f.key]} onChange={e=>setForm(p=>({...p,[f.key]:e.target.value}))}
                  placeholder={f.placeholder}
                  style={{width:'100%',background:'rgba(255,255,255,0.06)',border:`1px solid rgba(255,255,255,0.16)`,borderRadius:'8px',padding:'8px 12px',color:'white',fontFamily:'Rajdhani',fontSize:'14px',outline:'none'}}/>
              </div>
            ))}
            <div style={{marginBottom:'10px'}}>
              <div style={{fontSize:'11px',color:'#c8a45a',letterSpacing:'2px',fontWeight:700,marginBottom:'6px'}}>PILIHAN JAWABAN (klik A/B/C/D untuk pilih yang benar)</div>
              {form.options.map((opt,i)=>(
                <div key={i} style={{display:'flex',gap:'8px',marginBottom:'6px',alignItems:'center'}}>
                  <button onClick={()=>setForm(p=>({...p,answer:i}))}
                    style={{width:'32px',height:'32px',flexShrink:0,background:form.answer===i?OC[i]:`${OC[i]}33`,border:`2px solid ${OC[i]}`,borderRadius:'7px',color:'white',fontWeight:700,fontSize:'13px',cursor:'pointer'}}>
                    {OL[i]}
                  </button>
                  <input value={opt} onChange={e=>{const o=[...form.options];o[i]=e.target.value;setForm(p=>({...p,options:o}));}}
                    placeholder={`Pilihan ${OL[i]}...`}
                    style={{flex:1,background:form.answer===i?`${OC[i]}18`:'rgba(255,255,255,0.06)',border:`1px solid ${form.answer===i?OC[i]:'rgba(255,255,255,0.14)'}`,borderRadius:'7px',padding:'7px 12px',color:'white',fontFamily:'Rajdhani',fontSize:'13px',outline:'none'}}/>
                </div>
              ))}
            </div>
            <div style={{marginBottom:'14px'}}>
              <div style={{fontSize:'11px',color:'#c8a45a',letterSpacing:'2px',fontWeight:700,marginBottom:'4px'}}>PENJELASAN JAWABAN (tampil setelah soal dijawab)</div>
              <textarea value={form.explanation} onChange={e=>setForm(p=>({...p,explanation:e.target.value}))}
                placeholder="Jelaskan mengapa jawaban tersebut benar..."
                rows={3}
                style={{width:'100%',background:'rgba(255,255,255,0.06)',border:'1px solid rgba(255,255,255,0.14)',borderRadius:'8px',padding:'8px 12px',color:'white',fontFamily:'Rajdhani',fontSize:'13px',outline:'none',resize:'vertical'}}/>
            </div>
            <div style={{display:'flex',gap:'10px'}}>
              <button onClick={saveQ}
                style={{flex:1,background:`linear-gradient(135deg,${teacher.color},${teacher.color}aa)`,border:`2px solid ${teacher.color}`,borderRadius:'9px',padding:'10px',color:'white',fontFamily:'Rajdhani',fontWeight:700,fontSize:'14px',cursor:'pointer',letterSpacing:'1px'}}>
                💾 SIMPAN SOAL
              </button>
              <button onClick={()=>setEditQ(null)}
                style={{flex:1,background:'rgba(255,255,255,0.06)',border:'1px solid rgba(255,255,255,0.14)',borderRadius:'9px',padding:'10px',color:'#aaa',fontFamily:'Rajdhani',fontWeight:700,fontSize:'14px',cursor:'pointer'}}>
                BATAL
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════
   START SCREEN (enhanced, shows subject)
═══════════════════════════════════════════════ */
function StartScreen({ teacher, onStart, onBack }) {
  const [nameA, setNameA] = useState('Tim Merah');
  const [nameB, setNameB] = useState('Tim Biru');
  const { isMobile, isSmallTablet, isTablet, isLarge } = useViewport();
  const compact = isMobile||isSmallTablet;

  return (
    <div style={{position:'fixed',inset:0,background:'linear-gradient(180deg,#0d0500 0%,#1a0900 50%,#0d0500 100%)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:1000,overflow:'hidden',fontFamily:'Rajdhani'}}>
      <div style={{position:'absolute',inset:0,backgroundImage:'radial-gradient(ellipse at 20% 50%,rgba(192,57,43,0.15) 0%,transparent 50%),radial-gradient(ellipse at 80% 50%,rgba(36,113,163,0.15) 0%,transparent 50%)'}}/>
      {['top','bottom'].map(pos=>(
        <div key={pos} style={{position:'absolute',[pos]:0,left:0,right:0,height:'6px',background:'linear-gradient(90deg,#8b5e00,#ffd700,#ff6600,#ffd700,#8b5e00)'}}/>
      ))}
      <div style={{maxWidth:isLarge?'800px':compact?'98%':'560px',width:'94%',display:'flex',flexDirection:'column',alignItems:'center',gap:compact?'12px':isLarge?'28px':'18px',animation:'floatIn 0.6s ease',position:'relative',zIndex:1,padding:compact?'8px 0':'0',overflowY:'auto',maxHeight:'96vh'}}>
        {/* Subject badge */}
        {teacher&&(
          <div style={{display:'flex',alignItems:'center',gap:'8px',background:`${teacher.color}22`,border:`1px solid ${teacher.color}55`,borderRadius:'20px',padding:'6px 16px'}}>
            <span style={{fontSize:'18px'}}>{teacher.icon}</span>
            <span style={{fontFamily:'Rajdhani',fontWeight:700,fontSize:'13px',color:teacher.color,letterSpacing:'2px'}}>{teacher.subject.toUpperCase()}</span>
            <span style={{fontSize:'12px',color:'rgba(255,255,255,0.4)'}}>· {teacher.q.length} soal</span>
          </div>
        )}
        {/* Title */}
        <div style={{textAlign:'center'}}>
          <div style={{fontSize:compact?'10px':isLarge?'16px':'13px',color:'#c8a45a',fontFamily:'Rajdhani',letterSpacing:compact?'3px':'6px',fontWeight:600,marginBottom:'6px'}}>MEDIA PEMBELAJARAN INTERAKTIF</div>
          <div style={{fontFamily:'Rajdhani',fontWeight:900,fontSize:compact?'34px':isTablet?'42px':isLarge?'72px':'52px',lineHeight:1,background:'linear-gradient(180deg,#ffd700 0%,#ff8c00 50%,#ffd700 100%)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text',animation:'pulseGold 3s ease infinite',letterSpacing:'2px',marginBottom:'6px'}}>TARIK TAMBANG</div>
          <div style={{fontSize:compact?'12px':isLarge?'20px':'15px',color:'#c8a45a',fontFamily:'Rajdhani',fontWeight:600,letterSpacing:'3px'}}>Teka-Teki Pembelajaran</div>
        </div>
        {/* Team names */}
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'10px',width:'100%'}}>
          {[{label:'TIM A (MERAH)',val:nameA,set:setNameA,color:'#c0392b',glow:'#ff4444',icon:'🦁'},{label:'TIM B (BIRU)',val:nameB,set:setNameB,color:'#2471a3',glow:'#4488ff',icon:'🦅'}].map(t=>(
            <div key={t.label} style={{background:`linear-gradient(135deg,${t.color}22,${t.color}11)`,border:`2px solid ${t.color}44`,borderRadius:'12px',padding:compact?'12px':isLarge?'20px':'14px',display:'flex',flexDirection:'column',gap:'8px'}}>
              <div style={{display:'flex',alignItems:'center',gap:'8px'}}>
                <span style={{fontSize:compact?'20px':isLarge?'32px':'24px'}}>{t.icon}</span>
                <div style={{fontFamily:'Rajdhani',fontWeight:700,fontSize:compact?'10px':isLarge?'15px':'12px',color:t.color,letterSpacing:'1px'}}>{t.label}</div>
              </div>
              <input value={t.val} onChange={e=>t.set(e.target.value)} maxLength={20}
                style={{background:'rgba(0,0,0,0.3)',border:`1.5px solid ${t.color}44`,borderRadius:'8px',padding:compact?'8px 10px':isLarge?'14px':isTablet?'10px':'12px',color:'white',fontFamily:'Rajdhani',fontWeight:700,fontSize:compact?'14px':isLarge?'20px':'16px',outline:'none',width:'100%',textAlign:'center',letterSpacing:'1px'}}/>
            </div>
          ))}
        </div>
        {/* Settings summary */}
        {teacher&&(
          <div style={{display:'flex',gap:'8px',background:'rgba(255,215,0,0.06)',border:'1px solid rgba(255,215,0,0.15)',borderRadius:'10px',padding:'8px 16px'}}>
            <span style={{fontSize:'12px',color:'#c8a45a',fontWeight:600}}>⏱ {teacher.cfg.time}s/soal</span>
            <span style={{color:'rgba(255,215,0,0.3)'}}>|</span>
            <span style={{fontSize:'12px',color:'#c8a45a',fontWeight:600}}>🏆 Target: {teacher.cfg.win} poin</span>
            <span style={{color:'rgba(255,215,0,0.3)'}}>|</span>
            <span style={{fontSize:'12px',color:'#c8a45a',fontWeight:600}}>📝 {teacher.q.length} soal</span>
          </div>
        )}
        {/* Start button */}
        <button onClick={()=>onStart(nameA,nameB)}
          disabled={teacher&&teacher.q.length===0}
          style={{background:teacher&&teacher.q.length===0?'rgba(255,255,255,0.1)':`linear-gradient(135deg,${teacher?.color||'#8b5e00'},${teacher?.color||'#8b5e00'}aa)`,border:`3px solid ${teacher&&teacher.q.length===0?'rgba(255,255,255,0.2)':teacher?.color||'#ffd700'}`,borderRadius:'14px',padding:compact?'14px 32px':isLarge?'20px 64px':'16px 48px',color:teacher&&teacher.q.length===0?'#666':'white',fontFamily:'Rajdhani',fontWeight:900,fontSize:compact?'18px':isLarge?'26px':'22px',letterSpacing:'3px',cursor:teacher&&teacher.q.length===0?'not-allowed':'pointer',boxShadow:teacher&&teacher.q.length>0?`0 0 30px ${teacher?.color||'#8b5e00'}66`:'none',transition:'all 0.2s',width:compact?'100%':'auto',minHeight:'52px',touchAction:'manipulation'}}>
          {teacher&&teacher.q.length===0?'⚠️ TAMBAH SOAL DULU':'▶  MULAI PERTANDINGAN'}
        </button>
        <button onClick={onBack}
          style={{background:'transparent',border:'none',color:'rgba(200,164,90,0.5)',fontFamily:'Rajdhani',fontWeight:600,fontSize:'13px',cursor:'pointer',letterSpacing:'1px'}}>
          ← Kembali ke Login
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   REVIEW SCREEN
═══════════════════════════════════════════════ */
function ReviewScreen({ gameLog, teamNames, teacher, onPlayAgain, onHome }) {
  const { isMobile } = useViewport();
  const totalA = gameLog.filter(l=>l.aCorrect).length;
  const totalB = gameLog.filter(l=>l.bCorrect).length;

  return (
    <div style={{position:'fixed',inset:0,background:'linear-gradient(135deg,#080300,#120800)',display:'flex',flexDirection:'column',fontFamily:'Rajdhani',zIndex:1000}}>
      {['top','bottom'].map(p=>(
        <div key={p} style={{position:'absolute',[p]:0,left:0,right:0,height:'4px',background:'linear-gradient(90deg,#8b5e00,#ffd700,#ff6600,#ffd700,#8b5e00)',zIndex:1}}/>
      ))}
      {/* Header */}
      <div style={{background:'linear-gradient(180deg,#2d1200,#1a0900)',borderBottom:'2px solid #8b5e00',padding:'12px 16px',flexShrink:0}}>
        <div style={{textAlign:'center',marginBottom:'8px'}}>
          <div style={{fontFamily:'Rajdhani',fontWeight:900,fontSize:'22px',color:'#ffd700',letterSpacing:'3px'}}>📋 REVIEW HASIL PERMAINAN</div>
          <div style={{fontSize:'12px',color:'#c8a45a',letterSpacing:'2px',marginTop:'2px'}}>{teacher?.subject?.toUpperCase()} · {gameLog.length} soal dijawab</div>
        </div>
        <div style={{display:'flex',justifyContent:'center',gap:'12px'}}>
          {[
            {label:`🦁 ${teamNames.A}`,correct:totalA,total:gameLog.length,color:'#c0392b'},
            {label:`🦅 ${teamNames.B}`,correct:totalB,total:gameLog.length,color:'#2471a3'},
          ].map(t=>(
            <div key={t.label} style={{background:`${t.color}22`,border:`1.5px solid ${t.color}44`,borderRadius:'10px',padding:'6px 14px',textAlign:'center'}}>
              <div style={{fontSize:'11px',color:t.color,fontWeight:700,letterSpacing:'1px'}}>{t.label}</div>
              <div style={{fontFamily:'Courier New',fontSize:'18px',fontWeight:900,color:'#fff'}}>
                {t.correct}<span style={{fontSize:'12px',color:'rgba(255,255,255,0.5)'}}>/{t.total}</span>
              </div>
              <div style={{fontSize:'10px',color:'rgba(255,255,255,0.5)'}}>
                {Math.round(t.correct/Math.max(t.total,1)*100)}% benar
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Questions list */}
      <div style={{flex:1,overflowY:'auto',padding:'12px 14px',display:'flex',flexDirection:'column',gap:'10px'}}>
        {gameLog.map((log,idx)=>{
          const q=log.q;
          return(
            <div key={idx} style={{background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:'12px',overflow:'hidden',animation:`slideUp 0.4s ease ${idx*0.05}s both`}}>
              {/* Question header */}
              <div style={{background:'rgba(255,215,0,0.06)',borderBottom:'1px solid rgba(255,215,0,0.1)',padding:'8px 12px',display:'flex',alignItems:'center',gap:'8px',justifyContent:'space-between'}}>
                <div style={{display:'flex',alignItems:'center',gap:'8px'}}>
                  <div style={{background:'rgba(255,215,0,0.15)',borderRadius:'6px',padding:'2px 8px',fontSize:'12px',color:'#ffd700',fontWeight:700}}>#{idx+1}</div>
                  <div style={{fontSize:'11px',color:'#c8a45a',fontWeight:600,letterSpacing:'1px'}}>{q.type} · {q.typeDesc}</div>
                </div>
                <div style={{display:'flex',gap:'6px'}}>
                  <span style={{fontSize:'11px',padding:'2px 8px',borderRadius:'5px',fontWeight:700,
                    background:log.aCorrect?'rgba(46,204,113,0.2)':'rgba(192,57,43,0.2)',
                    color:log.aCorrect?'#2ecc71':'#e74c3c',border:`1px solid ${log.aCorrect?'#2ecc71':'#e74c3c'}44`}}>
                    🦁 {log.aCorrect?'✓ Benar':'✗ Salah'}
                  </span>
                  <span style={{fontSize:'11px',padding:'2px 8px',borderRadius:'5px',fontWeight:700,
                    background:log.bCorrect?'rgba(46,204,113,0.2)':'rgba(36,113,163,0.2)',
                    color:log.bCorrect?'#2ecc71':'#3498db',border:`1px solid ${log.bCorrect?'#2ecc71':'#3498db'}44`}}>
                    🦅 {log.bCorrect?'✓ Benar':'✗ Salah'}
                  </span>
                </div>
              </div>
              {/* Question body */}
              <div style={{padding:'10px 12px'}}>
                <div style={{fontFamily:'Rajdhani',fontWeight:700,fontSize:isMobile?'14px':'16px',color:'#eee',marginBottom:'8px',lineHeight:1.3}}>{q.soal}</div>
                {/* Options */}
                <div style={{display:'grid',gridTemplateColumns:isMobile?'1fr 1fr':'repeat(4,1fr)',gap:'5px',marginBottom:'8px'}}>
                  {q.options.map((opt,oi)=>{
                    const isCorrect=oi===q.answer;
                    const pickedA=log.aIdx===oi;
                    const pickedB=log.bIdx===oi;
                    let bg='rgba(255,255,255,0.04)',border='rgba(255,255,255,0.1)';
                    if(isCorrect){bg='rgba(46,204,113,0.15)';border='#2ecc71';}
                    else if(pickedA||pickedB){bg='rgba(192,57,43,0.12)';border='rgba(192,57,43,0.4)';}
                    return(
                      <div key={oi} style={{background:bg,border:`1.5px solid ${border}`,borderRadius:'7px',padding:'5px 8px',display:'flex',alignItems:'center',gap:'5px'}}>
                        <div style={{background:OC[oi],color:'white',borderRadius:'4px',width:'18px',height:'18px',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'10px',fontWeight:700,flexShrink:0}}>{OL[oi]}</div>
                        <span style={{fontFamily:'Rajdhani',fontWeight:600,fontSize:'12px',color:isCorrect?'#2ecc71':'#bbb',flex:1,lineHeight:1.2}}>{opt}</span>
                        <div style={{display:'flex',gap:'2px',flexShrink:0}}>
                          {pickedA&&<span style={{fontSize:'11px'}}>{log.aCorrect&&pickedA?'🦁':'🦁'}</span>}
                          {pickedB&&<span style={{fontSize:'11px'}}>{log.bCorrect&&pickedB?'🦅':'🦅'}</span>}
                          {isCorrect&&<span style={{fontSize:'11px'}}>✅</span>}
                        </div>
                      </div>
                    );
                  })}
                </div>
                {/* Explanation */}
                {q.explanation&&(
                  <div style={{background:'rgba(46,204,113,0.08)',border:'1px solid rgba(46,204,113,0.2)',borderRadius:'7px',padding:'6px 10px',display:'flex',gap:'6px',alignItems:'flex-start'}}>
                    <span style={{flexShrink:0,fontSize:'13px'}}>📚</span>
                    <span style={{fontFamily:'Rajdhani',fontWeight:600,fontSize:'12px',color:'#a8d8b0',lineHeight:1.4}}>{q.explanation}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      {/* Footer buttons */}
      <div style={{padding:'12px 14px',display:'flex',gap:'10px',borderTop:'1px solid rgba(255,215,0,0.15)',flexShrink:0}}>
        <button onClick={onPlayAgain}
          style={{flex:1,background:`linear-gradient(135deg,${teacher?.color||'#8b5e00'},${teacher?.color||'#8b5e00'}aa)`,border:`2px solid ${teacher?.color||'#ffd700'}`,borderRadius:'10px',padding:'12px',color:'white',fontFamily:'Rajdhani',fontWeight:700,fontSize:'15px',cursor:'pointer',letterSpacing:'1px'}}>
          ▶ MAIN LAGI
        </button>
        <button onClick={onHome}
          style={{flex:1,background:'rgba(255,255,255,0.06)',border:'1px solid rgba(255,255,255,0.15)',borderRadius:'10px',padding:'12px',color:'#ccc',fontFamily:'Rajdhani',fontWeight:700,fontSize:'15px',cursor:'pointer',letterSpacing:'1px'}}>
          🏠 MENU UTAMA
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   VICTORY SCREEN (enhanced + review button)
═══════════════════════════════════════════════ */
function VictoryScreen({ winner, scoreA, scoreB, totalAnswered, teamNames, teacher, onRestart, onReview }) {
  const [show, setShow] = useState(false);
  const { isMobile, isSmallTablet, isLarge } = useViewport();
  const compact = isMobile||isSmallTablet;
  useEffect(()=>{ setTimeout(()=>setShow(true),100); },[]);
  const isA=winner==='A';
  const color=isA?'#c0392b':'#2471a3';
  const glow=isA?'#ff4444':'#4488ff';
  const icon=isA?'🦁':'🦅';
  const teamName=isA?teamNames.A:teamNames.B;

  return (
    <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.88)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:1000,backdropFilter:'blur(4px)'}}>
      {show&&Array.from({length:compact?16:28}).map((_,i)=>(
        <div key={i} style={{position:'absolute',left:`${Math.random()*100}%`,top:`${-Math.random()*20}%`,fontSize:`${12+Math.random()*14}px`,animation:`confettiFall ${1.5+Math.random()*2.5}s ease ${Math.random()*0.8}s forwards`,opacity:0,pointerEvents:'none'}}>
          {['🎉','✨','🌟','🎊','⭐','💫','🏆'][Math.floor(Math.random()*7)]}
        </div>
      ))}
      <div style={{background:'linear-gradient(135deg,#1a0a00,#2d1500)',border:`3px solid ${color}`,borderRadius:compact?'16px':'20px',padding:compact?'24px 18px':isLarge?'52px':'38px',maxWidth:compact?'96%':isLarge?'580px':'470px',width:compact?'96%':'90%',textAlign:'center',boxShadow:`0 0 60px ${glow}66,0 0 120px ${glow}22`,animation:show?'floatIn 0.5s ease forwards':'none',opacity:show?1:0,position:'relative',overflow:'hidden'}}>
        <div style={{position:'absolute',inset:0,background:`radial-gradient(ellipse at center,${glow}0e,transparent 70%)`,pointerEvents:'none'}}/>
        <div style={{fontSize:compact?'56px':isLarge?'96px':'80px',marginBottom:compact?'6px':'10px',animation:'victoryBounce 1s ease infinite',display:'block'}}>🏆</div>
        <div style={{fontSize:compact?'12px':isLarge?'18px':'15px',color:'#c8a45a',fontFamily:'Rajdhani',letterSpacing:'4px',fontWeight:600,marginBottom:'4px'}}>PEMENANG</div>
        <div style={{fontSize:compact?'34px':isLarge?'56px':'44px',marginBottom:'6px'}}>{icon}</div>
        <div style={{fontFamily:'Rajdhani',fontWeight:900,fontSize:compact?'22px':isLarge?'42px':'30px',color,textShadow:`0 0 20px ${glow}`,letterSpacing:'2px',marginBottom:compact?'14px':'18px'}}>{teamName}</div>
        <div style={{display:'flex',justifyContent:'center',gap:compact?'10px':'18px',marginBottom:compact?'14px':'20px'}}>
          {[{label:`🦁 ${teamNames.A}`,sc:scoreA,hi:isA},{label:`🦅 ${teamNames.B}`,sc:scoreB,hi:!isA}].map(({label,sc,hi})=>(
            <div key={label} style={{background:hi?`${color}33`:'rgba(255,255,255,0.05)',border:`2px solid ${hi?color:'rgba(255,255,255,0.1)'}`,borderRadius:'10px',padding:compact?'8px 14px':isLarge?'14px 28px':'12px 22px',boxShadow:hi?`0 0 18px ${glow}44`:'none'}}>
              <div style={{fontSize:compact?'10px':isLarge?'14px':'12px',color:'#aaa',fontFamily:'Rajdhani',letterSpacing:'1px'}}>{label}</div>
              <div style={{fontSize:compact?'30px':isLarge?'52px':'38px',fontWeight:900,fontFamily:'Courier New',color:hi?'#fff':'#888',textShadow:hi?`0 0 10px ${glow}`:'none'}}>{sc}</div>
            </div>
          ))}
        </div>
        <div style={{fontSize:compact?'11px':isLarge?'15px':'13px',color:'#c8a45a',fontFamily:'Rajdhani',marginBottom:compact?'16px':'24px',opacity:0.8}}>
          {totalAnswered} soal terjawab · {teacher?.subject||''}
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:'8px'}}>
          <button onClick={onReview}
            style={{background:`linear-gradient(135deg,#16a085,#1abc9c)`,border:'2px solid #1abc9c',borderRadius:'11px',padding:compact?'11px':'14px 32px',color:'white',fontFamily:'Rajdhani',fontWeight:700,fontSize:compact?'14px':isLarge?'20px':'17px',letterSpacing:'2px',cursor:'pointer',boxShadow:'0 0 18px rgba(26,188,156,0.4)',width:'100%',touchAction:'manipulation'}}>
            📋 LIHAT REVIEW JAWABAN
          </button>
          <button onClick={onRestart}
            style={{background:`linear-gradient(135deg,${color},${color}aa)`,border:`2px solid ${glow}`,borderRadius:'11px',padding:compact?'11px':'14px 32px',color:'white',fontFamily:'Rajdhani',fontWeight:700,fontSize:compact?'14px':isLarge?'20px':'17px',letterSpacing:'2px',cursor:'pointer',width:'100%',touchAction:'manipulation'}}>
            🔄 MAIN LAGI
          </button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   MAIN APP
═══════════════════════════════════════════════ */
export default function App() {
  useStyles();
  const { isMobile, isSmallTablet, isTouch } = useViewport();
  const compact = isMobile||isSmallTablet;

  // ── Persistent teacher data ──
  const [teachers, setTeachers] = useState(INIT_TEACHERS);
  const [teachersLoaded, setTeachersLoaded] = useState(false);
  useEffect(()=>{
    (async()=>{
      try{
        const r=await window.storage.get('tt-teachers-v3');
        if(r?.value) setTeachers(JSON.parse(r.value));
      }catch(e){}
      setTeachersLoaded(true);
    })();
  },[]);
  useEffect(()=>{
    if(!teachersLoaded) return;
    (async()=>{
      try{ await window.storage.set('tt-teachers-v3',JSON.stringify(teachers)); }catch(e){}
    })();
  },[teachers,teachersLoaded]);

  // ── Screen routing ──
  const [screen, setScreen] = useState('login'); // login|dashboard|start|playing|review
  const [currentTeacher, setCurrentTeacher] = useState(null);

  // ── Game state ──
  const [teamNames, setTeamNames] = useState({A:'Tim Merah',B:'Tim Biru'});
  const [scoreA, setScoreA] = useState(0);
  const [scoreB, setScoreB] = useState(0);
  const [questions, setQuestions] = useState([]);
  const [qIndex, setQIndex] = useState(0);
  const [answerA, setAnswerA] = useState(-1);
  const [answerB, setAnswerB] = useState(-1);
  const [resultA, setResultA] = useState(null);
  const [resultB, setResultB] = useState(null);
  const [isRevealing, setIsRevealing] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);
  const [ropePosition, setRopePosition] = useState(0);
  const [animState, setAnimState] = useState({A:'idle',B:'idle'});
  const [winner, setWinner] = useState(null);
  const [totalAnswered, setTotalAnswered] = useState(0);
  const [gameLog, setGameLog] = useState([]);
  const [musicOn, setMusicOn] = useState(true);

  const timerRef = useRef(null);
  const revealRef = useRef(null);
  const music = useBgMusic();
  const currentQuestion = questions[qIndex]||null;

  // ── Music control ──
  useEffect(()=>{
    if(screen==='playing'&&musicOn) music.startMusic();
    else music.stopMusic();
    return()=>{ if(screen==='playing') music.stopMusic(); };
  },[screen,musicOn]);

  const toggleMusic = () => {
    setMusicOn(m=>{
      const next=!m;
      if(next&&screen==='playing') music.startMusic();
      else music.stopMusic();
      return next;
    });
  };

  // ── Keyboard handler for Team A ──
  const handleKeyDown = useCallback((e)=>{
    if(screen!=='playing'||isRevealing) return;
    const km={'1':0,'2':1,'3':2,'4':3};
    if(km[e.key]!==undefined&&answerA===-1) handleAnswerA(km[e.key]);
  },[screen,isRevealing,answerA]);
  useEffect(()=>{
    window.addEventListener('keydown',handleKeyDown);
    return()=>window.removeEventListener('keydown',handleKeyDown);
  },[handleKeyDown]);

  // ── Timer ──
  useEffect(()=>{
    if(screen!=='playing'||isRevealing) return;
    timerRef.current=setInterval(()=>{
      setTimeLeft(t=>{
        if(t<=1){ clearInterval(timerRef.current); triggerReveal(answerA,answerB,true); return 0; }
        return t-1;
      });
    },1000);
    return()=>clearInterval(timerRef.current);
  },[screen,isRevealing,qIndex]);

  useEffect(()=>{
    if(screen!=='playing'||isRevealing) return;
    if(answerA>=0&&answerB>=0){ clearInterval(timerRef.current); triggerReveal(answerA,answerB,false); }
  },[answerA,answerB]);

  function startGame(nA,nB) {
    if(!currentTeacher||currentTeacher.q.length===0) return;
    setTeamNames({A:nA,B:nB});
    const shuffled=shuf(currentTeacher.q);
    setQuestions(shuffled); setQIndex(0);
    setScoreA(0); setScoreB(0); setRopePosition(0);
    setAnimState({A:'idle',B:'idle'});
    setAnswerA(-1); setAnswerB(-1);
    setResultA(null); setResultB(null);
    setIsRevealing(false); setWinner(null);
    setTotalAnswered(0); setGameLog([]);
    setTimeLeft(currentTeacher.cfg.time||15);
    setScreen('playing');
  }

  function triggerReveal(selA,selB) {
    if(!currentQuestion) return;
    setIsRevealing(true);
    const ci=currentQuestion.answer;
    const aC=selA>=0&&selA===ci;
    const bC=selB>=0&&selB===ci;
    setResultA(selA>=0?(aC?'correct':'wrong'):'wrong');
    setResultB(selB>=0?(bC?'correct':'wrong'):'wrong');
    // Log for review
    setGameLog(prev=>[...prev,{q:currentQuestion,aIdx:selA,bIdx:selB,aCorrect:aC,bCorrect:bC}]);
    let nA=scoreA,nB=scoreB,nR=ropePosition;
    if(aC){nA+=1;nR-=1;} if(bC){nB+=1;nR+=1;}
    nR=Math.max(-5,Math.min(5,nR));
    setScoreA(nA); setScoreB(nB); setRopePosition(nR);
    setTotalAnswered(p=>p+1);
    setAnimState({A:aC?'pulling':(selA<0?'idle':'stumbling'),B:bC?'pulling':(selB<0?'idle':'stumbling')});
    const win=currentTeacher?.cfg?.win||7;
    const doWin=(sc,team)=>{
      if(sc>=win){ setTimeout(()=>{setWinner(team);},RDUR); return true; }
      return false;
    };
    if(!doWin(nA,'A')&&!doWin(nB,'B')){
      revealRef.current=setTimeout(nextQuestion,RDUR);
    }
  }

  function nextQuestion() {
    setQIndex(i=>i+1); setAnswerA(-1); setAnswerB(-1);
    setResultA(null); setResultB(null);
    setIsRevealing(false); setAnimState({A:'idle',B:'idle'});
    setTimeLeft(currentTeacher?.cfg?.time||15);
  }
  function handleAnswerA(idx){ if(isRevealing||answerA>=0) return; setAnswerA(idx); }
  function handleAnswerB(idx){ if(isRevealing||answerB>=0) return; setAnswerB(idx); }

  useEffect(()=>{
    if(screen==='playing'&&questions.length>0&&qIndex>=questions.length){
      setQIndex(0); setQuestions(q=>shuf(q));
    }
  },[qIndex,questions.length,screen]);

  // ── Teacher management ──
  const handleUpdateTeacher = (t) => {
    setTeachers(prev=>({...prev,[t.id]:t}));
    setCurrentTeacher(t);
  };
  const handleAddTeacher = (t) => {
    setTeachers(prev=>({...prev,[t.id]:t}));
  };

  // ── SCREENS ──
  if(screen==='login') return (
    <LoginScreen teachers={teachers} onLogin={(t)=>{setCurrentTeacher(t);setScreen('dashboard');}} onAddTeacher={handleAddTeacher}/>
  );

  if(screen==='dashboard') return (
    <TeacherDashboard teacher={currentTeacher} onUpdate={handleUpdateTeacher}
      onStartGame={()=>setScreen('start')} onLogout={()=>{setCurrentTeacher(null);setScreen('login');}}/>
  );

  if(screen==='start') return (
    <StartScreen teacher={currentTeacher} onStart={startGame} onBack={()=>setScreen(currentTeacher?'dashboard':'login')}/>
  );

  if(screen==='review') return (
    <ReviewScreen gameLog={gameLog} teamNames={teamNames} teacher={currentTeacher}
      onPlayAgain={()=>setScreen('start')}
      onHome={()=>setScreen(currentTeacher?'dashboard':'login')}/>
  );

  // ── PLAYING ──
  return (
    <div style={{width:'100vw',height:'100vh',display:'flex',flexDirection:'column',background:'#1a0a00',overflow:'hidden',paddingTop:'env(safe-area-inset-top)',paddingBottom:'env(safe-area-inset-bottom)'}}>
      <Scoreboard scoreA={scoreA} scoreB={scoreB} timeLeft={timeLeft}
        winningScore={currentTeacher?.cfg?.win||7}
        activeTeam={answerA<0&&answerB>=0?'A':answerB<0&&answerA>=0?'B':null}
        subject={currentTeacher?.subject} musicOn={musicOn} onToggleMusic={toggleMusic}/>
      <Arena ropePosition={ropePosition} animState={animState}/>
      <QuestionPanel question={currentQuestion} answerA={answerA} answerB={answerB}
        onAnswerA={handleAnswerA} onAnswerB={handleAnswerB}
        resultA={resultA} resultB={resultB} isRevealing={isRevealing}/>
      {!isTouch&&!isRevealing&&answerA<0&&(
        <div style={{position:'absolute',bottom:compact?'160px':'222px',left:compact?'8px':'18px',background:'rgba(192,57,43,0.85)',border:'1px solid #ff4444',borderRadius:'8px',padding:compact?'4px 8px':'5px 11px',color:'white',fontFamily:'Rajdhani',fontSize:compact?'10px':'11px',fontWeight:600,letterSpacing:'1px',pointerEvents:'none',zIndex:10}}>
          🦁 Tim A: Tekan 1 / 2 / 3 / 4
        </div>
      )}
      {winner&&(
        <VictoryScreen winner={winner} scoreA={scoreA} scoreB={scoreB}
          totalAnswered={totalAnswered} teamNames={teamNames} teacher={currentTeacher}
          onRestart={()=>{setWinner(null);setScreen('start');}}
          onReview={()=>{setWinner(null);setScreen('review');}}/>
      )}
    </div>
  );
}
