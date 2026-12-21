import React, { useState } from 'react';
import '../style/History.css';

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

// รับ props onNavigate จาก App.js
function History({ onNavigate }) {
    const [activeTab, setActiveTab] = useState('all'); // 'all' | 'ai' | 'doctor'
    const [historyList, setHistoryList] = useState(initialHistoryData);

    // ฟังก์ชันลบรายการ
    const handleDelete = (id, e) => {
        e.stopPropagation(); // กันไม่ให้กดปุ่มลบแล้วเด้งไปหน้าแชท
        setHistoryList((prev) => prev.filter((item) => item.id !== id));
    };

    // ฟังก์ชันกดที่การ์ดแล้วเด้งไปหน้าแชท (ถ้าต้องการ)
    const handleCardClick = () => {
        if (onNavigate) {
            onNavigate('chat');
        }
    };

    // กรองข้อมูลตามแท็บที่เลือก
    const filteredList = historyList.filter((item) => {
        if (activeTab === 'all') return true;
        return item.type === activeTab;
    });

    // จัดกลุ่มข้อมูลตามวันที่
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
            <div className="mobile-container">
                {/* Header ด้านบน */}
                <header className="history-header">
                    <div className="brand-section">
                        <div className="brand-logo">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path
                                    d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                                    stroke="#7b52ab"
                                    strokeWidth="2.2"
                                    fill="none"
                                />
                                <circle cx="9.5" cy="9" r="1" fill="#7b52ab" />
                                <circle cx="14.5" cy="9" r="1" fill="#7b52ab" />
                            </svg>
                        </div>
                        <span className="brand-name">HealthChat AI</span>
                    </div>

                    <div className="header-actions">
                        <button className="notif-btn" aria-label="Notifications">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                                <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                            </svg>
                            <span className="notif-dot"></span>
                        </button>
                        <img
                            src="https://api.dicebear.com/9.x/adventurer/svg?seed=Felix"
                            alt="Profile"
                            className="header-avatar"
                            onClick={() => onNavigate && onNavigate('profile')}
                            style={{ cursor: 'pointer' }}
                        />
                    </div>
                </header>

                {/* ส่วน Hero (หัวข้อ + รูปมาสคอต) */}
                <section className="history-hero">
                    <div className="hero-text">
                        <h1>
                            ประวัติ
                            <br />
                            การสนทนา
                        </h1>
                        <p>
                            ย้อนดูคำแนะนำสุขภาพ
                            <br />
                            และสถานะการปรึกษาของคุณ
                        </p>
                    </div>
                    <div className="hero-mascot">
                        <img
                            src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png"
                            alt="HealthChat AI Mascot"
                        />
                    </div>
                </section>

                {/* แท็บตัวกรอง */}
                <div className="filter-tabs">
                    <button
                        className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
                        onClick={() => setActiveTab('all')}
                    >
                        ทั้งหมด
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'ai' ? 'active' : ''}`}
                        onClick={() => setActiveTab('ai')}
                    >
                        คุยกับ AI
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'doctor' ? 'active' : ''}`}
                        onClick={() => setActiveTab('doctor')}
                    >
                        ส่งต่อแพทย์
                    </button>
                </div>

                {/* รายการประวัติการสนทนา */}
                <main className="history-list">
                    {Object.keys(groupedHistory).length === 0 ? (
                        <div className="empty-state">ไม่มีประวัติการสนทนาในหมวดหมู่นี้</div>
                    ) : (
                        Object.entries(groupedHistory).map(([dateGroup, items]) => (
                            <div key={dateGroup} className="date-section">
                                <h2 className="date-label">{dateGroup}</h2>
                                {items.map((item) => (
                                    <div
                                        key={item.id}
                                        className="history-card"
                                        onClick={handleCardClick}
                                        style={{ cursor: 'pointer' }}
                                    >
                                        <div className="card-content">
                                            <span className="card-time">{item.time}</span>
                                            <h3 className="card-title">{item.title}</h3>
                                            <p className="card-preview">{item.preview}</p>
                                        </div>
                                        <button
                                            className="delete-btn"
                                            onClick={(e) => handleDelete(item.id, e)}
                                            aria-label="ลบรายการ"
                                        >
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="#ea4335">
                                                <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" />
                                            </svg>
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

export default History;