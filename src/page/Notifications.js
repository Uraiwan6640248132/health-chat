import React, { useState } from 'react';
import '../style/Notifications.css';
import octopusImg from '../assets/U_Notifications.png';
import logoImg from '../assets/Logo.png';

const initialNotifications = [
    {
        id: 1,
        dateGroup: 'วันนี้',
        time: '10:40 น.',
        title: 'แพทย์ตอบกลับเคส “อาการแน่นหน้าอกเบื้องต้น”',
        preview: 'มีการอัปเดตคำแนะนำและนัดติดตามอาการเพิ่มเติมในห้องแชท',
        type: 'doctor',
        unread: true,
    },
    {
        id: 2,
        dateGroup: 'วันนี้',
        time: '08:00 น.',
        title: 'แจ้งเตือนทานยาและดื่มน้ำตามแผน',
        preview: 'ถึงเวลาดูแลสุขภาพประจำวัน อย่าลืมบันทึกความคืบหน้าของคุณ',
        type: 'reminder',
        unread: true,
    },
    {
        id: 3,
        dateGroup: 'เมื่อวาน',
        time: '18:20 น.',
        title: 'สรุปผลปรึกษา AI พร้อมแล้ว',
        preview: 'ระบบจัดเก็บคำแนะนำจากหัวข้อ “ปวดหัวมีไข้ต่ำ” ลงในประวัติเรียบร้อย',
        type: 'system',
        unread: false,
    },
    {
        id: 4,
        dateGroup: '20 พ.ย.',
        time: '13:05 น.',
        title: 'ส่งต่อข้อมูลให้แพทย์เรียบร้อย',
        preview: 'ประวัติอาการเบื้องต้นถูกส่งไปยังคิวคัดกรองของทีมแพทย์แล้ว',
        type: 'doctor',
        unread: false,
    },
];

function NotificationIcon({ name, size = 20 }) {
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
        case 'back':
            return (
                <svg {...props}>
                    <path d="m15 18-6-6 6-6" />
                </svg>
            );
        case 'bell':
            return (
                <svg {...props}>
                    <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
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
        case 'reminder':
            return (
                <svg {...props}>
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                </svg>
            );
        case 'system':
            return (
                <svg {...props}>
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    <path d="M12 8v4" />
                    <path d="M12 16h.01" />
                </svg>
            );
        case 'search':
            return (
                <svg {...props}>
                    <circle cx="11" cy="11" r="7" />
                    <path d="m21 21-4.35-4.35" />
                </svg>
            );
        case 'check':
            return (
                <svg {...props}>
                    <path d="M20 6 9 17l-5-5" />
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

function Notifications({ onNavigate, previousPage, onBack }) {
    const [activeTab, setActiveTab] = useState('all'); // 'all' | 'unread' | 'doctor'
    const [searchQuery, setSearchQuery] = useState('');
    const [items, setItems] = useState(initialNotifications);

    const unreadCount = items.filter((n) => n.unread).length;

    const handleBack = () => {
        if (onBack) {
            onBack();
            return;
        }
        if (onNavigate) {
            const target =
                previousPage && previousPage !== 'notifications'
                    ? previousPage
                    : 'home';
            onNavigate(target);
        }
    };

    const handleMarkAllRead = () => {
        setItems((prev) => prev.map((n) => ({ ...n, unread: false })));
    };

    const handleDelete = (id, e) => {
        e.stopPropagation();
        setItems((prev) => prev.filter((n) => n.id !== id));
    };

    const handleCardClick = (item) => {
        setItems((prev) =>
            prev.map((n) => (n.id === item.id ? { ...n, unread: false } : n))
        );
        if (onNavigate) {
            onNavigate(item.type === 'reminder' ? 'plan' : 'chat');
        }
    };

    const filteredItems = items.filter((n) => {
        const matchesTab =
            activeTab === 'all' ||
            (activeTab === 'unread' && n.unread) ||
            (activeTab === 'doctor' && n.type === 'doctor');
        const q = searchQuery.trim().toLowerCase();
        const matchesSearch =
            !q ||
            n.title.toLowerCase().includes(q) ||
            n.preview.toLowerCase().includes(q);
        return matchesTab && matchesSearch;
    });

    const groupedNotifications = filteredItems.reduce((groups, n) => {
        if (!groups[n.dateGroup]) {
            groups[n.dateGroup] = [];
        }
        groups[n.dateGroup].push(n);
        return groups;
    }, {});

    const getBadgeLabel = (type) => {
        if (type === 'doctor') return 'ส่งต่อแพทย์';
        if (type === 'reminder') return 'แจ้งเตือน';
        return 'ระบบ AI';
    };

    return (
        <div className="notifications-page">
            <div className="mobile-container">
                <header className="notif-topbar">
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
                            className="back-page-btn"
                            onClick={handleBack}
                        >
                            <NotificationIcon name="back" size={16} />
                            <span>ย้อนกลับ</span>
                        </button>
                    </div>
                </header>

                <section className="notif-hero">
                    <div className="hero-text">
                        <span className="hero-badge">เช็กอัปเดตสุขภาพได้ทุกวัน</span>
                        <h1 className="hero-title-with-icon">
                            <span className="hero-title-icon" aria-hidden="true">
                                <NotificationIcon name="bell" size={28} />
                            </span>
                            <span>การแจ้งเตือน</span>
                        </h1>
                        <p>ติดตามผลแพทย์ คำแนะนำ AI และแผนดูแล</p>
                    </div>

                    <img
                        src={octopusImg}
                        alt="HealthChat AI"
                        className="notif-octopus"
                    />
                </section>

                <div className="controls-bar">
                    <div className="search-box">
                        <span className="search-icon" aria-hidden="true">
                            <NotificationIcon name="search" size={18} />
                        </span>
                        <input
                            type="text"
                            placeholder="ค้นหาการแจ้งเตือน..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    <div className="filter-row">
                        <div className="filter-tabs" role="tablist" aria-label="ตัวกรองการแจ้งเตือน">
                            <button
                                type="button"
                                className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
                                onClick={() => setActiveTab('all')}
                            >
                                ทั้งหมด
                            </button>
                            <button
                                type="button"
                                className={`tab-btn ${activeTab === 'unread' ? 'active' : ''}`}
                                onClick={() => setActiveTab('unread')}
                            >
                                ยังไม่อ่าน
                            </button>
                            <button
                                type="button"
                                className={`tab-btn ${activeTab === 'doctor' ? 'active' : ''}`}
                                onClick={() => setActiveTab('doctor')}
                            >
                                ส่งต่อแพทย์
                            </button>
                        </div>

                        <button
                            type="button"
                            className="mark-all-btn"
                            onClick={handleMarkAllRead}
                            disabled={unreadCount === 0}
                        >
                            <NotificationIcon name="check" size={16} />
                            <span>อ่านทั้งหมด</span>
                        </button>
                    </div>
                </div>

                <main className="notif-list">
                    {Object.keys(groupedNotifications).length === 0 ? (
                        <div className="empty-state">
                            <div className="empty-icon" aria-hidden="true">
                                <NotificationIcon name="bell" size={32} />
                            </div>
                            <p>ไม่มีการแจ้งเตือนในหมวดหมู่นี้</p>
                        </div>
                    ) : (
                        Object.entries(groupedNotifications).map(([dateGroup, groupItems]) => (
                            <div key={dateGroup} className="date-section">
                                <h2 className="date-label">{dateGroup}</h2>
                                {groupItems.map((item) => (
                                    <div
                                        key={item.id}
                                        className={`notif-card ${item.unread ? 'is-unread' : ''} ${item.type === 'doctor' ? 'is-doctor' : ''}`}
                                        role="button"
                                        tabIndex={0}
                                        onClick={() => handleCardClick(item)}
                                        onKeyDown={(e) => e.key === 'Enter' && handleCardClick(item)}
                                    >
                                        <div className="card-left-icon" aria-hidden="true">
                                            <NotificationIcon name={item.type} size={22} />
                                        </div>
                                        <div className="card-content">
                                            <div className="card-meta">
                                                <span className="card-time">{item.time}</span>
                                                <span className={`type-badge ${item.type === 'doctor' ? 'doctor' : ''}`}>
                                                    {getBadgeLabel(item.type)}
                                                </span>
                                                {item.unread && <span className="unread-pill">ใหม่</span>}
                                            </div>
                                            <h3 className="card-title">{item.title}</h3>
                                            <p className="card-preview">{item.preview}</p>
                                        </div>
                                        <button
                                            type="button"
                                            className="delete-btn"
                                            onClick={(e) => handleDelete(item.id, e)}
                                            aria-label="ลบการแจ้งเตือน"
                                            title="ลบการแจ้งเตือน"
                                        >
                                            <NotificationIcon name="trash" size={18} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        ))
                    )}
                </main>
            </div>
        </div>
    );
}

export default Notifications;