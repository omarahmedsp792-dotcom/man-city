import React, { useState, useMemo } from 'react';

// ==========================================
// MANCHESTER CITY HISTORICAL DATA (2020 - 2026)
// ==========================================
const SEASONS_DATA = {
  "2026": {
    year: "2025 - 2026",
    summary: "موسم الهيمنة المتكاملة في استاد الاتحاد؛ حافظت فيه المنظومة الآلية على إيقاعها المرعب محلياً وقارياً، مع استمرار ماكينة الأهداف هالاند في تحطيم الأرقام القياسية وتقفيل اللعبة.",
    stats: { played: 38, won: 28, drawn: 6, lost: 4, gf: 94, ga: 31, points: 90, rank: 1, champion: true },
    scorers: [
      { name: "إيرلينج هالاند", goals: 36, matches: 35, avatar: "🤖" },
      { name: "فيل فودين", goals: 18, matches: 34, avatar: "⚡" },
      { name: "كيفين دي بروين", goals: 9, matches: 28, avatar: "🎯" }
    ],
    table: [
      { rank: 1, name: "مانشستر سيتي", played: 38, won: 28, drawn: 6, lost: 4, gf: 94, ga: 31, points: 90, isCity: true },
      { rank: 2, name: "أرسنال", played: 38, won: 27, drawn: 5, lost: 6, gf: 88, ga: 29, points: 86 },
      { rank: 3, name: "ليفربول", played: 38, won: 24, drawn: 8, lost: 6, gf: 82, ga: 35, points: 80 },
      { rank: 4, name: "تشيلسي", played: 38, won: 20, drawn: 9, lost: 9, gf: 70, ga: 45, points: 69 }
    ],
    matches: [
      {
        id: "2026_m1",
        home: "مانشستر سيتي",
        away: "أرسنال",
        homeScore: 3,
        awayScore: 1,
        competition: "الدوري الإنجليزي الممتاز",
        date: "18 يناير 2026",
        stadium: "استاد الاتحاد",
        status: "انتهت",
        possession: { home: 62, away: 38 },
        referee: "مايكل أوليفر",
        details: {
          events: [
            { min: "22'", type: "goal", text: "صاعقة من هالاند! يستلم تمريرة فودين ويسدد قذيفة في الشباك" },
            { min: "41'", type: "goal", text: "أرسنال يعادل الكفة برأسية غابرييل من ركنية" },
            { min: "55'", type: "card-yellow", text: "بطاقة صفراء لرودري لتعطيل هجمة مرتدة" },
            { min: "73'", type: "goal", text: "لوحة فنية! دي بروين يضع الكرة بباطن القدم في الزاوية التسعين" },
            { min: "89'", type: "goal", text: "رصاصة الرحمة! البديل دوكو يخترق ويسجل الثالث ويحسم صراع الصدارة" }
          ]
        }
      }
    ]
  },
  "2025": {
    year: "2024 - 2025",
    summary: "موسم الصراع الشرس حتى الجولة الأخيرة؛ حسمت فيه خبرة بيب غوارديولا اللقب بعد سلسلة انتصارات متتالية مرعبة في أمتار الدوري الأخيرة، وسط تألق لافت للفتى الذهبي فودين.",
    stats: { played: 38, won: 29, drawn: 4, lost: 5, gf: 96, ga: 34, points: 91, rank: 1, champion: true },
    scorers: [
      { name: "إيرلينج هالاند", goals: 35, matches: 32, avatar: "🦾" },
      { name: "فيل فودين", goals: 21, matches: 35, avatar: "💎" },
      { name: "برناردو سيلفا", goals: 11, matches: 36, avatar: "🪄" }
    ],
    table: [
      { rank: 1, name: "مانشستر سيتي", played: 38, won: 29, drawn: 4, lost: 5, gf: 96, ga: 34, points: 91, isCity: true },
      { rank: 2, name: "أرسنال", played: 38, won: 28, drawn: 5, lost: 5, gf: 91, ga: 28, points: 89 },
      { rank: 3, name: "ليفربول", played: 38, won: 25, drawn: 7, lost: 6, gf: 86, ga: 41, points: 82 }
    ],
    matches: [
      {
        id: "2025_m1",
        home: "مانشستر سيتي",
        away: "ريال مدريد",
        homeScore: 1,
        awayScore: 1,
        competition: "دوري أبطال أوروبا - ربع النهائي",
        date: "17 أبريل 2024",
        stadium: "استاد الاتحاد",
        status: "انتهت (ر.ت)",
        possession: { home: 67, away: 33 },
        referee: "دانييلي أورساتو",
        details: {
          events: [
            { min: "12'", type: "goal", text: "رودريغو يصدم الاتحاد بهدف مبكر لريال مدريد" },
            { min: "38'", type: "card-yellow", text: "بطاقة صفراء لجفارديول" },
            { min: "76'", type: "goal", text: "التعادل المستحق! دي بروين يستغل كرة مرتدة ويفجر الشباك" },
            { min: "120'", type: "status", text: "نهاية الأشواط الإضافية بضغط هجومي مرعب للسيتي.. الاتجاه لضربات الترجيح" },
            { min: "ر.ت", type: "card-yellow", text: "السيتي يودع البطولة بركلات الحظ بعد مباراة بطرف واحد" }
          ]
        }
      }
    ]
  },
  "2024": {
    year: "2023 - 2024",
    summary: "المجد التاريخي برباعية متتالية! أصبح السيتي أول فريق في تاريخ كرة القدم الإنجليزية يحقق لقب البريميرليغ 4 مرات متتالية، في موسم حسمه فودين بجائزة لاعب العام.",
    stats: { played: 38, won: 28, drawn: 7, lost: 3, gf: 96, ga: 34, points: 91, rank: 1, champion: true },
    scorers: [
      { name: "إيرلينج هالاند", goals: 27, matches: 31, avatar: "🤖" },
      { name: "فيل فودين", goals: 19, matches: 35, avatar: "⚡" },
      { name: "جوليان ألفاريز", goals: 11, matches: 36, avatar: "🕷️" }
    ],
    table: [
      { rank: 1, name: "مانشستر سيتي", played: 38, won: 28, drawn: 7, lost: 3, gf: 96, ga: 34, points: 91, isCity: true },
      { rank: 2, name: "أرسنال", played: 38, won: 28, drawn: 5, lost: 5, gf: 91, ga: 29, points: 89 },
      { rank: 3, name: "ليفربول", played: 38, won: 24, drawn: 10, lost: 4, gf: 86, ga: 41, points: 82 }
    ],
    matches: [
      {
        id: "2024_m1",
        home: "مانشستر سيتي",
        away: "وست هام يونايتد",
        homeScore: 3,
        awayScore: 1,
        competition: "الدوري الإنجليزي - جولة الحسم",
        date: "19 مايو 2024",
        stadium: "استاد الاتحاد",
        status: "انتهت",
        possession: { home: 71, away: 29 },
        referee: "جون بروكس",
        details: {
          events: [
            { min: "2'", type: "goal", text: "انفجار البراكين! فودين يطلق قذيفة يسارية خرافية في الدقيقة الأولى" },
            { min: "18'", type: "goal", text: "الملك فودين يضرب مجدداً ويسجل الثاني بعد عرضية دوكو" },
            { min: "42'", type: "goal", text: "قدوس يسجل هدفاً مباغتاً لوست هام بمقصية رائعة" },
            { min: "59'", type: "goal", text: "منصات التتويج تجهز! رودري يطلق تسديدته الزاحفة الشهيرة مسجلاً الثالث الكاتم للأنفاس" }
          ]
        }
      }
    ]
  },
  "2023": {
    year: "2022 - 2023",
    summary: "موسم الثلاثية التاريخية الأسطوري الخالد! التهمت آلات غوارديولا الأخضر واليابس، وحقق الفريق دوري أبطال أوروبا الأول في تاريخه بجانب البريميرليغ وكأس الاتحاد في ليلة للتاريخ.",
    stats: { played: 38, won: 28, drawn: 5, lost: 5, gf: 94, ga: 33, points: 89, rank: 1, champion: true },
    scorers: [
      { name: "إيرلينج هالاند", goals: 36, matches: 35, avatar: "🤖" },
      { name: "كيفين دي بروين", goals: 7, matches: 32, avatar: "👑" },
      { name: "إيلكاي غوندوغان", goals: 8, matches: 31, avatar: "⚔️" }
    ],
    table: [
      { rank: 1, name: "مانشستر سيتي", played: 38, won: 28, drawn: 5, lost: 5, gf: 94, ga: 33, points: 89, isCity: true },
      { rank: 2, name: "أرسنال", played: 38, won: 26, drawn: 6, lost: 6, gf: 88, ga: 43, points: 84 },
      { rank: 3, name: "مانشستر يونايتد", played: 38, won: 23, drawn: 6, lost: 9, gf: 58, ga: 43, points: 75 }
    ],
    matches: [
      {
        id: "2023_m1",
        home: "مانشستر سيتي",
        away: "ريال مدريد",
        homeScore: 4,
        awayScore: 0,
        competition: "نصف نهائي دوري أبطال أوروبا",
        date: "17 مايو 2023",
        stadium: "استاد الاتحاد",
        status: "انتهت",
        possession: { home: 60, away: 40 },
        referee: "سيمون مارشينياك",
        details: {
          events: [
            { min: "23'", type: "goal", text: "تدمير الحصون يبدأ! برناردو سيلفا يسدد بقوة في شباك كورتوا" },
            { min: "37'", type: "goal", text: "الثاني للملك البرتغالي! برناردو برأسية يضع السيتي في المقدمة المريحة" },
            { min: "76'", type: "goal", text: "مهرجان الأهداف مستمر! أكانجي يسجل الثالث بعد عرضية دي بروين واصطدامها بالدفاع" },
            { min: "90+1'", type: "goal", text: "الانهيار التام للريال! البديل ألفاريز يسجل الرابع في ليلة استعراضية للتاريخ" }
          ]
        }
      }
    ]
  },
  "2022": {
    year: "2021 - 2022",
    summary: "موسم الريمونتادا الأيقونية في 5 دقائق؛ حُسم اللقب في سيناريو هوليوودي مجنون ضد أستون فيلا بنهاية الجولة 38 ليطير بيب باللقب بفارق نقطة واحدة عن ليفربول.",
    stats: { played: 38, won: 29, drawn: 6, lost: 3, gf: 99, ga: 26, points: 93, rank: 1, champion: true },
    scorers: [
      { name: "كيفين دي بروين", goals: 15, matches: 30, avatar: "🎯" },
      { name: "رياض محرز", goals: 11, matches: 28, avatar: "🇩🇿" },
      { name: "رحيم ستيرلينغ", goals: 13, matches: 30, avatar: "🏃‍♂️" }
    ],
    table: [
      { rank: 1, name: "مانشستر سيتي", played: 38, won: 29, drawn: 6, lost: 3, gf: 99, ga: 26, points: 93, isCity: true },
      { rank: 2, name: "ليفربول", played: 38, won: 28, drawn: 8, lost: 2, gf: 94, ga: 26, points: 92 },
      { rank: 3, name: "تشيلسي", played: 38, won: 21, drawn: 11, lost: 6, gf: 76, ga: 33, points: 74 }
    ],
    matches: [
      {
        id: "2022_m1",
        home: "مانشستر سيتي",
        away: "أستون فيلا",
        homeScore: 3,
        awayScore: 2,
        competition: "الدوري الإنجليزي - مباراة اللقب",
        date: "22 مايو 2022",
        stadium: "استاد الاتحاد",
        status: "انتهت",
        possession: { home: 72, away: 28 },
        referee: "مايكل أوليفر",
        details: {
          events: [
            { min: "37'", type: "goal", text: "صدمة كبرى! كاش يسجل الأول لأستون فيلا" },
            { min: "69'", type: "goal", text: "الكارثة تقع! كوتينيو يسجل الثاني للضيوف. اللقب يضيع!" },
            { min: "76'", type: "goal", text: "بث الأمل! البديل غوندوغان يقلص الفارق برأسية من عرضية رحيم" },
            { min: "78'", type: "goal", text: "الجنون المطبق! رودري يسدد قذيفة أرضية ليعادل النتيجة 2-2!" },
            { min: "81'", type: "goal", text: "زلزال في مانشستر! غوندوغان يسجل الثالث من لمسة إعجازية ويوجه البريميرليغ لقلب الاتحاد!" }
          ]
        }
      }
    ]
  },
  "2021": {
    year: "2020 - 2021",
    summary: "موسم التوهج الدفاعي والهيمنة المحلية، مع الوصول للمرة الأولى لنهائي دوري أبطال أوروبا، بقيادة صخرة الدفاع روبن دياز والمايسترو غوندوغان.",
    stats: { played: 38, won: 27, drawn: 5, lost: 6, gf: 83, ga: 32, points: 86, rank: 1, champion: true },
    scorers: [
      { name: "إيلكاي غوندوغان", goals: 13, matches: 28, avatar: "⚔️" },
      { name: "رحيم ستيرلينغ", goals: 10, matches: 31, avatar: "⚡" },
      { name: "رياض محرز", goals: 9, matches: 27, avatar: "🪄" }
    ],
    table: [
      { rank: 1, name: "مانشستر سيتي", played: 38, won: 27, drawn: 5, lost: 6, gf: 83, ga: 32, points: 86, isCity: true },
      { rank: 2, name: "مانشستر يونايتد", played: 38, won: 21, drawn: 11, lost: 6, gf: 73, ga: 44, points: 74 },
      { rank: 3, name: "ليفربول", played: 38, won: 20, drawn: 9, lost: 9, gf: 68, ga: 42, points: 69 }
    ],
    matches: [
      {
        id: "2021_m1",
        home: "ليفربول",
        away: "مانشستر سيتي",
        homeScore: 1,
        awayScore: 4,
        competition: "الدوري الإنجليزي الممتاز",
        date: "7 فبراير 2021",
        stadium: "أنفيلد رود",
        status: "انتهت",
        possession: { home: 44, away: 56 },
        referee: "مايكل أوليفر",
        details: {
          events: [
            { min: "49'", type: "goal", text: "غوندوغان يفتتح التسجيل بعد متابعة تسديدة فودين" },
            { min: "63'", type: "goal", text: "صلاح يعادل النتيجة لليفربول من ضربة جزاء" },
            { min: "73'", type: "goal", text: "غوندوغان يضرب مجدداً ويسجل الثاني بعد خطأ حارس ليفربول" },
            { min: "76'", type: "goal", text: "رحيم ستيرلينغ يضيف الثالث برأسية سهلة" },
            { min: "83'", type: "goal", text: "الفتى الذهبي فودين يختم الليلة برباعية وصاروخ في سقف المرمى" }
          ]
        }
      }
    ]
  },
  "2020": {
    year: "2019 - 2020",
    summary: "موسم العودة من التوقف الطويل؛ حل فيه الفريق وصيفاً بالدوري لكنه أظهر شراسة وقوة هجومية كسر بها حاجز الـ 100 هدف كالعادة في المواسم الهجومية الفتاكة.",
    stats: { played: 38, won: 26, drawn: 3, lost: 9, gf: 102, ga: 35, points: 81, rank: 2, champion: false },
    scorers: [
      { name: "رحيم ستيرلينغ", goals: 20, matches: 33, avatar: "🏃" },
      { name: "سيرجيو أغويرو", goals: 16, matches: 24, avatar: "🇦🇷" },
      { name: "كيفين دي بروين", goals: 13, matches: 35, avatar: "🎯" }
    ],
    table: [
      { rank: 1, name: "ليفربول", played: 38, won: 32, drawn: 3, lost: 3, gf: 85, ga: 33, points: 99 },
      { rank: 2, name: "مانشستر سيتي", played: 38, won: 26, drawn: 3, lost: 9, gf: 102, ga: 35, points: 81, isCity: true },
      { rank: 3, name: "مانشستر يونايتد", played: 38, won: 18, drawn: 12, lost: 8, gf: 66, ga: 36, points: 66 }
    ],
    matches: [
      {
        id: "2020_m1",
        home: "مانشستر سيتي",
        away: "ليفربول",
        homeScore: 4,
        awayScore: 0,
        competition: "الدوري الإنجليزي الممتاز",
        date: "2 يوليو 2020",
        stadium: "استاد الاتحاد",
        status: "انتهت",
        possession: { home: 53, away: 47 },
        referee: "أنتوني تايلور",
        details: {
          events: [
            { min: "25'", type: "goal", text: "دي بروين يسجل الأول للسيتي من ضربة جزاء" },
            { min: "35'", type: "goal", text: "ستيرلينغ يضاعف النتيجة بلمسة ذكية" },
            { min: "45'", type: "goal", text: "فودين يفجر شباك أليسون بالهدف الثالث قبل نهاية الشوط الأول" },
            { min: "66'", type: "goal", text: "أوكسليد تشامبرلين يسجل هدفاً عكسياً في مرماه بضغط من ستيرلينغ لتصبح النتيجة رباعية نظيفة" }
          ]
        }
      }
    ]
  }
};

export default function ManchesterCityDashboard() {
  const [selectedSeason, setSelectedSeason] = useState("2026");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("matches"); 
  const [selectedMatch, setSelectedMatch] = useState(null);

  const currentSeasonData = useMemo(() => SEASONS_DATA[selectedSeason], [selectedSeason]);

  const filteredMatches = useMemo(() => {
    if (!currentSeasonData) return [];
    if (!searchQuery.trim()) return currentSeasonData.matches;
    return currentSeasonData.matches.filter(match => 
      match.home.includes(searchQuery) || 
      match.away.includes(searchQuery) ||
      match.competition.includes(searchQuery)
    );
  }, [currentSeasonData, searchQuery]);

  return (
    <div className="city-cyber-container">
      {/* ستايل مخصص فاجر منعزل تماماً بلغة الـ Neon Sky Blue والـ Cyber Charcoal */}
      <style>{`
        .city-cyber-container {
          --mcity-neon: #00f0ff;
          --mcity-blue: #6cabdd;
          --mcity-dark: #0a0f1d;
          --mcity-card: #131c2e;
          --mcity-panel: #1e293b;
          --mcity-glow: 0 0 20px rgba(0, 240, 255, 0.35);
          
          max-width: 1200px;
          margin: 20px auto;
          padding: 25px;
          background-color: var(--mcity-dark);
          color: #f1f5f9;
          font-family: 'Segoe UI', system-ui, sans-serif;
          border-radius: 16px;
          border: 1px solid rgba(0, 240, 255, 0.15);
          box-shadow: 0 10px 40px rgba(0,0,0,0.5);
          direction: rtl;
        }

        /* ترويسة النظام الهيدر الفاجر */
        .city-cyber-header {
          background: linear-gradient(135deg, #162644 0%, var(--mcity-dark) 100%);
          border: 1px solid rgba(0, 240, 255, 0.2);
          box-shadow: var(--mcity-glow), inset 0 0 30px rgba(0, 240, 255, 0.05);
          border-radius: 14px;
          padding: 35px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: relative;
          margin-bottom: 30px;
        }

        .city-cyber-header::before {
          content: 'TACTICAL MATRIX ACTIVE';
          position: absolute;
          top: 12px;
          left: 20px;
          font-size: 0.65rem;
          color: var(--mcity-neon);
          letter-spacing: 2px;
          text-shadow: var(--mcity-glow);
          font-family: monospace;
        }

        .city-title {
          font-size: 2.3rem;
          font-weight: 900;
          margin: 0 0 10px 0;
          color: #fff;
        }

        .city-neon-word {
          color: var(--mcity-neon);
          text-shadow: var(--mcity-glow);
        }

        .city-desc {
          color: #94a3b8;
          font-size: 1rem;
          max-width: 85%;
          line-height: 1.6;
          margin: 0;
        }

        .city-icon-machine {
          font-size: 5rem;
          filter: drop-shadow(0 0 15px var(--mcity-neon));
          animation: cityPulse 3s infinite ease-in-out;
        }

        @keyframes cityPulse {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.06); opacity: 1; }
        }

        /* لوحة التحكم بالمواسم والبحث */
        .city-dashboard-controls {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 30px;
          flex-wrap: wrap;
        }

        .city-seasons-grid {
          display: flex;
          gap: 10px;
          overflow-x: auto;
          padding-bottom: 5px;
        }

        .city-btn-cyber {
          background: rgba(19, 28, 46, 0.8);
          border: 1px solid rgba(255,255,255,0.06);
          color: #94a3b8;
          padding: 10px 20px;
          font-weight: bold;
          cursor: pointer;
          border-radius: 6px;
          font-size: 0.9rem;
          transition: all 0.25s ease;
        }

        .city-btn-cyber:hover, .city-btn-cyber.active {
          color: var(--mcity-dark);
          background: var(--mcity-neon);
          box-shadow: var(--mcity-glow);
          border-color: var(--mcity-neon);
          transform: translateY(-2px);
        }

        .city-search-input {
          background: var(--city-card);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #fff;
          padding: 12px 20px;
          width: 300px;
          border-radius: 6px;
          outline: none;
          font-size: 0.9rem;
          transition: all 0.3s ease;
        }

        .city-search-input:focus {
          border-color: var(--mcity-neon);
          box-shadow: var(--mcity-glow);
        }

        /* كارت التحليل الرقمي للمواسم */
        .city-summary-panel {
          background: var(--mcity-card);
          border: 1px solid rgba(0, 240, 255, 0.15);
          border-radius: 12px;
          padding: 25px;
          margin-bottom: 35px;
        }

        .city-stats-matrix {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
          gap: 15px;
          margin-top: 20px;
        }

        .city-stat-node {
          background: #0b1120;
          border-right: 3px solid #334155;
          padding: 15px;
          border-radius: 6px;
          text-align: center;
          transition: all 0.2s ease;
        }

        .city-stat-node:hover {
          border-right-color: var(--mcity-neon);
          background: #111a30;
          box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        }

        .city-stat-number {
          font-size: 2rem;
          font-weight: 900;
          color: #fff;
        }

        .city-stats-matrix .city-stat-node:first-of-type .city-stat-number {
          color: var(--mcity-neon);
          text-shadow: var(--mcity-glow);
        }

        .city-stat-label {
          font-size: 0.8rem;
          color: #64748b;
          margin-top: 6px;
          font-weight: bold;
        }

        /* أزرار التنقل التابس */
        .city-tabs-navbar {
          display: flex;
          gap: 15px;
          border-bottom: 2px solid rgba(255,255,255,0.05);
          margin-bottom: 25px;
        }

        .city-tab-trigger {
          background: none;
          border: none;
          color: #64748b;
          font-size: 1.05rem;
          font-weight: bold;
          padding: 12px 15px;
          cursor: pointer;
          position: relative;
          transition: all 0.2s ease;
        }

        .city-tab-trigger:hover, .city-tab-trigger.active {
          color: var(--mcity-neon);
          text-shadow: var(--mcity-glow);
        }

        .city-tab-trigger.active::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 100%;
          height: 3px;
          background: var(--mcity-neon);
          box-shadow: var(--mcity-glow);
        }

        /* شبكة عرض كروت المباريات الدبابة */
        .city-grid-matches {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 20px;
        }

        .city-match-cyber-card {
          background: linear-gradient(135deg, #131d31 0%, #0b1120 100%);
          border: 1px solid rgba(255,255,255,0.04);
          border-left: 4px solid var(--mcity-blue);
          border-radius: 10px;
          padding: 20px;
          cursor: pointer;
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .city-match-cyber-card:hover {
          border-color: var(--mcity-neon);
          border-left-color: var(--mcity-neon);
          box-shadow: var(--mcity-glow);
          transform: translateY(-2px);
        }

        .city-card-meta {
          display: flex;
          justify-content: space-between;
          font-size: 0.8rem;
          color: #64748b;
          margin-bottom: 12px;
          font-weight: bold;
        }

        .city-card-score-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .city-card-team {
          font-size: 1.1rem;
          font-weight: bold;
          flex: 1;
        }

        .city-card-goals {
          font-size: 1.9rem;
          font-weight: 900;
          color: var(--mcity-neon);
          text-shadow: var(--mcity-glow);
          padding: 0 12px;
        }

        .city-card-action-hint {
          margin-top: 15px;
          padding-top: 10px;
          border-top: 1px solid rgba(255,255,255,0.04);
          font-size: 0.75rem;
          color: var(--mcity-blue);
          text-align: center;
          letter-spacing: 1px;
        }

        /* جدول الترتيب */
        .city-table-wrapper {
          background: var(--mcity-card);
          border: 1px solid rgba(0, 240, 255, 0.1);
          border-radius: 10px;
          overflow: hidden;
        }

        .city-data-table {
          width: 100%;
          border-collapse: collapse;
          text-align: right;
        }

        .city-data-table th {
          background: #19253d;
          padding: 16px;
          color: var(--mcity-blue);
          font-weight: bold;
        }

        .city-data-table td {
          padding: 15px;
          border-bottom: 1px solid rgba(255,255,255,0.03);
        }

        .city-row-highlight {
          background: rgba(0, 240, 255, 0.05);
        }

        .city-row-highlight td {
          color: var(--mcity-neon);
          font-weight: bold;
        }

        .city-badge-champ {
          background: var(--mcity-neon);
          color: var(--mcity-dark);
          padding: 3px 8px;
          font-size: 0.75rem;
          font-weight: 900;
          border-radius: 4px;
        }

        /* الهدافين والماكينات الهجومية */
        .city-scorers-column {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .city-scorer-plate {
          background: var(--mcity-card);
          border: 1px solid rgba(255,255,255,0.04);
          padding: 18px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .city-scorer-avatar {
          font-size: 2rem;
          background: #1b263b;
          width: 55px;
          height: 55px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 8px;
          border: 1px solid rgba(0,240,255,0.2);
        }

        .city-scorer-gcount {
          margin-right: auto;
          border: 1px solid var(--mcity-neon);
          color: var(--mcity-neon);
          text-shadow: var(--mcity-glow);
          box-shadow: inset 0 0 10px rgba(0, 240, 255, 0.15);
          font-weight: 900;
          padding: 6px 20px;
          border-radius: 6px;
          font-size: 1.1rem;
        }

        /* المودال الشاشات المنبثقة للتفاصيل */
        .city-modal-backdrop {
          position: fixed;
          top: 0; left: 0; width: 100%; height: 100%;
          background: rgba(3, 5, 10, 0.85);
          backdrop-filter: blur(5px);
          display: flex; align-items: center; justify-content: center;
          z-index: 2000; padding: 20px;
        }

        .city-modal-core {
          background: #0e1627;
          width: 100%; max-width: 580px;
          border-radius: 12px;
          border: 1px solid var(--mcity-neon);
          box-shadow: var(--mcity-glow);
          overflow: hidden;
        }

        .city-modal-header {
          background: #141f36;
          padding: 20px;
          display: flex; justify-content: space-between; align-items: center;
          border-bottom: 1px solid rgba(0,240,255,0.2);
        }

        .city-modal-close {
          background: none; border: none; color: #64748b; font-size: 1.4rem; cursor: pointer;
        }
        .city-modal-close:hover { color: var(--mcity-neon); }

        .city-modal-body { padding: 20px; }

        .city-modal-board {
          display: flex; justify-content: space-between; align-items: center;
          background: #070b14; padding: 20px; border-radius: 6px; margin-bottom: 20px;
        }

        .city-logs-container {
          background: #04070d; padding: 15px; border-radius: 6px;
          max-height: 220px; overflow-y: auto;
        }

        .city-log-row { display: flex; gap: 12px; margin-bottom: 12px; font-size: 0.9rem; }
        .city-log-time { color: var(--mcity-neon); font-weight: bold; min-width: 35px; }
        .city-log-desc { color: #cbd5e1; }

        @media (max-width: 768px) {
          .city-cyber-header { flex-direction: column; text-align: center; padding: 20px; }
          .city-title { font-size: 1.8rem; }
          .city-desc { max-width: 100%; font-size: 0.9rem; }
          .city-dashboard-controls { flex-direction: column; align-items: stretch; }
          .city-search-input { width: auto; }
        }
      `}</style>

      {/* الرأس الإلكتروني (Header) */}
      <header className="city-cyber-header">
        <div>
          <h1 className="city-title">
            لوحة تحكم <span className="city-neon-word">الآلة الهجومية</span> مانشستر سيتي
          </h1>
          <p className="city-desc">
            قاعدة البيانات الرقمية والتحليلية المستقلة لنادي مانشستر سيتي الإنجليزي؛ تصفح الإحصائيات الفتاكة، لقطات حسم البريميرليغ، وثلاثية بيب التاريخية (2020 - 2026).
          </p>
        </div>
        <div className="city-icon-machine">🤖</div>
      </header>

      {/* الفلاتر والتحكم (Controls) */}
      <div className="city-dashboard-controls">
        <div className="city-seasons-grid">
          {Object.keys(SEASONS_DATA).sort((a,b) => b-a).map((seasonKey) => (
            <button
              key={seasonKey}
              className={`city-btn-cyber ${selectedSeason === seasonKey ? 'active' : ''}`}
              onClick={() => setSelectedSeason(seasonKey)}
            >
              موسم {SEASONS_DATA[seasonKey].year}
            </button>
          ))}
        </div>
        
        <input 
          type="text" 
          className="city-search-input"
          placeholder="تصفية عبر محرك البحث الإحصائي..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* كارت ملخص الأرقام للموسم النشط */}
      {currentSeasonData && (
        <div className="city-summary-panel">
          <h2 style={{ color: 'var(--mcity-neon)', marginTop: 0, fontSize: '1.2rem' }}>⚡ الوضع التكتيكي للمنظومة</h2>
          <p style={{ lineHeight: '1.6', color: '#cbd5e1', margin: 0 }}>{currentSeasonData.summary}</p>
          
          <div className="city-stats-matrix">
            <div className="city-stat-node">
              <div className="city-stat-number">{currentSeasonData.stats.points}</div>
              <div className="city-stat-label">نقاط مجمعة</div>
            </div>
            <div className="city-stat-node">
              <div className="city-stat-number">{currentSeasonData.stats.played}</div>
              <div className="city-stat-label">المواجهات</div>
            </div>
            <div className="city-stat-node">
              <div className="city-stat-number">{currentSeasonData.stats.won}</div>
              <div className="city-stat-label">فوز ساحق</div>
            </div>
            <div className="city-stat-node">
              <div className="city-stat-number">{currentSeasonData.stats.drawn}</div>
              <div className="city-stat-label">تعادلات</div>
            </div>
            <div className="city-stat-node">
              <div className="city-stat-number">{currentSeasonData.stats.lost}</div>
              <div className="city-stat-label">هزائم</div>
            </div>
            <div className="city-stat-node">
              <div className="city-stat-number">#{currentSeasonData.stats.rank}</div>
              <div className="city-stat-label">{currentSeasonData.stats.champion ? "🏆 بطل الدوري" : "الترتيب النهائي"}</div>
            </div>
          </div>
        </div>
      )}

      {/* شريط الأقسام (Tabs Navigation) */}
      <nav className="city-tabs-navbar">
        <button 
          className={`city-tab-trigger ${activeTab === 'matches' ? 'active' : ''}`}
          onClick={() => setActiveTab('matches')}
        >
          ⚙️ مواجهات وسجلات الحسم ({filteredMatches.length})
        </button>
        <button 
          className={`city-tab-trigger ${activeTab === 'table' ? 'active' : ''}`}
          onClick={() => setActiveTab('table')}
        >
          📊 رصد نقاط الخصوم
        </button>
        <button 
          className={`city-tab-trigger ${activeTab === 'scorers' ? 'active' : ''}`}
          onClick={() => setActiveTab('scorers')}
        >
          🔋 ماكينات الأهداف المبرمجة
        </button>
      </nav>

      {/* مساحة عرض البيانات النشطة */}
      <div className="city-tab-view-content">
        
        {/* 1. قائمة مباريات مانشستر سيتي */}
        {activeTab === 'matches' && (
          <div className="city-grid-matches">
            {filteredMatches.length > 0 ? (
              filteredMatches.map((match) => (
                <div 
                  key={match.id} 
                  className="city-match-cyber-card"
                  onClick={() => setSelectedMatch(match)}
                >
                  <div className="city-card-meta">
                    <span>{match.competition}</span>
                    <span>{match.date}</span>
                  </div>
                  <div className="city-card-score-row">
                    <div className="city-card-team" style={{ textAlign: 'right' }}>{match.home}</div>
                    <div className="city-card-goals">{match.homeScore} - {match.awayScore}</div>
                    <div className="city-card-team" style={{ textAlign: 'left' }}>{match.away}</div>
                  </div>
                  <div className="city-card-action-hint">اضغط لفتح مصفوفة الأحداث والسيطرة ⚡</div>
                </div>
              ))
            ) : (
              <p style={{ textAlign: 'center', color: '#64748b', gridColumn: '1/-1' }}>لا توجد معارك تطابق فلتر البحث الحلي.</p>
            )}
          </div>
        )}

        {/* 2. جدول ترتيب فرق المقدمة في تلك المواسم */}
        {activeTab === 'table' && currentSeasonData && (
          <div className="city-table-wrapper">
            <table className="city-data-table">
              <thead>
                <tr>
                  <th>الترتيب</th>
                  <th>النادي</th>
                  <th>لعب</th>
                  <th>فوز</th>
                  <th>تعادل</th>
                  <th>خسارة</th>
                  <th>له</th>
                  <th>عليه</th>
                  <th>النقاط</th>
                </tr>
              </thead>
              <tbody>
                {currentSeasonData.table.map((row, index) => (
                  <tr key={index} className={row.isCity ? "city-row-highlight" : ""}>
                    <td>
                      {row.rank === 1 ? <span className="city-badge-champ">🥇 CHAMP</span> : row.rank}
                    </td>
                    <td>{row.name} {row.isCity && "⚡"}</td>
                    <td>{row.played}</td>
                    <td>{row.won}</td>
                    <td>{row.drawn}</td>
                    <td>{row.lost}</td>
                    <td>{row.gf}</td>
                    <td>{row.ga}</td>
                    <td style={{ color: row.isCity ? 'var(--mcity-neon)' : '#fff' }}>{row.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* 3. هدافي مانشستر سيتي */}
        {activeTab === 'scorers' && currentSeasonData && (
          <div className="city-scorers-column">
            {currentSeasonData.scorers.map((scorer, index) => (
              <div key={index} className="city-scorer-plate">
                <div className="city-scorer-avatar">{scorer.avatar}</div>
                <div>
                  <div style={{ fontValue: '1.1rem', fontWeight: 'bold' }}>{scorer.name}</div>
                  <div style={{ fontSize: '0.85rem', color: '#64748b' }}>مواجهات مشغلة: {scorer.matches} لقاء</div>
                </div>
                <div className="city-city-scorer-gcount city-scorer-gcount">{scorer.goals} هدفاً</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* المودال المنبثق لتفاصيل المعركة (Match Details Pop-up) */}
      {selectedMatch && (
        <div className="city-modal-backdrop" onClick={() => setSelectedMatch(null)}>
          <div className="city-modal-core" onClick={(e) => e.stopPropagation()}>
            <div className="city-modal-header">
              <div>
                <h3 style={{ margin: 0, color: 'var(--mcity-neon)', fontSize: '1.1rem' }}>{selectedMatch.competition}</h3>
                <span style={{ fontSize: '0.8rem', color: '#64748b' }}>{selectedMatch.stadium} | الحكم: {selectedMatch.referee}</span>
              </div>
              <button className="city-modal-close" onClick={() => setSelectedMatch(null)}>✕</button>
            </div>
            
            <div className="city-modal-body">
              <div className="city-modal-board">
                <div style={{ fontWeight: 'bold' }}>{selectedMatch.home}</div>
                <div style={{ fontSize: '2.2rem', fontWeight: '900', color: 'var(--mcity-neon)' }}>
                  {selectedMatch.homeScore} - {selectedMatch.awayScore}
                </div>
                <div style={{ fontWeight: 'bold' }}>{selectedMatch.away}</div>
              </div>

              {/* شريط إحصائية الاستحواذ والسيطرة الطولية */}
              <div style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContext: 'space-between', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.85rem' }}>
                  <span>نسبة السيطرة للاتحاد ({selectedMatch.home}): {selectedMatch.possession.home}%</span>
                  <span>({selectedMatch.away}): {selectedMatch.possession.away}%</span>
                </div>
                <div style={{ display: 'flex', height: '6px', background: '#1e293b', overflow: 'hidden', borderRadius: '3px' }}>
                  <div style={{ width: `${selectedMatch.possession.home}%`, background: 'var(--mcity-neon)' }}></div>
                  <div style={{ width: `${selectedMatch.possession.away}%`, background: '#475569' }}></div>
                </div>
              </div>

              {/* سجل لقطات المباراة */}
              <div className="city-logs-container">
                <h4 style={{ margin: '0 0 12px 0', paddingBottom: '6px', borderBottom: '1px solid #1e293b', color: '#94a3b8', fontSize: '0.9rem' }}>📊 تسلسل أحداث السيطرة الرقمية:</h4>
                {selectedMatch.details.events.map((event, index) => (
                  <div key={index} className="city-log-row">
                    <div className="city-log-time">{event.min}</div>
                    <div className="city-log-desc">
                      {event.type === 'goal' ? '🎯 ' : event.type.includes('card') ? '⚠️ ' : 'ℹ️ '}
                      {event.text}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}