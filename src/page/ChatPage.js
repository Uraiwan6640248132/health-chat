import React, { useEffect, useRef, useState } from "react";
import "../css/ChatPage.css";

function Icon({ name, size = 20, className = "" }) {
    const props = {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        className,
        "aria-hidden": "true",
    };

    switch (name) {
        case "heart":
            return (
                <svg {...props} fill="currentColor" stroke="none">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
            );
        case "bell":
            return (
                <svg {...props}>
                    <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
            );
        case "user":
            return (
                <svg {...props}>
                    <circle cx="12" cy="8" r="4" />
                    <path d="M5 20a7 7 0 0 1 14 0" />
                </svg>
            );
        case "sparkle":
            return (
                <svg {...props}>
                    <path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z" />
                </svg>
            );
        case "nutrition":
            return (
                <svg {...props}>
                    <path d="M12 2a4 4 0 0 0-4 4v2h8V6a4 4 0 0 0-4-4z" />
                    <path d="M5 10h14l-1.5 9a2 2 0 0 1-2 1.7h-7a2 2 0 0 1-2-1.7L5 10z" />
                </svg>
            );
        case "fitness":
            return (
                <svg {...props}>
                    <path d="M6.5 6.5v11" />
                    <path d="M17.5 6.5v11" />
                    <path d="M3 9.5v5" />
                    <path d="M21 9.5v5" />
                    <path d="M6.5 12h11" />
                </svg>
            );
        case "medication":
            return (
                <svg {...props}>
                    <path d="M10.5 20.5l10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7z" />
                    <path d="M8.5 8.5l7 7" />
                </svg>
            );
        case "mic":
            return (
                <svg {...props}>
                    <rect x="9" y="2" width="6" height="11" rx="3" />
                    <path d="M5 10v1a7 7 0 0 0 14 0v-1" />
                    <path d="M12 18v4" />
                    <path d="M8 22h8" />
                </svg>
            );
        case "send":
            return (
                <svg {...props}>
                    <path d="M22 2L11 13" />
                    <path d="M22 2l-7 20-4-9-9-4 20-7z" />
                </svg>
            );
        case "trash":
            return (
                <svg {...props}>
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
        desc: "เมนูสุขภาพ แคลอรี อาหารครบ 5 หมู่",
        icon: "nutrition",
        variant: "mint",
        prompt: "แนะนำการกินอาหารให้เหมาะสมกับสุขภาพหน่อย",
    },
    {
        id: "fitness",
        label: "ออกกำลังกาย & ฟิตเนส",
        desc: "ตารางออกกำลังกายเริ่มต้น",
        icon: "fitness",
        variant: "rose",
        prompt: "ขอแนวทางการออกกำลังกายเริ่มต้นสำหรับผู้หัดเริ่ม",
    },
    {
        id: "medication",
        label: "การทานยา & วิตามิน",
        desc: "ข้อควรระวังและวิธีทานให้ปลอดภัย",
        icon: "medication",
        variant: "ice",
        prompt: "มีข้อควรระวังในการทานยาหรือวิตามินอย่างไรบ้าง?",
    },
];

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
            text: `รับทราบคำถามเรื่อง "${trimmed}" ครับ กำลังวิเคราะห์ข้อมูลสุขภาพเพื่อให้คำแนะนำที่เหมาะสมกับคุณที่สุดครับ`,
            time: `${nowTime} น.`,
        };

        setMessages((prev) => [...prev, userMsg, aiReply]);
        setInputText("");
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
            {/* แถบปุ่มมุมขวาบน */}
            <header className="chat-topbar">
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
                        <Icon name="bell" size={19} />
                        {hasUnread && <span className="notif-dot" />}
                    </button>
                    <button
                        type="button"
                        className="avatar-btn"
                        aria-label="โปรไฟล์ผู้ใช้"
                        onClick={() => onNavigate("profile")}
                    >
                        <Icon name="user" size={18} />
                    </button>
                </div>
            </header>

            {/* พื้นที่หลัก */}
            <main className="chat-body" aria-label="พื้นที่แชท">
                {!hasMessages ? (
                    <section className="chat-empty-state">
                        <div className="empty-icon-ring" aria-hidden="true">
                            <Icon name="sparkle" size={32} />
                        </div>
                        <h1 className="empty-title">สวัสดี! มีอะไรให้ช่วยเรื่องสุขภาพวันนี้?</h1>
                        <p className="empty-subtitle">
                            พิมพ์คำถามด้านล่าง หรือเลือกหัวข้อที่สนใจเพื่อเริ่มต้นสนทนาได้ทันที
                        </p>

                        <div className="quick-topics-grid">
                            {QUICK_TOPICS.map((topic) => (
                                <button
                                    key={topic.id}
                                    type="button"
                                    className={`topic-card topic-${topic.variant}`}
                                    onClick={() => handleSend(topic.prompt)}
                                >
                                    <div className={`topic-icon-wrap icon-${topic.variant}`}>
                                        <Icon name={topic.icon} size={22} />
                                    </div>
                                    <div className="topic-info">
                                        <span className="topic-label">{topic.label}</span>
                                        <span className="topic-desc">{topic.desc}</span>
                                    </div>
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
                                        <Icon name="user" size={16} />
                                    </div>
                                </div>
                            ) : (
                                <div key={msg.id} className="message-row ai-row">
                                    <div className="msg-avatar ai-avatar" aria-hidden="true">
                                        <Icon name="heart" size={16} />
                                    </div>
                                    <div className="ai-bubble-wrap">
                                        <div className="ai-bubble">
                                            <p className="ai-text">{msg.text}</p>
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

            {/* ช่องพิมพ์ข้อความด้านล่าง */}
            <footer className="chat-composer-bar">
                <div className="chat-composer-inner">
                    <button
                        type="button"
                        className="mic-btn"
                        aria-label="พูดคุยด้วยเสียง"
                        onClick={() => onNavigate("voice")}
                    >
                        <Icon name="mic" size={19} />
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
                        <button
                            type="button"
                            className={`send-btn ${inputText.trim() ? "is-ready" : ""}`}
                            aria-label="ส่งข้อความ"
                            onClick={() => handleSend()}
                            disabled={!inputText.trim()}
                        >
                            <Icon name="send" size={17} />
                        </button>
                    </div>
                </div>
            </footer>
        </div>
    );
}