import React, { useState, useRef, useEffect } from 'react';
import '../style/Plan.css';
import '../style/Mobile-Theme.css';
import octopusImg from "../assets/U_Plan.png"; // หรือไฟล์ปลาหมึกตัวอื่นใน assets


/* ---------- Mock Data ---------- */
const initialPlanByDate = {
    '2026-10-02': [
        { id: 1, time: '07:30', iconType: 'food', dotColor: 'green', title: 'ข้าวต้มปลา (พลังงานต่ำ) + น้ำอุ่น', completed: true, showMeta: true },
        { id: 2, time: '08:00', iconType: 'med', dotColor: 'blue', title: 'วิตามินบีรวม 1 เม็ด', completed: true, showMeta: true },
        { id: 3, time: '', iconType: 'med', dotColor: 'none', title: 'ยาแก้ปวด/ลดไข้ (เมื่อมีอาการ)', completed: false, showMeta: false },
        { id: 4, time: '12:00', iconType: 'food', dotColor: 'green', title: 'สลัดอกไก่ย่าง น้ำสลัดงาญี่ปุ่น', completed: false, showMeta: true },
        { id: 5, time: '17:30', iconType: 'exercise', dotColor: 'pink', title: 'เดินเร็ว / จ๊อกกิ้งเบา ๆ 30 นาที', completed: false, showMeta: true },
        { id: 6, time: '', iconType: 'exercise', dotColor: 'none', title: 'ยืดเหยียดกล้ามเนื้อ 10 นาที', completed: false, showMeta: false },
        { id: 7, time: '18:30', iconType: 'food', dotColor: 'green', title: 'แกงจืดเต้าหู้หมูสับ + ข้าวกล้องครึ่งทัพพี', completed: false, showMeta: true },
    ],
    '2026-10-03': [
        { id: 8, time: '08:00', iconType: 'food', dotColor: 'green', title: 'ไข่ต้ม 2 ฟอง + ขนมปังโฮลวีต', completed: false, showMeta: true },
        { id: 9, time: '17:00', iconType: 'exercise', dotColor: 'pink', title: 'โยคะยืดเหยียด 30 นาที', completed: false, showMeta: true },
    ],
};

const THAI_MONTHS = [
    'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
    'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม',
];
const DAY_LABELS = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];

function formatDateKey(year, month, day) {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function formatThaiDate(dateObj) {
    return `${dateObj.getDate()} ${THAI_MONTHS[dateObj.getMonth()]} ${dateObj.getFullYear() + 543}`;
}

function Plan({ onNavigate }) {
    const [viewDate, setViewDate] = useState(new Date(2026, 9, 1));
    const [selectedDate, setSelectedDate] = useState(new Date(2026, 9, 2));
    const [isCalendarOpen, setIsCalendarOpen] = useState(false);
    const [planByDate, setPlanByDate] = useState(initialPlanByDate);
    const [isSynced, setIsSynced] = useState(false);
    const [hasUnread, setHasUnread] = useState(true);

    const pickerRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (pickerRef.current && !pickerRef.current.contains(e.target)) {
                setIsCalendarOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const selectedKey = formatDateKey(
        selectedDate.getFullYear(),
        selectedDate.getMonth(),
        selectedDate.getDate()
    );
    const planItems = planByDate[selectedKey] || [];

    const completedCount = planItems.filter((i) => i.completed).length;
    const totalCount = planItems.length;
    const progressPct = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const firstDayIndex = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const calendarCells = [];
    for (let i = 0; i < firstDayIndex; i++) calendarCells.push(null);
    for (let d = 1; d <= daysInMonth; d++) calendarCells.push(d);

    const handlePrevMonth = () => setViewDate(new Date(year, month - 1, 1));
    const handleNextMonth = () => setViewDate(new Date(year, month + 1, 1));

    const handleSelectDay = (day) => {
        if (!day) return;
        setSelectedDate(new Date(year, month, day));
        setIsCalendarOpen(false);
    };

    const toggleComplete = (id) => {
        setPlanByDate((prev) => ({
            ...prev,
            [selectedKey]: (prev[selectedKey] || []).map((item) =>
                item.id === id ? { ...item, completed: !item.completed } : item
            ),
        }));
    };

    const handleSyncCalendar = () => {
        setIsSynced(true);
        setTimeout(() => setIsSynced(false), 3000);
    };

    const renderIcon = (type) => {
        if (type === 'food') {
            return (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path d="M3 12h18c0 4.97-4.03 9-9 9s-9-4.03-9-9z" fill="#2fb872" />
                    <path d="M3 12h18" stroke="#1fa363" strokeWidth="1.6" strokeLinecap="round" />
                    <path d="M8.5 11c0-3 2-5 4-5s4 2 4 5" fill="#4cd18a" />
                    <path d="M12 6c1.2 0 2.2.8 2.6 2" stroke="#1fa363" strokeWidth="1.4" strokeLinecap="round" />
                    <circle cx="8.2" cy="5.2" r="1.1" fill="#ff8c2e" />
                    <circle cx="15.6" cy="4.6" r="1.1" fill="#ff8c2e" />
                    <path d="M6 8.5l.6.6M18 8l-.6.6" stroke="#2fb872" strokeWidth="1.3" strokeLinecap="round" />
                </svg>
            );
        }
        if (type === 'med') {
            return (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <rect x="4" y="9" width="16" height="8" rx="4" transform="rotate(-35 12 13)" fill="#38bdf8" />
                    <path d="M9.2 14.2l4.4-3.1" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
                    <path d="M13.6 11.1l2.1-1.5a4 4 0 0 1 2.5 6.9l-2.1 1.5" fill="#7dd3fc" />
                    <circle cx="16.5" cy="17.5" r="2.6" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1.3" />
                    <path d="M15.2 17.5h2.6" stroke="#38bdf8" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
            );
        }
        if (type === 'exercise') {
            return (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path d="M7 7l10 10" stroke="#f75a9e" strokeWidth="3" strokeLinecap="round" />
                    <rect x="2.5" y="7.5" width="4.5" height="7" rx="1.6" transform="rotate(-45 4.75 11)" fill="#ff7eb6" />
                    <rect x="4.2" y="6" width="3.2" height="6" rx="1.2" transform="rotate(-45 5.8 9)" fill="#f75a9e" />
                    <rect x="16.5" y="9.5" width="4.5" height="7" rx="1.6" transform="rotate(-45 18.75 13)" fill="#ff7eb6" />
                    <rect x="17.2" y="11.2" width="3.2" height="6" rx="1.2" transform="rotate(-45 18.8 14.2)" fill="#f75a9e" />
                </svg>
            );
        }
        return null;
    };

    return (
        <div className="plan-page">
            <div className="plan-container">

                {/* ===== HEADER ===== */}
                <header className="chat-topbar">
                    <div
                        className="topbar-brand"
                        role="button"
                        tabIndex={0}
                        onClick={() => onNavigate && onNavigate('home')}
                        onKeyDown={(e) => e.key === 'Enter' && onNavigate && onNavigate('home')}
                    >
                        <span className="topbar-brand-badge" aria-hidden="true">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <defs>
                                    <linearGradient id="hcHeartGradPlan" x1="2" y1="3" x2="22" y2="21" gradientUnits="userSpaceOnUse">
                                        <stop offset="0%" stopColor="#9D6BFF" />
                                        <stop offset="100%" stopColor="#5C2CA8" />
                                    </linearGradient>
                                </defs>
                                <path
                                    d="M12 20.6l-1.35-1.22C5.4 14.65 2 11.55 2 7.85 2 5.1 4.15 3 6.9 3c1.65 0 3.24.77 4.25 1.98L12 6l.85-1.02C13.86 3.77 15.45 3 17.1 3 19.85 3 22 5.1 22 7.85c0 3.7-3.4 6.8-8.65 11.53L12 20.6z"
                                    stroke="url(#hcHeartGradPlan)"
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
                        </span>
                        <span className="topbar-brand-title">HealthChat AI</span>
                    </div>

                    <div className="header-actions">
                        <button
                            type="button"
                            className="icon-btn"
                            aria-label="การแจ้งเตือน"
                            onClick={() => setHasUnread(false)}
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                            </svg>
                            {hasUnread && <span className="notif-dot" />}
                        </button>
                        <button
                            type="button"
                            className="avatar-btn"
                            aria-label="โปรไฟล์ผู้ใช้"
                            onClick={() => onNavigate && onNavigate('profile')}
                        >
                            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="8" r="4" />
                                <path d="M5 20a7 7 0 0 1 14 0" />
                            </svg>
                        </button>
                    </div>
                </header>

                {/* ===== HERO ===== */}
                <section className="plan-hero">
                    <div className="plan-hero-text">
                        <span className="hero-eyebrow">HEALTHCHAT AI / PLAN</span>
                        <h1 className="hero-title-with-icon">
                            <span className="hero-title-icon" aria-hidden="true">
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="4" width="18" height="18" rx="3" />
                                    <path d="M8 2v4M16 2v4M3 10h18M9 16l2 2 4-4" />
                                </svg>
                            </span>
                            <span>แผนดูแลสุขภาพประจำวัน</span>
                        </h1>
                        <p>จัดตารางการดูแลสุขภาพ ทั้งการรับประทานอาหารและการออกกำลังกายในแต่ละวัน</p>
                    </div>

                    <img
                        src={octopusImg}
                        alt="HealthChat AI"
                        className="plan-octopus"
                    />
                </section>

                {/* ===== TOOLBAR ===== */}
                <div className="plan-toolbar">
                    <div className="date-picker-wrapper" ref={pickerRef}>
                        <button
                            type="button"
                            className={`date-picker-trigger ${isCalendarOpen ? 'open' : ''}`}
                            onClick={() => setIsCalendarOpen((prev) => !prev)}
                        >
                            <span className="date-trigger-icon">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8152C7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                    <line x1="16" y1="2" x2="16" y2="6"></line>
                                    <line x1="8" y1="2" x2="8" y2="6"></line>
                                    <line x1="3" y1="10" x2="21" y2="10"></line>
                                </svg>
                            </span>
                            <span className="date-trigger-text">{formatThaiDate(selectedDate)}</span>
                            <svg
                                className={`chevron-icon ${isCalendarOpen ? 'rotated' : ''}`}
                                width="16" height="16" viewBox="0 0 24 24"
                                fill="none" stroke="#6b627d" strokeWidth="2.2"
                                strokeLinecap="round" strokeLinejoin="round"
                            >
                                <polyline points="6 9 12 15 18 9"></polyline>
                            </svg>
                        </button>

                        {isCalendarOpen && (
                            <div className="calendar-popover">
                                <div className="calendar-header">
                                    <button type="button" className="cal-nav-btn" onClick={handlePrevMonth} aria-label="เดือนก่อนหน้า">‹</button>
                                    <h3 className="calendar-month-title">{THAI_MONTHS[month]} {year + 543}</h3>
                                    <button type="button" className="cal-nav-btn" onClick={handleNextMonth} aria-label="เดือนถัดไป">›</button>
                                </div>

                                <div className="calendar-weekdays">
                                    {DAY_LABELS.map((label) => (
                                        <div key={label} className="weekday-label">{label}</div>
                                    ))}
                                </div>

                                <div className="calendar-days-grid">
                                    {calendarCells.map((day, idx) => {
                                        if (!day) return <div key={`empty-${idx}`} className="calendar-day empty"></div>;
                                        const cellKey = formatDateKey(year, month, day);
                                        const isSelected = cellKey === selectedKey;
                                        const hasPlan = (planByDate[cellKey] || []).length > 0;

                                        return (
                                            <button
                                                key={cellKey}
                                                type="button"
                                                className={`calendar-day ${isSelected ? 'selected' : ''} ${hasPlan ? 'has-plan' : ''}`}
                                                onClick={() => handleSelectDay(day)}
                                            >
                                                <span>{day}</span>
                                                {hasPlan && <span className="day-dot"></span>}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </div>

                    <button
                        type="button"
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

                {/* ===== SECTION TITLE + PROGRESS ===== */}
                <div className="plan-title-row">
                    <h2 className="plan-section-title">
                        รายละเอียดแผนวันที่ {formatThaiDate(selectedDate)}
                    </h2>
                    {totalCount > 0 && (
                        <div className="plan-progress-pill" title={`${completedCount}/${totalCount} สำเร็จ`}>
                            <div className="progress-pill-bar">
                                <div className="progress-pill-fill" style={{ width: `${progressPct}%` }} />
                            </div>
                            <span className="progress-pill-text">{completedCount}/{totalCount}</span>
                        </div>
                    )}
                </div>

                {/* ===== PLAN CARD ===== */}
                <section className="plan-card">
                    <div className="plan-card-header">
                        <div className="plan-card-header-left">
                            <span className="plan-card-icon">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M9 11l3 3L22 4" />
                                    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                                </svg>
                            </span>
                            <h3>แผนสุขภาพวันนี้</h3>
                        </div>
                        {totalCount > 0 && (
                            <span className="plan-card-badge">{progressPct}% สำเร็จ</span>
                        )}
                    </div>

                    {planItems.length === 0 ? (
                        <div className="empty-plan">
                            <div className="empty-plan-icon">
                                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="4" width="18" height="18" rx="3" />
                                    <path d="M8 2v4M16 2v4M3 10h18M12 14v4M10 16h4" />
                                </svg>
                            </div>
                            <p>ยังไม่มีแผนดูแลสุขภาพในวันนี้</p>
                            <span className="empty-plan-hint">ลองให้ AI ช่วยแนะนำแผนที่เหมาะกับคุณ</span>
                        </div>
                    ) : (
                        <div className="timeline-list">
                            {planItems.map((item, index) => (
                                <div
                                    key={item.id}
                                    className={`timeline-row ${item.completed ? 'is-completed' : ''}`}
                                    onClick={() => toggleComplete(item.id)}
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') toggleComplete(item.id); }}
                                >
                                    <div className="timeline-left">
                                        <div className="timeline-icon">
                                            {item.showMeta ? renderIcon(item.iconType) : null}
                                        </div>
                                        <span className="timeline-time">{item.time || '—'}</span>
                                    </div>

                                    <div className="timeline-track">
                                        {index !== planItems.length - 1 && <div className="track-line"></div>}
                                        {item.showMeta && <span className={`track-dot dot-${item.dotColor}`}></span>}
                                    </div>

                                    <div className="timeline-content">
                                        <span className="timeline-title">{item.title}</span>
                                        {item.completed && <span className="timeline-done-tag">เสร็จแล้ว</span>}
                                    </div>

                                    <button
                                        type="button"
                                        className={`check-circle ${item.completed ? 'checked' : ''}`}
                                        aria-label="ทำเครื่องหมายว่าเสร็จแล้ว"
                                        onClick={(e) => { e.stopPropagation(); toggleComplete(item.id); }}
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
                    )}
                </section>

                {/* ===== AI ADJUST BUTTON ===== */}
                <button
                    type="button"
                    className="ai-adjust-btn"
                    onClick={() => onNavigate && onNavigate('chat')}
                >
                    <span className="ai-adjust-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-10 9H8V9h2v2zm4 0h-2V9h2v2zm4 0h-2V9h2v2z" />
                        </svg>
                    </span>
                    <span>ให้ AI ช่วยปรับแผนดูแลสุขภาพประจำวัน</span>
                    <svg className="ai-adjust-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                </button>

            </div>
        </div>
    );
}

export default Plan;
