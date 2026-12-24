import React, { useState } from 'react';
import '../style/History.css';
import octopusImg from '../assets/U_History.png';
import logoImg from '../assets/Logo.png';

// ข้อมูลจำลอง (Mock Data)
const initialHistoryData = [
    {
        id: 1,
        dateGroup: 'วันนี้',
        time: '10:35 น.',
        title: 'ปวดหัวมีไข้ต่ำ',
        preview: 'อาการปวดหัวตื้อ ๆ ร่วมกับไข้ต่ำ 2 วัน...',
        type: 'ai',
    },
    {
        id: 2,
        dateGroup: 'วันนี้',
        time: '08:56 น.',
        title: 'วางแผนอาหารลดน้ำหนัก 7 วัน',
        preview: 'แนะนำการรับประทานอาหาร คุมแคลอรี...',
        type: 'ai',
    },
    {
        id: 3,
        dateGroup: '1 ต.ค.',
        time: '15:55 น.',
        title: 'สอบถามวิธีทานยาพาราเซตามอล',
        preview: 'เงื่อนไขการทานยา ก่อน/หลังอาหาร และการใช้งาน...',
        type: 'ai',
    },
    {
        id: 4,
        dateGroup: '1 ต.ค.',
        time: '11:14 น.',
        title: 'ตารางออกกำลังกายลดพุง',
        preview: 'ท่าออกกำลังกายเบื้องต้น คาร์ดิโอ 30 นาที...',
        type: 'ai',
    },
    {
        id: 5,
        dateGroup: '20 พ.ย.',
        time: '12:35 น.',
        title: 'อาการแน่นหน้าอกเบื้องต้น',
        preview: 'ระบบคัดกรองความเสี่ยงเบื้องต้น...',
        type: 'doctor',
    },
    {
        id: 6,
        dateGroup: '20 พ.ย.',
        time: '09:53 น.',
        title: 'ปวดท้องด้านซ้ายเป็นเพราะอะไร',
        preview: 'เกิดได้จากหลายสาเหตุ ตั้งแต่ปัญหาเล็กน้อย...',
        type: 'ai',
    },
];

function HistoryIcon({ name, size = 20 }) {
    const props = {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: '2.1',
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': 'true',
    };

    switch (name) {
        case 'history':
            return (
                <svg {...props}>
                    <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                    <path d="M3 3v5h5" />
                    <path d="M12 7v5l3 3" />
                </svg>
            );
        case 'ai':
            return (
                <svg {...props}>
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    <path d="M8 10h.01" />
                    <path d="M12 10h.01" />
                    <path d="M16 10h.01" />
                </svg>
            );
        case 'doctor':
            return (
                <svg {...props}>
                    <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" />
                    <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4" />
                    <circle cx="20" cy="10" r="2" />
                </svg>
            );
        case 'search':
            return (
                <svg {...props}>
                    <circle cx="11" cy="11" r="7" />
                    <path d="m21 21-4.35-4.35" />
                </svg>
            );
        case 'trash':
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

function History({ onNavigate }) {
    const [activeTab, setActiveTab] = useState('all'); // 'all' | 'ai' | 'doctor'
    const [searchQuery, setSearchQuery] = useState('');
    const [historyList, setHistoryList] = useState(initialHistoryData);
    const [hasUnread, setHasUnread] = useState(true);

    const handleDelete = (id, e) => {
        e.stopPropagation();
        setHistoryList((prev) => prev.filter((item) => item.id !== id));
    };

    const handleCardClick = () => {
        if (onNavigate) {
            onNavigate('chat');
        }
    };

    const filteredList = historyList.filter((item) => {
        const matchesTab = activeTab === 'all' || item.type === activeTab;
        const q = searchQuery.trim().toLowerCase();
        const matchesSearch =
            !q ||
            item.title.toLowerCase().includes(q) ||
            item.preview.toLowerCase().includes(q);
        return matchesTab && matchesSearch;
    });

    const groupedHistory = filteredList.reduce((groups, item) => {
        const group = item.dateGroup;
        if (!groups[group]) {
            groups[group] = [];
        }
        groups[group].push(item);
        return groups;
    }, {});

    return (
        <div className="history-page">
            {/* Header ด้านบน (ซ่อนบนเดสก์ท็อปเพื่อไม่ให้ดันช่องว่างด้านบน) */}
            <header className="chat-topbar">
                <div
                    className="topbar-brand"
                    role="button"
                    tabIndex={0}
                    onClick={() => onNavigate && onNavigate('home')}
                    onKeyDown={(e) => e.key === 'Enter' && onNavigate && onNavigate('home')}
                >
                    <span className="topbar-brand-badge" aria-hidden="true">
                        <img src={logoImg} alt="HealthChat AI Logo" className="topbar-logo-img" />
                    </span>
                    <span className="topbar-brand-title">HealthChat AI</span>
                </div>

                <div className="header-actions">
                    <button
                        type="button"
                        className="icon-btn"
                        aria-label="การแจ้งเตือน"
                        onClick={() => {
                            setHasUnread(false);
                            onNavigate && onNavigate('notifications');
                        }}
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                        </svg>
                        {hasUnread && <span className="notif-dot" />}
                    </button>
                </div>
            </header>

            <div className="history-body">
                {/* ส่วน Hero */}
                <section className="history-hero-block">
                    <div className="welcome-hero-row">
                        <div className="welcome-copy">
                            <span className="chat-eyebrow">บันทึกทุกคำปรึกษาสุขภาพของคุณไว้ที่นี่</span>
                            <h1 className="empty-title">
                                <span className="empty-title-icon" aria-hidden="true">
                                    <HistoryIcon name="history" size={28} />
                                </span>
                                <span>ประวัติการสนทนา</span>
                            </h1>
                            <p className="empty-subtitle">ย้อนดูคำแนะนำสุขภาพและสถานะการปรึกษาของคุณ</p>
                        </div>

                        <img
                            src={octopusImg}
                            alt="HealthChat AI"
                            className="history-octopus"
                        />
                    </div>
                </section>

                {/* แถบค้นหาและตัวกรอง */}
                <div className="controls-bar">
                    <div className="search-box">
                        <span className="search-icon" aria-hidden="true">
                            <HistoryIcon name="search" size={18} />
                        </span>
                        <input
                            type="text"
                            placeholder="ค้นหาหัวข้อหรืออาการที่เคยปรึกษา..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    <div className="filter-tabs" role="tablist" aria-label="ตัวกรองประวัติ">
                        <button
                            type="button"
                            className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
                            onClick={() => setActiveTab('all')}
                        >
                            ทั้งหมด
                        </button>
                        <button
                            type="button"
                            className={`tab-btn ${activeTab === 'ai' ? 'active' : ''}`}
                            onClick={() => setActiveTab('ai')}
                        >
                            คุยกับ AI
                        </button>
                        <button
                            type="button"
                            className={`tab-btn ${activeTab === 'doctor' ? 'active' : ''}`}
                            onClick={() => setActiveTab('doctor')}
                        >
                            ส่งต่อแพทย์
                        </button>
                    </div>
                </div>

                {/* รายการประวัติการสนทนา */}
                <main className="history-list">
                    {Object.keys(groupedHistory).length === 0 ? (
                        <div className="empty-state">
                            <div className="empty-icon" aria-hidden="true">
                                <HistoryIcon name="history" size={32} />
                            </div>
                            <p>ไม่มีประวัติการสนทนาในหมวดหมู่นี้</p>
                        </div>
                    ) : (
                        Object.entries(groupedHistory).map(([dateGroup, items]) => (
                            <div key={dateGroup} className="date-section">
                                <h2 className="date-label">{dateGroup}</h2>
                                {items.map((item) => {
                                    const isDoctor = item.type === 'doctor';
                                    return (
                                        <div
                                            key={item.id}
                                            className={`history-card ${isDoctor ? 'is-doctor' : ''}`}
                                            role="button"
                                            tabIndex={0}
                                            onClick={handleCardClick}
                                            onKeyDown={(e) => e.key === 'Enter' && handleCardClick()}
                                        >
                                            <div className="card-left-icon" aria-hidden="true">
                                                <HistoryIcon name={isDoctor ? 'doctor' : 'ai'} size={22} />
                                            </div>
                                            <div className="card-content">
                                                <div className="card-meta">
                                                    <span className="card-time">{item.time}</span>
                                                    <span className={`type-badge ${isDoctor ? 'doctor' : ''}`}>
                                                        {isDoctor ? 'ส่งต่อแพทย์' : 'คุยกับ AI'}
                                                    </span>
                                                </div>
                                                <h3 className="card-title">{item.title}</h3>
                                                <p className="card-preview">{item.preview}</p>
                                            </div>
                                            <button
                                                type="button"
                                                className="delete-btn"
                                                onClick={(e) => handleDelete(item.id, e)}
                                                aria-label="ลบรายการ"
                                                title="ลบรายการ"
                                            >
                                                <HistoryIcon name="trash" size={18} />
                                            </button>
                                        </div>
                                    );
                                })}
                            </div>
                        ))
                    )}
                </main>
            </div>
        </div>
    );
}

export default History;