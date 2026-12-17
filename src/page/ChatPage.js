import React, { useEffect, useRef, useState } from "react";
import octopusImg from "../assets/octopus-ai.png";
import "../css/ChatPage.css";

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
        case "wave":
            return (
                <svg {...props} fill="none">
                    <path
                        d="M7.2 11.5V6.8a1.4 1.4 0 0 1 2.8 0v4.2M10 10.8V5.4a1.4 1.4 0 0 1 2.8 0v5.4M12.8 10.8V6.2a1.4 1.4 0 0 1 2.8 0v5.3M15.6 11.5V8.4a1.4 1.4 0 0 1 2.8 0v5.8c0 3.7-2.7 6.8-6.4 6.8-3.2 0-5.7-2-7.1-4.8l-1.3-2.6a1.3 1.3 0 0 1 2.2-1.2l1.6 2.1"
                        fill="#FBBF24"
                        stroke="#D97706"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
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
        default:
            return null;
    }
}

const QUICK_TOPICS = [
    {
        id: "nutrition",
        label: "โภชนาการ & การกิน",
        icon: "nutrition",
        variant: "mint",
        prompt: "แนะนำการกินอาหารให้เหมาะสมกับสุขภาพหน่อย",
    },
    {
        id: "fitness",
        label: "ออกกำลังกาย\n& ฟิตเนส",
        icon: "fitness",
        variant: "rose",
        prompt: "ขอแนวทางการออกกำลังกายเริ่มต้นสำหรับผู้หัดเริ่ม",
    },
    {
        id: "medication",
        label: "ทานยา",
        icon: "medication",
        variant: "ice",
        prompt: "มีข้อควรระวังในการทานยาหรือวิตามินอย่างไรบ้าง?",
    },
];

const WEIGHT_LOSS_SUBCARDS = [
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
];

function buildAiResponse(promptText) {
    const normalized = promptText.trim();
    if (normalized.includes("ลดน้ำหนัก")) {
        return {
            type: "weightLossGuide",
            introLines: [
                "ได้เลย! การลดน้ำหนักแบบสุขภาพดี ควรเน้น 3 เรื่องหลัก คือ การกินที่สมดุล การออกกำลังกายสม่ำเสมอ และการพักผ่อนให้เพียงพอ",
                "นี่คือตัวอย่างแนวทางที่เหมาะกับวัยรุ่น:",
            ],
            outroText: "อยากให้ช่วยวางแผนเมนูหรือท่าออกกำลังกายให้ไหม?",
        };
    }

    return {
        type: "text",
        text: `รับทราบคำถามเรื่อง "${normalized}" ครับ กำลังวิเคราะห์ข้อมูลสุขภาพเพื่อให้คำแนะนำที่เหมาะสมกับคุณที่สุดครับ`,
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
        <div className="chat-page">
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
                    <button
                        type="button"
                        className="avatar-btn"
                        aria-label="โปรไฟล์ผู้ใช้"
                        onClick={() => onNavigate("profile")}
                    >
                        <Icon name="user" size={19} />
                    </button>
                </div>
            </header>

            <main className="chat-body" aria-label="พื้นที่แชท">
                {!hasMessages ? (
                    <section className="chat-empty-state">
                        <div className="welcome-hero-row">
                            <div className="welcome-copy">
                                <h1 className="empty-title">
                                    สวัสดี!{" "}
                                    <span className="inline-wave" aria-hidden="true">
                                        <Icon name="wave" size={32} />
                                    </span>
                                </h1>
                                <p className="empty-subtitle">มีอะไรให้ช่วยเรื่องสุขภาพวันนี้?</p>
                            </div>

                            <img
                                src={octopusImg}
                                alt="HealthChat AI Mascot"
                                className="empty-mascot-img"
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
                                        <Icon name={topic.icon} size={30} />
                                    </span>
                                    <span className="topic-label">
                                        {topic.label.split("\n").map((line, idx, arr) => (
                                            <React.Fragment key={idx}>
                                                {line}
                                                {idx < arr.length - 1 && <br />}
                                            </React.Fragment>
                                        ))}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </section>
                ) : (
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
                                            {msg.payload?.type === "weightLossGuide" ? (
                                                <div className="ai-guide-content">
                                                    <p className="ai-text">{msg.payload.introLines[0]}</p>
                                                    <p className="ai-text">{msg.payload.introLines[1]}</p>

                                                    <div className="guide-subcards-list">
                                                        {WEIGHT_LOSS_SUBCARDS.map((card) => (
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
                                            ) : (
                                                <p className="ai-text">{msg.payload?.text}</p>
                                            )}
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
