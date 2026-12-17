import React, { useState } from "react";
import "../css/Profile.css";
import octopusImg from "../assets/octopus-ai.png";

export default function Profile({ onNavigate }) {
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);

    const handleEditProfile = () => {
        alert("เปิดหน้าต่างแก้ไขข้อมูลบัญชี");
    };

    const handleChangePassword = () => {
        alert("เปิดหน้าต่างเปลี่ยนรหัสผ่าน");
    };

    const handleEditHealth = () => {
        alert("เปิดหน้าต่างแก้ไขข้อมูลสุขภาพเบื้องต้น");
    };

    const handleLogout = () => {
        const confirmLogout = window.confirm("คุณต้องการออกจากระบบใช่หรือไม่?");
        if (confirmLogout && onNavigate) {
            onNavigate("home");
        }
    };

    return (
        <div className="profile-page">
            {/* ส่วนหัวและโปรไฟล์ */}
            <header className="profile-hero">
                <div className="profile-hero-content">
                    <h1 className="profile-title">โปรไฟล์ส่วนตัว</h1>

                    <div className="profile-user-row">
                        <div className="avatar-wrapper">
                            <div className="avatar-circle">
                                <span className="avatar-emoji" role="img" aria-label="user">
                                    👩‍🦰
                                </span>
                            </div>
                            <button
                                type="button"
                                className="avatar-camera-btn"
                                aria-label="เปลี่ยนรูปโปรไฟล์"
                                onClick={handleEditProfile}
                            >
                                <svg viewBox="0 0 24 24" width="16" height="16" fill="#7c3aed">
                                    <path d="M9 3L7.17 5H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2h-3.17L15 3H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
                                </svg>
                            </button>
                        </div>

                        <div className="user-meta">
                            <div className="user-name-row">
                                <span className="user-name">Day</span>
                                <button
                                    type="button"
                                    className="icon-edit-btn"
                                    aria-label="แก้ไขชื่อ"
                                    onClick={handleEditProfile}
                                >
                                    <svg viewBox="0 0 24 24" width="16" height="16" fill="#7c3aed">
                                        <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1.003 1.003 0 0 0 0-1.42l-2.34-2.34a1.003 1.003 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.84-1.82z" />
                                    </svg>
                                </button>
                            </div>
                            <span className="user-role-badge">User</span>
                        </div>
                    </div>
                </div>

                <img
                    src={octopusImg}
                    alt="HealthChat AI"
                    className="profile-octopus"
                />
            </header>

            <main className="profile-body">
                {/* การ์ดข้อมูลบัญชี */}
                <section className="profile-card">
                    <h2 className="card-heading">ข้อมูลบัญชี</h2>

                    <div className="account-row">
                        <span className="account-label">อีเมล</span>
                        <span className="account-value">day@email.com</span>
                    </div>
                    <div className="account-row">
                        <span className="account-label">เบอร์โทรศัพท์</span>
                        <span className="account-value">089-123-4567</span>
                    </div>

                    <div className="account-actions">
                        <button
                            type="button"
                            className="btn-purple"
                            onClick={handleEditProfile}
                        >
                            แก้ไขข้อมูลบัญชี
                            <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
                                <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1.003 1.003 0 0 0 0-1.42l-2.34-2.34a1.003 1.003 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.84-1.82z" />
                            </svg>
                        </button>
                        <button
                            type="button"
                            className="btn-purple"
                            onClick={handleChangePassword}
                        >
                            เปลี่ยนรหัสผ่าน
                            <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
                                <path d="M12.65 10C11.83 7.67 9.61 6 7 6c-3.31 0-6 2.69-6 6s2.69 6 6 6c2.61 0 4.83-1.67 5.65-4H17v4h4v-4h2v-4H12.65zM7 14c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" />
                            </svg>
                        </button>
                    </div>
                </section>

                {/* การ์ดข้อมูลสุขภาพเบื้องต้น */}
                <section className="profile-card">
                    <div className="card-heading-row">
                        <h2 className="card-heading">ข้อมูลสุขภาพเบื้องต้น</h2>
                        <button
                            type="button"
                            className="text-edit-btn"
                            onClick={handleEditHealth}
                        >
                            <svg viewBox="0 0 24 24" width="14" height="14" fill="#7c3aed">
                                <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1.003 1.003 0 0 0 0-1.42l-2.34-2.34a1.003 1.003 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.84-1.82z" />
                            </svg>
                            แก้ไข
                        </button>
                    </div>

                    <div className="health-grid">
                        <div className="health-item health-age">
                            <div className="health-icon">
                                <svg viewBox="0 0 24 24" width="26" height="26" fill="#6366f1">
                                    <path d="M12 6c1.11 0 2-.9 2-2 0-.38-.1-.73-.29-1.03L12 0l-1.71 2.97c-.19.3-.29.65-.29 1.03 0 1.1.9 2 2 2zm4.6 9.99l-1.07-1.07-1.08 1.07c-1.3 1.3-3.58 1.31-4.89 0l-1.07-1.07-1.09 1.07C6.75 16.64 5.88 17 4.96 17c-.73 0-1.4-.23-1.96-.61V21c0 .55.45 1 1 1h16c.55 0 1-.45 1-1v-4.61c-.56.38-1.23.61-1.96.61-.92 0-1.79-.36-2.44-1.01zM18 9h-5V7h-2v2H6c-1.66 0-3 1.34-3 3v1.54c0 1.08.88 1.96 1.96 1.96.52 0 1.02-.2 1.38-.57l2.14-2.13 2.13 2.13c.74.74 2.03.74 2.77 0l2.14-2.13 2.13 2.13c.37.37.86.57 1.38.57 1.08 0 1.96-.88 1.96-1.96V12C21 10.34 19.66 9 18 9z" />
                                </svg>
                            </div>
                            <div className="health-info">
                                <span className="health-label">อายุ</span>
                                <strong className="health-value">24 ปี</strong>
                                <span className="health-sub">เกิด 15 พ.ค. 2545</span>
                            </div>
                        </div>

                        <div className="health-item health-body">
                            <div className="health-icon">
                                <svg viewBox="0 0 24 24" width="26" height="26" fill="#4db6ac">
                                    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 9c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z" />
                                </svg>
                            </div>
                            <div className="health-info">
                                <span className="health-label">น้ำหนัก / ส่วนสูง</span>
                                <strong className="health-value">52 กก. / 162 ซม.</strong>
                            </div>
                        </div>

                        <div className="health-item health-allergy">
                            <div className="health-icon">
                                <svg viewBox="0 0 24 24" width="26" height="26" fill="#f06292">
                                    <path d="M4.22 11.29l7.07-7.07c1.56-1.56 4.09-1.56 5.66 0 1.56 1.56 1.56 4.09 0 5.66l-7.07 7.07c-1.56 1.56-4.09 1.56-5.66 0-1.56-1.56-1.56-4.09 0-5.66zm2.83 2.83l4.24-4.24-2.83-2.83-4.24 4.24 2.83 2.83z" />
                                </svg>
                            </div>
                            <div className="health-info">
                                <span className="health-label">ประวัติแพ้ยา</span>
                                <strong className="health-value">ไม่มีประวัติแพ้ยา</strong>
                            </div>
                        </div>

                        <div className="health-item health-disease">
                            <div className="health-icon">
                                <svg viewBox="0 0 24 24" width="26" height="26" fill="#eab308">
                                    <path d="M19 8c-1.1 0-2 .9-2 2 0 .74.4 1.38 1 1.72v2.28c0 2.76-2.24 5-5 5s-5-2.24-5-5v-1.14c2.28-.46 4-2.48 4-4.86V4H9v2h1v2c0 1.66-1.34 3-3 3S4 9.66 4 8V6h1V4H2v4c0 2.38 1.72 4.4 4 4.86V14c0 3.87 3.13 7 7 7s7-3.13 7-7v-2.28c.6-.34 1-.98 1-1.72 0-1.1-.9-2-2-2z" />
                                </svg>
                            </div>
                            <div className="health-info">
                                <span className="health-label">โรคประจำตัว</span>
                                <strong className="health-value">ไม่มีโรคประจำตัว</strong>
                            </div>
                        </div>
                    </div>
                </section>

                {/* การ์ดการแจ้งเตือน */}
                <section className="profile-card notify-card">
                    <div className="notify-left">
                        <div className="notify-icon">
                            <svg viewBox="0 0 24 24" width="22" height="22" fill="#f43f5e">
                                <path d="M12 22c1.1 0 2-.9 2-2h-4a2 2 0 0 0 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
                            </svg>
                        </div>
                        <div>
                            <h2 className="card-heading no-margin">การแจ้งเตือน</h2>
                            <p className="notify-sub">จัดการการแจ้งเตือนต่างๆ</p>
                        </div>
                    </div>

                    <button
                        type="button"
                        role="switch"
                        aria-checked={notificationsEnabled}
                        className={`toggle-switch ${notificationsEnabled ? "is-on" : ""}`}
                        onClick={() => setNotificationsEnabled((prev) => !prev)}
                    >
                        <span className="toggle-thumb" />
                    </button>
                </section>

                {/* การ์ดข้อกำหนดและข้อจำกัดของ AI */}
                <section className="profile-card">
                    <div className="terms-header">
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="#7c3aed">
                            <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
                        </svg>
                        <h2 className="card-heading no-margin">ข้อกำหนดและข้อจำกัดของ AI</h2>
                    </div>
                    <ul className="terms-list">
                        <li>AI ให้คำแนะนำและคัดกรองเบื้องต้นเท่านั้น</li>
                        <li>ไม่ใช่การวินิจฉัยหรือการรักษาแทนแพทย์</li>
                        <li>กรณีฉุกเฉิน/อาการรุนแรง ระบบจะส่งต่อเจ้าหน้าที่ทันที</li>
                    </ul>
                </section>

                {/* ปุ่มออกจากระบบ */}
                <div className="logout-wrapper">
                    <button
                        type="button"
                        className="logout-btn"
                        onClick={handleLogout}
                    >
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                            <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z" />
                        </svg>
                        ออกจากระบบ
                    </button>
                </div>

                <p className="app-version">เวอร์ชัน 1.0.0 &nbsp; HealthChat AI</p>
            </main>
        </div>
    );
}