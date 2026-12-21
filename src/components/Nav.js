import React from "react";
import "../style/Nav.css";

const NAV_ITEMS = [
    { id: "home", label: "หน้าหลัก" },
    { id: "chat", label: "แชท" },
    { id: "history", label: "ประวัติ" },
    { id: "plan", label: "ดูแผนสุขภาพ" },
];

function NavIcon({ id, active }) {
    const strokeColor = active ? "#8b5cf6" : "#c7c2db";

    switch (id) {
        case "home":
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 10.5L12 3l9 7.5" />
                    <path d="M5 9.5V20h14V9.5" />
                    <path d="M10 20v-6h4v6" />
                </svg>
            );
        case "chat":
            return active ? (
                <svg viewBox="0 0 24 24" fill="#8b5cf6" stroke="#ffffff" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="3.2" />
                    <path d="M3.6 6.7L12 13l8.4-6.3" fill="none" stroke="#ffffff" strokeWidth="2.1" strokeLinecap="round" />
                </svg>
            ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="2.1" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="3.2" />
                    <path d="M3.6 6.7L12 13l8.4-6.3" strokeLinecap="round" />
                </svg>
            );
        case "history":
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                    <path d="M3 3v5h5" />
                    <path d="M12 7v5l3 2" />
                </svg>
            );
        case "plan":
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="3" width="7" height="7" rx="1.6" />
                    <rect x="14" y="3" width="7" height="7" rx="1.6" />
                    <rect x="3" y="14" width="7" height="7" rx="1.6" />
                    <rect x="14" y="14" width="7" height="7" rx="1.6" />
                </svg>
            );
        case "profile":
        default:
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
                </svg>
            );
    }
}

export default function Nav({
    activeNav = "chat",
    onNavigate = () => { },
    userName = "สมชาย ใจดี",
    userRole = "สมาชิกทั่วไป",
    avatarUrl = "",
}) {
    const isProfileActive = activeNav === "profile";

    return (
        <nav className="health-nav" aria-label="แถบนำทางหลัก">
            <div className="sidebar-brand">
                <div className="sidebar-brand-logo" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                </div>
                <span className="sidebar-brand-name">HealthChat AI</span>
            </div>

            <div className="health-nav-inner">
                {NAV_ITEMS.map((item) => {
                    const isActive = activeNav === item.id;
                    return (
                        <button
                            key={item.id}
                            type="button"
                            className={`health-nav-item ${isActive ? "is-active" : ""}`}
                            aria-current={isActive ? "page" : undefined}
                            onClick={() => onNavigate(item.id)}
                        >
                            <span className="health-nav-icon">
                                <NavIcon id={item.id} active={isActive} />
                            </span>
                            <span className="health-nav-label">{item.label}</span>
                        </button>
                    );
                })}

                <button
                    type="button"
                    className={`health-nav-item mobile-profile-item ${isProfileActive ? "is-active" : ""}`}
                    aria-current={isProfileActive ? "page" : undefined}
                    onClick={() => onNavigate("profile")}
                >
                    <span className="health-nav-icon">
                        <NavIcon id="profile" active={isProfileActive} />
                    </span>
                    <span className="health-nav-label">โปรไฟล์</span>
                </button>
            </div>

            <div className="sidebar-footer-actions">
                <button
                    type="button"
                    className="sidebar-notif-row"
                    aria-label="การแจ้งเตือน"
                    onClick={() => onNavigate("notifications")}
                >
                    <span className="notif-btn">
                        <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#a78bfa"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                            <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                        </svg>
                        <span className="notif-dot"></span>
                    </span>
                    <span className="sidebar-notif-text">การแจ้งเตือน</span>
                    <span className="sidebar-notif-badge">ใหม่</span>
                </button>

                <button
                    type="button"
                    className={`sidebar-profile-card ${isProfileActive ? "is-active" : ""}`}
                    aria-current={isProfileActive ? "page" : undefined}
                    onClick={() => onNavigate("profile")}
                    aria-label={`ไปที่หน้าโปรไฟล์ของ ${userName}`}
                >
                    {avatarUrl ? (
                        <img
                            src={avatarUrl}
                            alt={userName}
                            className="avatar"
                        />
                    ) : (
                        <span className="avatar avatar-svg" aria-hidden="true">
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="#ffffff"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <circle cx="12" cy="8.2" r="3.6" fill="#ffffff" fillOpacity="0.22" />
                                <path d="M5.2 19.5c0-3.3 3-5.7 6.8-5.7s6.8 2.4 6.8 5.7" />
                            </svg>
                        </span>
                    )}
                    <div className="sidebar-profile-meta">
                        <span className="sidebar-profile-name">{userName}</span>
                        <span className="sidebar-profile-role">{userRole}</span>
                    </div>
                </button>
            </div>
        </nav>
    );
}
