import React from "react";
import "../css/Nav.css";

const NAV_ITEMS = [
    { id: "home", label: "หน้าหลัก" },
    { id: "chat", label: "แชท" },
    { id: "history", label: "ประวัติ" },
    { id: "plan", label: "ดูแผนสุขภาพ" },
    { id: "profile", label: "โปรไฟล์" },
];

function NavIcon({ id, active }) {
    const strokeColor = active ? "#7d4cc4" : "#8b8599";

    switch (id) {
        case "home":
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 10.5L12 3l9 7.5" />
                    <path d="M5 9.5V20h14V9.5" />
                    <path d="M10 20v-6h4v6" />
                </svg>
            );
        case "chat":
            return active ? (
                <svg viewBox="0 0 24 24" fill="#8f62d4" stroke="#6b3bb0" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="3" />
                    <path d="M3.5 6.5L12 13l8.5-6.5" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
                </svg>
            ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="3" />
                    <path d="M3.5 6.5L12 13l8.5-6.5" strokeLinecap="round" />
                </svg>
            );
        case "history":
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                    <path d="M3 3v5h5" />
                    <path d="M12 7v5l3 2" />
                </svg>
            );
        case "plan":
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="3" width="7" height="7" rx="1.5" />
                    <rect x="14" y="3" width="7" height="7" rx="1.5" />
                    <rect x="3" y="14" width="7" height="7" rx="1.5" />
                    <rect x="14" y="14" width="7" height="7" rx="1.5" />
                </svg>
            );
        case "profile":
        default:
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
                </svg>
            );
    }
}

export default function Nav({ activeNav = "chat", onNavigate = () => { } }) {
    return (
        <nav className="health-nav" aria-label="แถบนำทางหลัก">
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
            </div>
        </nav>
    );
}