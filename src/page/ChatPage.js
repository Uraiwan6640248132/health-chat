import React, { useEffect, useRef, useState } from "react";
import "../style/ChatPage.css";
import octopusImg from '../assets/U_Chat.png';


function Icon({ name, size = 24, className = "" }) {
  const props = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    className,
    "aria-hidden": "true",
  };

  switch (name) {
    case "heartRibbon":
      return (
        <svg {...props} fill="none">
          <defs>
            <linearGradient id="hcHeartGrad" x1="2" y1="3" x2="22" y2="21" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#9D6BFF" />
              <stop offset="100%" stopColor="#5C2CA8" />
            </linearGradient>
          </defs>
          <path
            d="M12 20.6l-1.35-1.22C5.4 14.65 2 11.55 2 7.85 2 5.1 4.15 3 6.9 3c1.65 0 3.24.77 4.25 1.98L12 6l.85-1.02C13.86 3.77 15.45 3 17.1 3 19.85 3 22 5.1 22 7.85c0 3.7-3.4 6.8-8.65 11.53L12 20.6z"
            stroke="url(#hcHeartGrad)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8.4 10.6c1.5 1.8 3.2 2.4 4.8 1.5 1.5-.8 2.4-2.5 3.8-3.8"
            stroke="#C7A6FF"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "message":
      return (
        <svg {...props} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          <path d="M12 14.5s-3-1.8-3-3.6a1.7 1.7 0 0 1 3-1 1.7 1.7 0 0 1 3 1c0 1.8-3 3.6-3 3.6z" fill="currentColor" stroke="none" />
        </svg>
      );
    case "bell":
      return (
        <svg {...props} fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
      );
    case "user":
      return (
        <svg {...props} fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="4" />
          <path d="M5 20a7 7 0 0 1 14 0" />
        </svg>
      );
    case "nutrition":
      return (
        <svg {...props} fill="none">
          <path d="M5 12h14c0 4.2-3.1 7-7 7s-7-2.8-7-7z" fill="currentColor" />
          <path d="M8.2 14.8c.7.7 1.6 1.2 2.6 1.4" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M7.5 11.5c-.6-2 .2-4.2 2-5.2.3 1.7.1 3.5-.7 5.2" fill="currentColor" />
          <path d="M12 11.5c-.4-2.5.6-5.2 2.8-6.3.2 2-.4 4.3-1.5 6.3" fill="currentColor" />
          <path d="M15.6 11.5c.8-1.7 2.4-2.7 4.1-2.5-.6 1.3-1.7 2.1-3 2.5" fill="currentColor" />
          <circle cx="10.2" cy="4.2" r="0.9" fill="currentColor" />
          <circle cx="16.8" cy="4.5" r="0.9" fill="currentColor" />
          <circle cx="6.2" cy="6.4" r="0.8" fill="currentColor" />
        </svg>
      );
    case "fitness":
      return (
        <svg {...props} fill="none">
          <g transform="rotate(-42 12 12)">
            <rect x="3.5" y="7.5" width="3.2" height="9" rx="1.4" fill="currentColor" />
            <rect x="6.7" y="9" width="2.2" height="6" rx="1" fill="currentColor" />
            <rect x="8.9" y="10.9" width="6.2" height="2.2" rx="1" fill="currentColor" />
            <rect x="15.1" y="9" width="2.2" height="6" rx="1" fill="currentColor" />
            <rect x="17.3" y="7.5" width="3.2" height="9" rx="1.4" fill="currentColor" />
          </g>
        </svg>
      );
    case "medication":
      return (
        <svg {...props} fill="none">
          <g transform="rotate(-42 11 11)">
            <rect x="4" y="6.5" width="14" height="7" rx="3.5" fill="currentColor" />
            <path d="M11 6.5v7" stroke="#ffffff" strokeWidth="1.6" />
            <path d="M7.2 8.8h2.6" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
          </g>
          <circle cx="16.8" cy="16.8" r="4.2" fill="currentColor" />
          <path d="M14.2 14.2l5.2 5.2" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "sleep":
      return (
        <svg {...props} fill="none">
          <rect x="3" y="12" width="18" height="5" rx="1.5" fill="currentColor" />
          <path d="M4.5 7v5M3 17v2M21 17v2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="6" y="9.2" width="4.5" height="2.4" rx="1" fill="currentColor" opacity="0.85" />
          <path d="M11.5 11.6h8.5v-1.2a1.8 1.8 0 0 0-1.8-1.8h-6.7v3z" fill="currentColor" opacity="0.7" />
        </svg>
      );
    case "chevronRight":
      return (
        <svg {...props} fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 6l6 6-6 6" />
        </svg>
      );
    case "mic":
      return (
        <svg {...props} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="9" y="2" width="6" height="11" rx="3" />
          <path d="M5 10v1a7 7 0 0 0 14 0v-1" />
          <path d="M12 18v4" />
          <path d="M8 22h8" />
        </svg>
      );
    case "send":
      return (
        <svg {...props} fill="none">
          <path
            d="M21.2 3.2L3.6 10.4c-.9.36-.85 1.66.08 1.96l7.2 2.32 2.32 7.2c.3.93 1.6.98 1.96.08L22.3 4.4c.34-.85-.25-1.42-1.1-1.2z"
            fill="#ffffff"
          />
        </svg>
      );
    case "trash":
      return (
        <svg {...props} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 6h18" />
          <path d="M8 6V4h8v2" />
          <path d="M19 6l-1 14H6L5 6" />
        </svg>
      );
    case "sparkle":
      return (
        <svg {...props} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l1.7 4.3L18 9l-4.3 1.7L12 15l-1.7-4.3L6 9l4.3-1.7L12 3z" />
          <path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2z" />
        </svg>
      );
    default:
      return null;
  }
}

const QUICK_TOPICS = [
  {
    id: "nutrition",
    label: "โภชนาการ & การกิน",
    desc: "ถามเมนู คุมแคล และสารอาหาร",
    icon: "nutrition",
    variant: "mint",
    prompt: "แนะนำการกินอาหารให้เหมาะสมกับสุขภาพหน่อย",
  },
  {
    id: "fitness",
    label: "ออกกำลังกาย & ฟิตเนส",
    desc: "จัดตารางเวท คาร์ดิโอที่บ้าน",
    icon: "fitness",
    variant: "rose",
    prompt: "ขอแนวทางการออกกำลังกายเริ่มต้นสำหรับผู้หัดเริ่ม",
  },
  {
    id: "medication",
    label: "ทานยา & วิตามิน",
    desc: "เช็กวิธีทานและผลข้างเคียง",
    icon: "medication",
    variant: "ice",
    prompt: "มีข้อควรระวังในการทานยาหรือวิตามินอย่างไรบ้าง?",
  },
];

const SUGGESTED_QUESTIONS = [
  "อยากลดน้ำหนักแบบสุขภาพดี ทำยังไงบ้าง?",
  "ดื่มน้ำวันละเท่าไหร่ถึงจะพอดีกับร่างกาย?",
  "นอนไม่ค่อยหลับหรือตื่นกลางดึกควรปรับยังไง?",
  "วิตามินซีกับวิตามินดีควรกินช่วงไหนดี?",
];

const TOPIC_CARD_SETS = {
  weightLoss: [
    {
      id: "eat",
      title: "การกิน",
      desc: "เน้นอาหารครบ 5 หมู่ ลดของทอด น้ำตาลสูง และดื่มน้ำให้เพียงพอ",
      icon: "nutrition",
      variant: "mint",
      prompt: "ขอรายละเอียดการกินอาหารเพื่อลดน้ำหนักแบบสุขภาพดี",
    },
    {
      id: "move",
      title: "การออกกำลังกาย",
      desc: "เริ่มจากคาร์ดิโอ 20-30 นาที 3-5 วัน/สัปดาห์ เช่น วิ่ง เดินเร็ว ปั่นจักรยาน",
      icon: "fitness",
      variant: "rose",
      prompt: "ขอตารางคาร์ดิโอเริ่มต้น 3-5 วันต่อสัปดาห์หน่อย",
    },
    {
      id: "rest",
      title: "การพักผ่อน",
      desc: "นอนให้ได้ 7-9 ชั่วโมง ช่วยให้ฮอร์โมนสมดุล และควบคุมความอยากอาหารได้ดีขึ้น",
      icon: "sleep",
      variant: "ice",
      prompt: "ขอคำแนะนำการนอนหลับ 7-9 ชั่วโมงเพื่อช่วยควบคุมน้ำหนัก",
    },
  ],
  nutrition: [
    {
      id: "plate",
      title: "สัดส่วนมื้ออาหาร",
      desc: "ผักและผลไม้ครึ่งจาน โปรตีนไม่ติดมัน 1/4 จาน และคาร์บเชิงซ้อน 1/4 จาน",
      icon: "nutrition",
      variant: "mint",
      prompt: "ขอตัวอย่างเมนูมื้ออาหารที่สมดุลตามหลักโภชนาการหน่อย",
    },
    {
      id: "hydration",
      title: "การดื่มน้ำและเครื่องดื่ม",
      desc: "จิบน้ำเปล่าตลอดวัน ลดน้ำหวาน ชาเย็น หรือเครื่องดื่มชูกำลังที่น้ำตาลแฝงสูง",
      icon: "sleep",
      variant: "ice",
      prompt: "ควรคำนวณปริมาณน้ำดื่มต่อวันอย่างไรให้เหมาะกับตัวเอง?",
    },
    {
      id: "habit",
      title: "จังหวะการกิน",
      desc: "ไม่ควรงดมื้อเช้าจนหิวจัด และสังเกตความอิ่มประมาณ 80% เพื่อลดการกินเกิน",
      icon: "fitness",
      variant: "rose",
      prompt: "มีวิธีลดพฤติกรรมกินจุบจิบตอนดึกหรือเวลาเครียดไหม?",
    },
  ],
  fitness: [
    {
      id: "cardio",
      title: "คาร์ดิโอเริ่มต้น",
      desc: "เริ่มที่ 20-30 นาที 3-5 วัน/สัปดาห์ ในระดับที่ยังพอคุยเป็นประโยคได้",
      icon: "fitness",
      variant: "rose",
      prompt: "ขอตัวอย่างตารางคาร์ดิโอ 3-5 วัน/สัปดาห์สำหรับมือใหม่",
    },
    {
      id: "strength",
      title: "บอดี้เวทเสริมกล้ามเนื้อ",
      desc: "ฝึกท่าพื้นฐาน 2-3 วัน/สัปดาห์ เช่น สควอท แพลงก์ หรือวิดพื้น เพื่อพยุงข้อต่อ",
      icon: "nutrition",
      variant: "mint",
      prompt: "ขอท่าออกกำลังกายบอดี้เวทง่ายๆ ที่ทำได้ที่บ้านหน่อย",
    },
    {
      id: "recovery",
      title: "วอร์มอัปและวันพักฟื้น",
      desc: "อบอุ่นร่างกายก่อนเริ่ม ยืดเหยียดหลังเล่น และเว้นวันพักให้กล้ามเนื้อฟื้นตัว",
      icon: "sleep",
      variant: "ice",
      prompt: "ควรวอร์มอัปและคูลดาวน์กี่นาทีเพื่อป้องกันการบาดเจ็บ?",
    },
  ],
  medication: [
    {
      id: "timing",
      title: "เวลากินและฉลากยา",
      desc: "อ่านฉลากให้ครบว่าก่อนหรือหลังอาหาร กินตรงเวลา และไม่ปรับขนาดยาเอง",
      icon: "medication",
      variant: "ice",
      prompt: "ถ้าลืมกินยาตามเวลาควรทำยังไงให้ปลอดภัย?",
    },
    {
      id: "interactions",
      title: "การตีกันของยาและอาหารเสริม",
      desc: "ระวังการกินวิตามินหรือสมุนไพรซ้อนกับยาประจำตัว ควรปรึกษาแพทย์หรือเภสัชกร",
      icon: "nutrition",
      variant: "mint",
      prompt: "วิตามินซี วิตามินดี หรืออาหารเสริมทั่วไปมีข้อควรระวังอะไรบ้าง?",
    },
    {
      id: "symptoms",
      title: "อาการข้างเคียงที่ต้องสังเกต",
      desc: "หากมีผื่นขึ้น บวม แน่นหน้าอก คลื่นไส้รุนแรง หรือเวียนศีรษะมาก ควรรีบพบแพทย์",
      icon: "sleep",
      variant: "rose",
      prompt: "อาการแบบไหนที่บ่งบอกว่าอาจแพ้ยาหรือเกิดผลข้างเคียงรุนแรง?",
    },
  ],
  sleep: [
    {
      id: "routine",
      title: "เวลานอนสม่ำเสมอ",
      desc: "เข้านอนและตื่นให้ใกล้เคียงเวลาเดิมทุกวัน รวมถึงวันหยุด เพื่อปรับนาฬิกาชีวิต",
      icon: "sleep",
      variant: "ice",
      prompt: "ขอวิธีปรับเวลานอนให้หลับง่ายขึ้นใน 1 สัปดาห์หน่อย",
    },
    {
      id: "screen",
      title: "ลดแสงจ้าและคาเฟอีน",
      desc: "งดคาเฟอีนช่วงบ่าย-เย็น และลดการเล่นหน้าจอมือถือก่อนนอน 30-60 นาที",
      icon: "nutrition",
      variant: "mint",
      prompt: "ควรทำกิจกรรมผ่อนคลายแบบไหนก่อนนอนแทนการเล่นมือถือ?",
    },
    {
      id: "environment",
      title: "บรรยากาศห้องนอน",
      desc: "จัดห้องให้มืด เงียบ และอุณหภูมิสบายตัว ช่วยให้นอนหลับลึกต่อเนื่องขึ้น",
      icon: "fitness",
      variant: "rose",
      prompt: "อุณหภูมิและบรรยากาศห้องนอนแบบไหนที่ช่วยให้หลับสบายที่สุด?",
    },
  ],
};

function buildAiResponse(promptText) {
  const raw = promptText.trim();
  const q = raw.toLowerCase();

  if (raw.includes("ลดน้ำหนัก") || q.includes("น้ำหนัก")) {
    return {
      introLines: [
        "ได้เลย! การลดน้ำหนักแบบสุขภาพดี ควรเน้น 3 เรื่องหลัก คือ การกินที่สมดุล การออกกำลังกายสม่ำเสมอ และการพักผ่อนให้เพียงพอ",
        "นี่คือตัวอย่างแนวทางที่เหมาะกับคุณ:",
      ],
      cards: TOPIC_CARD_SETS.weightLoss,
      outroText: "อยากให้ช่วยวางแผนเมนูหรือท่าออกกำลังกายเพิ่มเติมไหม?",
    };
  }

  if (
    raw.includes("ยา") ||
    raw.includes("วิตามิน") ||
    raw.includes("อาหารเสริม")
  ) {
    return {
      introLines: [
        `ได้เลย! สำหรับเรื่อง "${raw}" สิ่งสำคัญที่สุดคือความปลอดภัย ความถูกต้องของขนาดยา และสังเกตอาการของร่างกายตัวเองครับ`,
        "นี่คือ 3 จุดหลักที่ควรให้ความสำคัญ:",
      ],
      cards: TOPIC_CARD_SETS.medication,
      outroText: "กำลังกินยาหรือวิตามินตัวไหนอยู่เป็นพิเศษไหมครับ?",
    };
  }

  if (
    raw.includes("ออกกำลังกาย") ||
    raw.includes("ฟิตเนส") ||
    raw.includes("คาร์ดิโอ") ||
    raw.includes("วิ่ง") ||
    raw.includes("กล้าม")
  ) {
    return {
      introLines: [
        `ได้เลย! สำหรับเรื่อง "${raw}" ควรเริ่มจากระดับที่พอดีกับร่างกายก่อน แล้วค่อยๆ เพิ่มความต่อเนื่องเพื่อให้ทำได้ยาวๆ ครับ`,
        "นี่คือ 3 แนวทางหลักที่ช่วยให้เริ่มได้ง่ายและปลอดภัย:",
      ],
      cards: TOPIC_CARD_SETS.fitness,
      outroText: "อยากให้ช่วยจัดตารางออกกำลังกายตามจำนวนวันที่สะดวกไหมครับ?",
    };
  }

  if (
    raw.includes("นอน") ||
    raw.includes("หลับ") ||
    raw.includes("ตื่นกลางดึก") ||
    raw.includes("พักผ่อน")
  ) {
    return {
      introLines: [
        `ได้เลย! สำหรับเรื่อง "${raw}" การนอนที่มีคุณภาพขึ้นอยู่กับจังหวะเวลา พฤติกรรมก่อนนอน และสภาพแวดล้อมของห้องครับ`,
        "ลองเริ่มปรับจาก 3 เรื่องนี้ดูก่อนได้เลย:",
      ],
      cards: TOPIC_CARD_SETS.sleep,
      outroText: "มักจะมีปัญหาช่วงเข้านอนหรือตื่นกลางดึกมากกว่ากันครับ?",
    };
  }

  if (
    raw.includes("กิน") ||
    raw.includes("อาหาร") ||
    raw.includes("โภชนาการ") ||
    raw.includes("น้ำ") ||
    raw.includes("เมนู") ||
    raw.includes("ของทอด") ||
    raw.includes("น้ำตาล")
  ) {
    return {
      introLines: [
        `ได้เลย! สำหรับเรื่อง "${raw}" แนะนำให้โฟกัสที่ความสมดุลของมื้ออาหาร ปริมาณน้ำดื่ม และนิสัยการกินในแต่ละวันครับ`,
        "นี่คือ 3 แนวทางหลักที่ทำตามได้จริง:",
      ],
      cards: TOPIC_CARD_SETS.nutrition,
      outroText: "อยากให้ช่วยแนะนำเมนูตามงบหรือวัตถุดิบที่มีอยู่ไหมครับ?",
    };
  }

  return {
    introLines: [
      `ได้เลย! สำหรับคำถามเรื่อง "${raw}" สามารถเริ่มต้นดูแลได้จาก 3 เรื่องหลักที่ส่งเสริมกันอย่างสมดุล`,
      "นี่คือแนวทางแนะนำที่ทำตามได้ง่ายในชีวิตประจำวัน:",
    ],
    cards: TOPIC_CARD_SETS.weightLoss,
    outroText: "อยากให้ช่วยเจาะลึกเรื่องไหนหรือวางแผนเพิ่มเติมไหม?",
  };
}

export default function ChatPage({ onNavigate = () => { } }) {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState("");
  const [hasUnread, setHasUnread] = useState(true);
  const feedEndRef = useRef(null);

  useEffect(() => {
    feedEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length]);

  const handleSend = (textToSend) => {
    const trimmed = (textToSend ?? inputText).trim();
    if (!trimmed) return;

    const nowTime = new Date().toLocaleTimeString("th-TH", {
      hour: "2-digit",
      minute: "2-digit",
    });

    const userMsg = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: trimmed,
      time: `${nowTime} น.`,
    };

    const aiReply = {
      id: `a-${Date.now() + 1}`,
      sender: "ai",
      payload: buildAiResponse(trimmed),
      time: `${nowTime} น.`,
    };

    setMessages((prev) => [...prev, userMsg, aiReply]);
    if (textToSend === undefined) {
      setInputText("");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleClearChat = () => {
    setMessages([]);
  };

  const hasMessages = messages.length > 0;

  return (
    <div className={`chat-page ${hasMessages ? "has-messages" : "is-empty"}`}>
      <header className="chat-topbar">
        <div
          className="topbar-brand"
          onClick={handleClearChat}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === "Enter" && handleClearChat()}
        >
          <span className="topbar-brand-badge" aria-hidden="true">
            <Icon name="heartRibbon" size={24} />
          </span>
          <span className="topbar-brand-title">HealthChat AI</span>
        </div>

        <div className="header-actions">
          {hasMessages && (
            <button
              type="button"
              className="icon-btn clear-btn"
              aria-label="ล้างบทสนทนา"
              title="เริ่มแชทใหม่"
              onClick={handleClearChat}
            >
              <Icon name="trash" size={17} />
            </button>
          )}
          <button
            type="button"
            className="icon-btn"
            aria-label="การแจ้งเตือน"
            onClick={() => setHasUnread(false)}
          >
            <Icon name="bell" size={20} />
            {hasUnread && <span className="notif-dot" />}
          </button>
        </div>
      </header>

      <main className="chat-body" aria-label="พื้นที่แชท">
        <section className={`chat-hero-block ${hasMessages ? "is-compact" : ""}`}>
          <div className="welcome-hero-row">
            <div className="welcome-copy">
              <span className="chat-eyebrow">ผู้ช่วยสุขภาพส่วนตัว 24 ชม.</span>
              <h1 className="empty-title">
                <span className="empty-title-icon" aria-hidden="true">
                  <Icon name="message" size={28} />
                </span>
                มีเรื่องสุขภาพสงสัย ถามได้เลย!
              </h1>
              <p className="empty-subtitle">
                พิมพ์เล่าอาการหรือเลือกหัวข้อด้านล่าง เพื่อรับคำแนะนำเบื้องต้นจาก AI
              </p>
            </div>

            <img
              src={octopusImg}
              alt="HealthChat AI"
              className="chat-octopus"
            />
          </div>

          <div className="quick-topics-grid">
            {QUICK_TOPICS.map((topic) => (
              <button
                key={topic.id}
                type="button"
                className={`topic-card topic-${topic.variant}`}
                onClick={() => handleSend(topic.prompt)}
              >
                <span className={`topic-icon-plain icon-${topic.variant}`}>
                  <Icon name={topic.icon} size={26} />
                </span>
                <span className="topic-copy">
                  <span className="topic-label">{topic.label}</span>
                  <span className="topic-desc">{topic.desc}</span>
                </span>
                <span className="topic-arrow" aria-hidden="true">
                  <Icon name="chevronRight" size={18} />
                </span>
              </button>
            ))}
          </div>

          {!hasMessages && (
            <div className="suggested-section">
              <div className="suggested-heading">
                <span className="suggested-sparkle" aria-hidden="true">
                  <Icon name="sparkle" size={15} />
                </span>
                <span>คำถามยอดฮิตที่ถามบ่อย</span>
              </div>

              <div className="suggested-chips-grid">
                {SUGGESTED_QUESTIONS.map((qText) => (
                  <button
                    key={qText}
                    type="button"
                    className="suggested-chip"
                    onClick={() => handleSend(qText)}
                  >
                    <span className="suggested-chip-text">{qText}</span>
                    <span className="suggested-chip-arrow" aria-hidden="true">
                      <Icon name="chevronRight" size={16} />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>

        {hasMessages && (
          <div className="chat-feed">
            {messages.map((msg) =>
              msg.sender === "user" ? (
                <div key={msg.id} className="message-row user-row">
                  <div className="user-bubble-wrap">
                    <div className="user-bubble">{msg.text}</div>
                    <span className="message-time right">{msg.time}</span>
                  </div>
                  <div className="msg-avatar user-avatar" aria-hidden="true">
                    <Icon name="user" size={18} />
                  </div>
                </div>
              ) : (
                <div key={msg.id} className="message-row ai-row">
                  <div className="msg-avatar ai-avatar" aria-hidden="true">
                    <Icon name="heartRibbon" size={20} />
                  </div>
                  <div className="ai-bubble-wrap">
                    <div className="ai-bubble">
                      <div className="ai-guide-content">
                        <p className="ai-text">{msg.payload.introLines[0]}</p>
                        <p className="ai-text">{msg.payload.introLines[1]}</p>

                        <div className="guide-subcards-list">
                          {(msg.payload.cards || TOPIC_CARD_SETS.weightLoss).map((card) => (
                            <button
                              key={card.id}
                              type="button"
                              className="guide-subcard"
                              onClick={() => handleSend(card.prompt)}
                            >
                              <span className={`guide-subcard-icon subicon-${card.variant}`}>
                                <Icon name={card.icon} size={24} />
                              </span>
                              <span className="guide-subcard-text">
                                <span className="guide-subcard-title">{card.title}</span>
                                <span className="guide-subcard-desc">{card.desc}</span>
                              </span>
                              <span className="guide-subcard-arrow" aria-hidden="true">
                                <Icon name="chevronRight" size={18} />
                              </span>
                            </button>
                          ))}
                        </div>

                        <p className="ai-text ai-outro">{msg.payload.outroText}</p>
                      </div>
                    </div>
                    <span className="message-time left">{msg.time}</span>
                  </div>
                </div>
              )
            )}
            <div ref={feedEndRef} />
          </div>
        )}
      </main>

      <footer className="chat-composer-bar">
        <div className="chat-composer-inner">
          <button
            type="button"
            className="mic-btn"
            aria-label="พูดคุยด้วยเสียง"
            onClick={() => onNavigate("voice")}
          >
            <Icon name="mic" size={21} />
          </button>

          <div className="input-pill">
            <input
              type="text"
              className="chat-input"
              placeholder="พิมพ์คำถามเกี่ยวกับสุขภาพ..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>

          <button
            type="button"
            className={`send-btn ${inputText.trim() ? "is-ready" : ""}`}
            aria-label="ส่งข้อความ"
            onClick={() => handleSend()}
            disabled={!inputText.trim()}
          >
            <Icon name="send" size={20} />
          </button>
        </div>
      </footer>
    </div>
  );
}
