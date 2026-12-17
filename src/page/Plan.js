import React, { useState } from 'react';
import '../css/Plan.css';

// ข้อมูลจำลองแผนสุขภาพประจำวัน
const initialPlanData = [
    {
        id: 1,
        time: '07:30',
        iconType: 'food',
        dotColor: 'green',
        title: 'ข้าวต้มปลา (พลังงานต่ำ) + น้ำอุ่น',
        completed: true,
        showMeta: true,
    },
    {
        id: 2,
        time: '08:00',
        iconType: 'med',
        dotColor: 'blue',
        title: 'วิตามินบีรวม 1 เม็ด',
        completed: true,
        showMeta: true,
    },
    {
        id: 3,
        time: '',
        iconType: 'med',
        dotColor: 'none',
        title: 'ยาแก้ปวด/ลดไข้ (เมื่อมีอาการ)',
        completed: false,
        showMeta: false,
    },
    {
        id: 4,
        time: '12:00',
        iconType: 'food',
        dotColor: 'green',
        title: 'สลัดอกไก่ย่าง น้ำสลัดงาญี่ปุ่น',
        completed: false,
        showMeta: true,
    },
    {
        id: 5,
        time: '17:30',
        iconType: 'exercise',
        dotColor: 'pink',
        title: 'เดินเร็ว /จ๊อกกิ้งเบา ๆ 30 นาที',
        completed: false,
        showMeta: true,
    },
    {
        id: 6,
        time: '',
        iconType: 'exercise',
        dotColor: 'none',
        title: 'ยืดเหยียดกล้ามเนื้อ 10 นาที',
        completed: false,
        showMeta: false,
    },
    {
        id: 7,
        time: '18:30',
        iconType: 'food',
        dotColor: 'green',
        title: 'แกงจืดเต้าหู้หมูสับ + ข้าวกล้องครึ่งทัพพี',
        completed: false,
        showMeta: true,
    },
];

function Plan({ onNavigate }) {
    const [selectedDate, setSelectedDate] = useState('2 ตุลาคม 2569');
    const [planItems, setPlanItems] = useState(initialPlanData);
    const [isSynced, setIsSynced] = useState(false);

    // สลับสถานะทำแล้ว / ยังไม่ทำ
    const toggleComplete = (id) => {
        setPlanItems((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, completed: !item.completed } : item
            )
        );
    };

    // จำลองการ Sync กับ Google Calendar
    const handleSyncCalendar = () => {
        setIsSynced(true);
        setTimeout(() => setIsSynced(false), 3000);
    };

    // ไอคอนแยกตามประเภทกิจกรรม
    const renderIcon = (type) => {
        if (type === 'food') {
            return (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M4 11h16c0 4.418-3.582 8-8 8s-8-3.582-8-8z" fill="#10b981" />
                    <path d="M7 11c0-2.5 2-4.5 5-4.5s5 2 5 4.5" stroke="#10b981" strokeWidth="1.8" strokeLinecap="round" />
                    <circle cx="9.5" cy="5.5" r="1.2" fill="#34d399" />
                    <circle cx="14.5" cy="4.5" r="1.2" fill="#34d399" />
                </svg>
            );
        }
        if (type === 'med') {
            return (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <rect x="4" y="9" width="16" height="8" rx="4" transform="rotate(-35 12 13)" fill="#67e8f9" />
                    <path d="M8.5 14.5l4-2.8" stroke="#0891b2" strokeWidth="1.8" strokeLinecap="round" />
                    <circle cx="15" cy="17" r="3" fill="#a5f3fc" stroke="#22d3ee" strokeWidth="1.2" />
                </svg>
            );
        }
        if (type === 'exercise') {
            return (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M6.5 6.5l11 11" stroke="#f472b6" strokeWidth="2.8" strokeLinecap="round" />
                    <rect x="3" y="8" width="4" height="6" rx="1.5" transform="rotate(-45 5 11)" fill="#ec4899" />
                    <rect x="17" y="10" width="4" height="6" rx="1.5" transform="rotate(-45 19 13)" fill="#ec4899" />
                </svg>
            );
        }
        return null;
    };

    return (
        <div className="plan-page">
            {/* แสงฟุ้งตกแต่งพื้นหลัง */}
            <div className="plan-orb plan-orb-1"></div>
            <div className="plan-orb plan-orb-2"></div>

            <div className="plan-container">
                {/* Header ด้านบน */}
                <header className="plan-header">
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
                            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#1e1b2e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
                        />
                    </div>
                </header>

                {/* ส่วน Hero (หัวข้อ + รูปมาสคอต) */}
                <section className="plan-hero">
                    <div className="plan-hero-text">
                        <h1>
                            แผนดูแลสุขภาพ
                            <br />
                            ประจำวัน
                        </h1>
                        <p>
                            จัดตารางการดูแลสุขภาพ
                            <br />
                            ทั้งการรับประทานอาหาร
                            <br />
                            และการออกกำลังกายในแต่ละวัน
                        </p>
                    </div>
                    <div className="plan-hero-mascot">
                        <img
                            src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png"
                            alt="HealthChat AI Mascot"
                        />
                    </div>
                </section>

                {/* แถบเลือกวันที่ + ปุ่ม Sync Google Calendar */}
                <div className="plan-toolbar">
                    <div className="date-picker-box">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        <select
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                            aria-label="เลือกวันที่"
                        >
                            <option value="2 ตุลาคม 2569">2 ตุลาคม 2569</option>
                            <option value="3 ตุลาคม 2569">3 ตุลาคม 2569</option>
                            <option value="4 ตุลาคม 2569">4 ตุลาคม 2569</option>
                        </select>
                    </div>

                    <button
                        className={`sync-btn ${isSynced ? 'synced' : ''}`}
                        onClick={handleSyncCalendar}
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                            <path d="M9 16l2 2 4-4"></path>
                        </svg>
                        <span>{isSynced ? 'ซิงค์เรียบร้อยแล้ว!' : 'Sync กับ Google Calendar'}</span>
                    </button>
                </div>

                {/* หัวข้อรายละเอียดแผน */}
                <h2 className="plan-section-title">รายละเอียดแผนวันที่ {selectedDate}</h2>

                {/* การ์ดไทม์ไลน์แผนสุขภาพ */}
                <section className="plan-card">
                    <div className="plan-card-header">
                        <h3>แผนสุขภาพวันนี้</h3>
                    </div>

                    <div className="timeline-list">
                        {planItems.map((item, index) => (
                            <div
                                key={item.id}
                                className={`timeline-row ${item.completed ? 'is-completed' : ''}`}
                                onClick={() => toggleComplete(item.id)}
                            >
                                {/* ไอคอนประเภท + เวลา */}
                                <div className="timeline-left">
                                    <div className="timeline-icon">
                                        {item.showMeta ? renderIcon(item.iconType) : null}
                                    </div>
                                    <span className="timeline-time">{item.time}</span>
                                </div>

                                {/* เส้นไทม์ไลน์ + จุดสี */}
                                <div className="timeline-track">
                                    {index !== planItems.length - 1 && <div className="track-line"></div>}
                                    {item.showMeta && (
                                        <span className={`track-dot dot-${item.dotColor}`}></span>
                                    )}
                                </div>

                                {/* รายละเอียดกิจกรรม */}
                                <div className="timeline-content">
                                    <span className="timeline-title">{item.title}</span>
                                </div>

                                {/* ปุ่มติ๊กถูก */}
                                <button
                                    type="button"
                                    className={`check-circle ${item.completed ? 'checked' : ''}`}
                                    aria-label="ทำเครื่องหมายว่าเสร็จแล้ว"
                                >
                                    {item.completed && (
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="20 6 9 17 4 12"></polyline>
                                        </svg>
                                    )}
                                </button>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ปุ่มให้ AI ช่วยปรับแผน */}
                <button
                    className="ai-adjust-btn"
                    onClick={() => onNavigate && onNavigate('chat')}
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-10 9H8V9h2v2zm4 0h-2V9h2v2zm4 0h-2V9h2v2z" />
                    </svg>
                    <span>ให้ AI ช่วยปรับแผนดูแลสุขภาพประจำวัน</span>
                </button>
            </div>
        </div>
    );
}

export default Plan;