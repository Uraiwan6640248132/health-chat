import React, { useState } from "react";
import "../css/ChatPage.css";

const QUICK_TOPICS = [
    {
        id: "nutrition",
        label: "โภชนาการ & การกิน",
        icon: "🥗",
        variant: "mint",
        prompt: "แนะนำการกินอาหารให้เหมาะสมกับสุขภาพหน่อย",
    },
    {
        id: "fitness",
        label: "ออกกำลังกาย & ฟิตเนส",
        icon: "🏋️",
        variant: "rose",
        prompt: "ขอแนวทางการออกกำลังกายเริ่มต้นสำหรับผู้หัดเริ่ม",
    },
    {
        id: "medication",
        label: "ทานยา",
        icon: "💊",
        variant: "ice",
        prompt: "มีข้อควรระวังในการทานยาหรือวิตามินอย่างไรบ้าง?",
    },
];

const SUGGESTION_CARDS = [
    {
        id: "eat",
        title: "การกิน",
        desc: "เน้นอาหารครบ 5 หมู่ ลดของทอด น้ำตาลสูง และดื่มน้ำให้เพียงพอ",
        icon: "🥗",
        variant: "mint",
    },
    {
        id: "exercise",
        title: "การออกกำลังกาย",
        desc: "เริ่มจากคาร์ดิโอ 20-30 นาที 3-5 วัน/สัปดาห์ เช่น วิ่ง เดินเร็ว ปั่นจักรยาน",
        icon: "🏋️",
        variant: "rose",
    },
    {
        id: "rest",
        title: "การพักผ่อน",
        desc: "นอนให้ได้ 7-9 ชั่วโมง ช่วยให้ฮอร์โมนสมดุล และควบคุมความอยากอาหารได้ดีขึ้น",
        icon: "🛏️",
        variant: "ice",
    },
];

const INITIAL_MESSAGES = [
    {
        id: "m1",
        sender: "user",
        text: "อยากลดน้ำหนักแบบสุขภาพดี ทำยังไงบ้าง?",
        time: "10.00 น.",
    },
    {
        id: "m2",
        sender: "ai",
        intro:
            "ได้เลย! การลดน้ำหนักแบบสุขภาพดี ควรเน้น 3 เรื่องหลัก คือ การกินที่สมดุล การออกกำลังกายสม่ำเสมอ และการพักผ่อนให้เพียงพอ 💪\nนี่คือตัวอย่างแนวทางที่เหมาะกับวัยรุ่น:",
        cards: SUGGESTION_CARDS,
        outro: "อยากให้ช่วยวางแผนเมนูหรือท่าออกกำลังกายให้ไหม? 😊",
        time: "10.00 น.",
    },
];

const NAV_ITEMS = [
    { id: "home", label: "หน้าหลัก", icon: "🏠" },
    { id: "chat", label: "แชท", icon: "✉️" },
    { id: "history", label: "ประวัติ", icon: "↺" },
    { id: "plan", label: "ดูแผนสุขภาพ", icon: "⊞" },
    { id: "profile", label: "โปรไฟล์", icon: "👤" },
];

export default function ChatPage({
    activeNav = "chat",
    onNavigate = () => { },
}) {
    const [messages, setMessages] = useState(INITIAL_MESSAGES);
    const [inputText, setInputText] = useState("");
    const [hasUnread, setHasUnread] = useState(true);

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
            intro: `รับทราบเรื่อง "${trimmed}" ครับ! แนะนำให้เริ่มจากเป้าหมายเล็กๆ ที่ทำได้จริงทุกวัน และติดตามอาการหรือความรู้สึกของร่างกายควบคู่กันไปครับ`,
            cards: SUGGESTION_CARDS,
            outro: "ต้องการเจาะลึกหัวข้อไหนเป็นพิเศษไหมครับ?",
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

    return (
        <div className="chat-page">
            {/* ส่วนบนไล่สีพื้นหลัง */}
            <div className="chat-hero-bg">
                {/* แถบด้านบน (Top Header) */}
                <header className="chat-header">
                    <div className="brand-group">
                        <div className="brand-logo" aria-hidden="true">
                            💜
                        </div>
                        <span className="brand-title">HealthChat AI</span>
                    </div>

                    <div className="header-actions">
                        <button
                            type="button"
                            className="icon-btn notif-btn"
                            aria-label="การแจ้งเตือน"
                            onClick={() => setHasUnread(false)}
                        >
                            <span aria-hidden="true">🔔</span>
                            {hasUnread && <span className="notif-dot" />}
                        </button>
                        <button
                            type="button"
                            className="avatar-btn"
                            aria-label="โปรไฟล์ผู้ใช้"
                            onClick={() => onNavigate("profile")}
                        >
                            <span className="avatar-placeholder">👩🏻‍🎤</span>
                        </button>
                    </div>
                </header>

                {/* คำทักทายและมาสคอต */}
                <section className="greeting-section">
                    <div className="greeting-text">
                        <h1 className="greeting-title">
                            สวัสดี! <span aria-hidden="true">👋</span>
                        </h1>
                        <p className="greeting-subtitle">มีอะไรให้ช่วยเรื่องสุขภาพวันนี้?</p>
                    </div>

                    <div className="mascot-box" aria-hidden="true">
                        <div className="mascot-badge">🐙 AI</div>
                    </div>
                </section>

                {/* ปุ่มหมวดหมู่ด่วน 3 ปุ่ม */}
                <section className="quick-topics" aria-label="หมวดหมู่คำถามสุขภาพ">
                    {QUICK_TOPICS.map((topic) => (
                        <button
                            key={topic.id}
                            type="button"
                            className={`topic-card topic-${topic.variant}`}
                            onClick={() => handleSend(topic.prompt)}
                        >
                            <span className="topic-icon" aria-hidden="true">
                                {topic.icon}
                            </span>
                            <span className="topic-label">{topic.label}</span>
                        </button>
                    ))}
                </section>
            </div>

            {/* พื้นที่แสดงข้อความสนทนา */}
            <main className="chat-feed" aria-label="บทสนทนา">
                {messages.map((msg) =>
                    msg.sender === "user" ? (
                        <div key={msg.id} className="message-row user-row">
                            <div className="user-bubble-wrap">
                                <div className="user-bubble">{msg.text}</div>
                                <span className="message-time right">{msg.time}</span>
                            </div>
                            <div className="msg-avatar user-avatar" aria-hidden="true">
                                👩🏻‍🎤
                            </div>
                        </div>
                    ) : (
                        <div key={msg.id} className="message-row ai-row">
                            <div className="msg-avatar ai-avatar" aria-hidden="true">
                                💜
                            </div>
                            <div className="ai-bubble-wrap">
                                <div className="ai-bubble">
                                    <p className="ai-intro">{msg.intro}</p>

                                    {msg.cards && (
                                        <div className="suggestion-list">
                                            {msg.cards.map((card) => (
                                                <button
                                                    key={card.id}
                                                    type="button"
                                                    className="suggestion-card"
                                                    onClick={() =>
                                                        handleSend(`ขอรายละเอียดเพิ่มเติมเรื่อง "${card.title}"`)
                                                    }
                                                >
                                                    <div
                                                        className={`suggestion-icon-box icon-${card.variant}`}
                                                        aria-hidden="true"
                                                    >
                                                        {card.icon}
                                                    </div>
                                                    <div className="suggestion-content">
                                                        <div className="suggestion-title">{card.title}</div>
                                                        <div className="suggestion-desc">{card.desc}</div>
                                                    </div>
                                                    <span className="suggestion-arrow" aria-hidden="true">
                                                        ›
                                                    </span>
                                                </button>
                                            ))}
                                        </div>
                                    )}

                                    {msg.outro && <p className="ai-outro">{msg.outro}</p>}
                                </div>
                                <span className="message-time left">{msg.time}</span>
                            </div>
                        </div>
                    )
                )}
            </main>

            {/* แถบพิมพ์ข้อความด้านล่าง */}
            <div className="chat-composer-bar">
                <button
                    type="button"
                    className="mic-btn"
                    aria-label="พูดคุยด้วยเสียง"
                    onClick={() => onNavigate("voice")}
                >
                    <span aria-hidden="true">🎙️</span>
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
                        className="send-btn"
                        aria-label="ส่งข้อความ"
                        onClick={() => handleSend()}
                    >
                        <span aria-hidden="true">➤</span>
                    </button>
                </div>
            </div>

            {/* แถบนำทางด้านล่าง (Bottom Navigation) */}
            <nav className="bottom-nav" aria-label="เมนูหลัก">
                {NAV_ITEMS.map((item) => {
                    const isActive = activeNav === item.id;
                    return (
                        <button
                            key={item.id}
                            type="button"
                            className={`nav-item ${isActive ? "is-active" : ""}`}
                            onClick={() => onNavigate(item.id)}
                        >
                            <span className="nav-icon" aria-hidden="true">
                                {item.icon}
                            </span>
                            <span className="nav-label">{item.label}</span>
                        </button>
                    );
                })}
            </nav>
        </div>
    );
}