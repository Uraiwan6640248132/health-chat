import React, { useState } from "react";
import "../style/Profile.css";
import octopusImg from "../assets/U_Profile.png";
import '../style/Mobile-Theme.css';


export default function Profile({ onNavigate }) {
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);

    const [account, setAccount] = useState({
        email: "somchai@email.com",
        phone: "089-123-4567",
    });
    const [isEditingAccount, setIsEditingAccount] = useState(false);

    const [health, setHealth] = useState({
        age: "24 ปี",
        birthDate: "เกิด 15 พ.ค. 2545",
        body: "52 กก. / 162 ซม.",
        allergy: "ไม่มีประวัติแพ้ยา",
        disease: "ไม่มีโรคประจำตัว",
    });
    const [isEditingHealth, setIsEditingHealth] = useState(false);

    const [showChangePassword, setShowChangePassword] = useState(false);
    const [passwordForm, setPasswordForm] = useState({
        current: "",
        newPassword: "",
        confirmPassword: "",
    });
    const [showPw, setShowPw] = useState({
        current: false,
        newPassword: false,
        confirmPassword: false,
    });
    const [pwError, setPwError] = useState("");

    const handleEditProfile = () => {
        alert("เปิดหน้าต่างแก้ไขข้อมูลบัญชี");
    };

    const handleToggleEditAccount = () => {
        setIsEditingAccount((prev) => !prev);
    };

    const handleToggleEditHealth = () => {
        setIsEditingHealth((prev) => !prev);
    };

    const handleOpenChangePassword = () => {
        setPasswordForm({ current: "", newPassword: "", confirmPassword: "" });
        setShowPw({ current: false, newPassword: false, confirmPassword: false });
        setPwError("");
        setShowChangePassword(true);
    };

    const handleCloseChangePassword = () => {
        setShowChangePassword(false);
        setPwError("");
    };

    const toggleShowPw = (field) => {
        setShowPw((prev) => ({ ...prev, [field]: !prev[field] }));
    };

    const pw = passwordForm.newPassword;
    const pwRules = {
        length: pw.length >= 8,
        case: /[A-Z]/.test(pw) && /[a-z]/.test(pw),
        number: /[0-9]/.test(pw),
        special: /[^A-Za-z0-9]/.test(pw),
    };

    const handleSavePassword = (e) => {
        e.preventDefault();
        if (!passwordForm.current) {
            setPwError("กรุณากรอกรหัสผ่านปัจจุบัน");
            return;
        }
        if (!pwRules.length || !pwRules.case || !pwRules.number || !pwRules.special) {
            setPwError("กรุณาตั้งรหัสผ่านใหม่ให้ครบตามเงื่อนไข");
            return;
        }
        if (passwordForm.newPassword !== passwordForm.confirmPassword) {
            setPwError("รหัสผ่านใหม่และการยืนยันรหัสผ่านไม่ตรงกัน");
            return;
        }
        alert("เปลี่ยนรหัสผ่านเรียบร้อยแล้ว");
        setShowChangePassword(false);
    };

    const handleLogout = () => {
        const confirmLogout = window.confirm("คุณต้องการออกจากระบบใช่หรือไม่?");
        if (confirmLogout && onNavigate) {
            onNavigate("home");
        }
    };

    const LockIcon = () => (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="#8152C7">
            <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6zm3 11c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" />
        </svg>
    );

    const EyeIcon = ({ visible }) =>
        visible ? (
            <svg viewBox="0 0 24 24" width="18" height="18" fill="#6b7280">
                <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
            </svg>
        ) : (
            <svg viewBox="0 0 24 24" width="18" height="18" fill="#6b7280">
                <path d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46A11.804 11.804 0 0 0 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78 3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z" />
            </svg>
        );

    if (showChangePassword) {
        return (
            <div className="profile-page password-page">
                <header className="pw-header">
                    <button
                        type="button"
                        className="pw-close-btn"
                        aria-label="ปิดหน้าเปลี่ยนรหัสผ่าน"
                        onClick={handleCloseChangePassword}
                    >
                        <svg viewBox="0 0 24 24" width="22" height="22" fill="#8152C7">
                            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                        </svg>
                    </button>
                    <h1 className="pw-header-title">เปลี่ยนรหัสผ่าน</h1>
                </header>

                <main className="pw-body">
                    <form onSubmit={handleSavePassword}>
                        <section className="dash-card pw-card">
                            <span className="hero-badge">SECURITY / PASSWORD</span>
                            <div className="pw-title-row">
                                <div className="icon-soft-box">
                                    <svg viewBox="0 0 24 24" width="20" height="20" fill="#8152C7">
                                        <path d="M12.65 10C11.83 7.67 9.61 6 7 6c-3.31 0-6 2.69-6 6s2.69 6 6 6c2.61 0 4.83-1.67 5.65-4H17v4h4v-4h2v-4H12.65zM7 14c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" />
                                    </svg>
                                </div>
                                <h2 className="pw-card-title">เปลี่ยนรหัสผ่านใหม่</h2>
                            </div>
                            <p className="pw-card-sub">
                                เพื่อความปลอดภัยของบัญชี กรุณากรอกรหัสผ่านปัจจุบันและรหัสผ่านใหม่
                            </p>

                            <div className="pw-field">
                                <label className="pw-label">รหัสผ่านปัจจุบัน</label>
                                <div className="pw-input-wrap">
                                    <span className="pw-input-icon"><LockIcon /></span>
                                    <input
                                        type={showPw.current ? "text" : "password"}
                                        className="pw-input"
                                        placeholder="••••••••••"
                                        value={passwordForm.current}
                                        onChange={(e) =>
                                            setPasswordForm((prev) => ({
                                                ...prev,
                                                current: e.target.value,
                                            }))
                                        }
                                    />
                                    <button
                                        type="button"
                                        className="pw-eye-btn"
                                        onClick={() => toggleShowPw("current")}
                                        aria-label="แสดงหรือซ่อนรหัสผ่านปัจจุบัน"
                                    >
                                        <EyeIcon visible={showPw.current} />
                                    </button>
                                </div>
                                <div className="pw-forgot-row">
                                    <button
                                        type="button"
                                        className="pw-forgot-link"
                                        onClick={() => alert("ส่งลิงก์รีเซ็ตรหัสผ่านไปยังอีเมลของคุณแล้ว")}
                                    >
                                        ลืมรหัสผ่าน?
                                    </button>
                                </div>
                            </div>

                            <div className="pw-field">
                                <label className="pw-label">รหัสผ่านใหม่</label>
                                <div className="pw-input-wrap">
                                    <span className="pw-input-icon"><LockIcon /></span>
                                    <input
                                        type={showPw.newPassword ? "text" : "password"}
                                        className="pw-input"
                                        placeholder="••••••••••"
                                        value={passwordForm.newPassword}
                                        onChange={(e) =>
                                            setPasswordForm((prev) => ({
                                                ...prev,
                                                newPassword: e.target.value,
                                            }))
                                        }
                                    />
                                    <button
                                        type="button"
                                        className="pw-eye-btn"
                                        onClick={() => toggleShowPw("newPassword")}
                                        aria-label="แสดงหรือซ่อนรหัสผ่านใหม่"
                                    >
                                        <EyeIcon visible={showPw.newPassword} />
                                    </button>
                                </div>

                                <ul className="pw-rules">
                                    <li className={pwRules.length ? "is-valid" : ""}>
                                        ตั้งรหัสผ่านอย่างน้อย 8 ตัวอักษร
                                    </li>
                                    <li className={pwRules.case ? "is-valid" : ""}>
                                        มีตัวอักษรพิมพ์ใหญ่และพิมพ์เล็ก (A-Z, a-z)
                                    </li>
                                    <li className={pwRules.number ? "is-valid" : ""}>
                                        มีตัวเลขอย่างน้อย 1 ตัว (0-9)
                                    </li>
                                    <li className={pwRules.special ? "is-valid" : ""}>
                                        มีอักขระพิเศษอย่างน้อย 1 ตัว (เช่น @, #, $)
                                    </li>
                                </ul>
                            </div>

                            <div className="pw-field no-margin">
                                <label className="pw-label">ยืนยันรหัสผ่านใหม่</label>
                                <div className="pw-input-wrap">
                                    <span className="pw-input-icon"><LockIcon /></span>
                                    <input
                                        type={showPw.confirmPassword ? "text" : "password"}
                                        className="pw-input"
                                        placeholder="••••••••••"
                                        value={passwordForm.confirmPassword}
                                        onChange={(e) =>
                                            setPasswordForm((prev) => ({
                                                ...prev,
                                                confirmPassword: e.target.value,
                                            }))
                                        }
                                    />
                                    <button
                                        type="button"
                                        className="pw-eye-btn"
                                        onClick={() => toggleShowPw("confirmPassword")}
                                        aria-label="แสดงหรือซ่อนการยืนยันรหัสผ่านใหม่"
                                    >
                                        <EyeIcon visible={showPw.confirmPassword} />
                                    </button>
                                </div>
                            </div>

                            {pwError && <p className="pw-error">{pwError}</p>}
                        </section>

                        <div className="pw-actions">
                            <button
                                type="button"
                                className="pw-btn-cancel"
                                onClick={handleCloseChangePassword}
                            >
                                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                                    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                                </svg>
                                ยกเลิก
                            </button>
                            <button type="submit" className="pw-btn-save">
                                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                                    <path d="M17 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2V7l-4-4zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm3-10H5V5h10v4z" />
                                </svg>
                                บันทึก
                            </button>
                        </div>
                    </form>
                </main>
            </div>
        );
    }

    return (
        <div className="profile-page">
            {/* Header กลาง */}
            <header className="chat-topbar">
                <div
                    className="topbar-brand"
                    onClick={() => onNavigate && onNavigate("home")}
                    style={{ cursor: "pointer" }}
                >
                    <span className="topbar-brand-badge" aria-hidden="true">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <defs>
                                <linearGradient id="hcHeartGradProfile" x1="2" y1="3" x2="22" y2="21" gradientUnits="userSpaceOnUse">
                                    <stop offset="0%" stopColor="#AF67C9" />
                                    <stop offset="100%" stopColor="#8152C7" />
                                </linearGradient>
                            </defs>
                            <path
                                d="M12 20.6l-1.35-1.22C5.4 14.65 2 11.55 2 7.85 2 5.1 4.15 3 6.9 3c1.65 0 3.24.77 4.25 1.98L12 6l.85-1.02C13.86 3.77 15.45 3 17.1 3 19.85 3 22 5.1 22 7.85c0 3.7-3.4 6.8-8.65 11.53L12 20.6z"
                                stroke="url(#hcHeartGradProfile)"
                                strokeWidth="2.4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M8.4 10.6c1.5 1.8 3.2 2.4 4.8 1.5 1.5-.8 2.4-2.5 3.8-3.8"
                                stroke="#AF67C9"
                                strokeWidth="1.4"
                                strokeLinecap="round"
                            />
                        </svg>
                    </span>
                    <span className="topbar-brand-title">HealthChat AI</span>
                </div>

                <div className="header-actions">
                    <button type="button" className="icon-btn" aria-label="การแจ้งเตือน">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                        </svg>
                        <span className="notif-dot" />
                    </button>
                    <button type="button" className="avatar-btn" aria-label="โปรไฟล์ผู้ใช้">
                        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="8" r="4" />
                            <path d="M5 20a7 7 0 0 1 14 0" />
                        </svg>
                    </button>
                </div>
            </header>

            <main className="profile-body">
                {/* 1. Hero Banner แบบเดียวกับภาพ Dashboard */}
                <section className="dash-card hero-banner">
                    <div className="hero-banner-content">
                        <span className="hero-badge">HEALTHCHAT AI / PROFILE</span>
                        <h1 className="hero-title">โปรไฟล์ส่วนตัว</h1>

                        <div className="profile-user-row">
                            <div className="avatar-wrapper">
                                <div className="avatar-circle">
                                    <div className="avatar-circle">
                                        <svg
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="#ffffff"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            className="avatar-svg-icon"
                                            aria-hidden="true"
                                        >
                                            <circle cx="12" cy="8.2" r="3.6" fill="#ffffff" fillOpacity="0.22" />
                                            <path d="M5.2 19.5c0-3.3 3-5.7 6.8-5.7s6.8 2.4 6.8 5.7" />
                                        </svg>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    className="avatar-camera-btn"
                                    aria-label="เปลี่ยนรูปโปรไฟล์"
                                    onClick={handleEditProfile}
                                >
                                    <svg viewBox="0 0 24 24" width="14" height="14" fill="#8152C7">
                                        <path d="M9 3L7.17 5H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2h-3.17L15 3H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
                                    </svg>
                                </button>
                            </div>

                            <div className="user-meta">
                                <div className="user-name-row">
                                    <span className="user-name">สมชาย ใจดี</span>
                                    <button
                                        type="button"
                                        className="icon-edit-btn"
                                        aria-label="แก้ไขชื่อ"
                                        onClick={handleEditProfile}
                                    >
                                        <svg viewBox="0 0 24 24" width="15" height="15" fill="#8152C7">
                                            <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1.003 1.003 0 0 0 0-1.42l-2.34-2.34a1.003 1.003 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.84-1.82z" />
                                        </svg>
                                    </button>
                                </div>
                                <span className="user-role-badge">สมาชิกทั่วไป</span>
                            </div>
                        </div>
                    </div>

                    <img
                        src={octopusImg}
                        alt="HealthChat AI"
                        className="profile-octopus"
                    />
                </section>

                {/* 2. Section Heading: จัดการบัญชี */}
                <div className="section-heading">
                    <div className="section-icon-box">
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="8" r="4" />
                            <path d="M5 20a7 7 0 0 1 14 0" />
                        </svg>
                    </div>
                    <div>
                        <h2 className="section-title">ข้อมูลบัญชีผู้ใช้</h2>
                        <p className="section-sub">จัดการอีเมล เบอร์โทรศัพท์ และรหัสผ่านของคุณ</p>
                    </div>
                </div>

                {/* การ์ดข้อมูลบัญชี */}
                <section className="dash-card">
                    <span className="card-kicker">ACCOUNT INFORMATION</span>
                    <div className="account-row">
                        <span className="account-label">อีเมล</span>
                        {isEditingAccount ? (
                            <input
                                type="email"
                                className="account-inline-input"
                                value={account.email}
                                onChange={(e) =>
                                    setAccount((prev) => ({ ...prev, email: e.target.value }))
                                }
                            />
                        ) : (
                            <span className="account-value">{account.email}</span>
                        )}
                    </div>

                    <div className="account-row">
                        <span className="account-label">เบอร์โทรศัพท์</span>
                        {isEditingAccount ? (
                            <input
                                type="tel"
                                className="account-inline-input"
                                value={account.phone}
                                onChange={(e) =>
                                    setAccount((prev) => ({ ...prev, phone: e.target.value }))
                                }
                            />
                        ) : (
                            <span className="account-value">{account.phone}</span>
                        )}
                    </div>

                    <div className="account-actions">
                        <button
                            type="button"
                            className="btn-gradient"
                            onClick={handleToggleEditAccount}
                        >
                            {isEditingAccount ? "บันทึกข้อมูลบัญชี" : "แก้ไขข้อมูลบัญชี"}
                            <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
                                <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1.003 1.003 0 0 0 0-1.42l-2.34-2.34a1.003 1.003 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.84-1.82z" />
                            </svg>
                        </button>
                        <button
                            type="button"
                            className="btn-soft"
                            onClick={handleOpenChangePassword}
                        >
                            เปลี่ยนรหัสผ่าน
                            <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
                                <path d="M12.65 10C11.83 7.67 9.61 6 7 6c-3.31 0-6 2.69-6 6s2.69 6 6 6c2.61 0 4.83-1.67 5.65-4H17v4h4v-4h2v-4H12.65zM7 14c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" />
                            </svg>
                        </button>
                    </div>
                </section>

                {/* 3. Section Heading: ข้อมูลสุขภาพ */}
                <div className="section-heading">
                    <div className="section-icon-box">
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                        </svg>
                    </div>
                    <div className="section-heading-flex">
                        <div>
                            <h2 className="section-title">ข้อมูลสุขภาพเบื้องต้น</h2>
                            <p className="section-sub">ข้อมูลพื้นฐานเพื่อช่วยให้ AI วิเคราะห์ได้แม่นยำขึ้น</p>
                        </div>
                        <button
                            type="button"
                            className="btn-outline-pill"
                            onClick={handleToggleEditHealth}
                        >
                            {isEditingHealth ? "บันทึก" : "แก้ไข"}
                            <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor">
                                <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1.003 1.003 0 0 0 0-1.42l-2.34-2.34a1.003 1.003 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.84-1.82z" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Grid 4 การ์ดสุขภาพแบบเดียวกับ Service Cards */}
                <div className="health-grid">
                    <div className="dash-card health-card">
                        <div className="icon-soft-box">
                            <svg viewBox="0 0 24 24" width="22" height="22" fill="#8152C7">
                                <path d="M12 6c1.11 0 2-.9 2-2 0-.38-.1-.73-.29-1.03L12 0l-1.71 2.97c-.19.3-.29.65-.29 1.03 0 1.1.9 2 2 2zm4.6 9.99l-1.07-1.07-1.08 1.07c-1.3 1.3-3.58 1.31-4.89 0l-1.07-1.07-1.09 1.07C6.75 16.64 5.88 17 4.96 17c-.73 0-1.4-.23-1.96-.61V21c0 .55.45 1 1 1h16c.55 0 1-.45 1-1v-4.61c-.56.38-1.23.61-1.96.61-.92 0-1.79-.36-2.44-1.01zM18 9h-5V7h-2v2H6c-1.66 0-3 1.34-3 3v1.54c0 1.08.88 1.96 1.96 1.96.52 0 1.02-.2 1.38-.57l2.14-2.13 2.13 2.13c.74.74 2.03.74 2.77 0l2.14-2.13 2.13 2.13c.37.37.86.57 1.38.57 1.08 0 1.96-.88 1.96-1.96V12C21 10.34 19.66 9 18 9z" />
                            </svg>
                        </div>
                        <div className="health-info">
                            <span className="card-kicker-sm">AGE</span>
                            <strong className="health-value">{health.age}</strong>
                            {isEditingHealth ? (
                                <input
                                    type="text"
                                    className="health-inline-input"
                                    value={health.birthDate}
                                    onChange={(e) =>
                                        setHealth((prev) => ({ ...prev, birthDate: e.target.value }))
                                    }
                                />
                            ) : (
                                <span className="health-sub">{health.birthDate}</span>
                            )}
                        </div>
                    </div>

                    <div className="dash-card health-card">
                        <div className="icon-soft-box">
                            <svg viewBox="0 0 24 24" width="22" height="22" fill="#8152C7">
                                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 9c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z" />
                            </svg>
                        </div>
                        <div className="health-info">
                            <span className="card-kicker-sm">WEIGHT / HEIGHT</span>
                            {isEditingHealth ? (
                                <input
                                    type="text"
                                    className="health-inline-input"
                                    value={health.body}
                                    onChange={(e) =>
                                        setHealth((prev) => ({ ...prev, body: e.target.value }))
                                    }
                                />
                            ) : (
                                <strong className="health-value">{health.body}</strong>
                            )}
                            <span className="health-sub">น้ำหนัก / ส่วนสูง</span>
                        </div>
                    </div>

                    <div className="dash-card health-card">
                        <div className="icon-soft-box">
                            <svg viewBox="0 0 24 24" width="22" height="22" fill="#AF67C9">
                                <path d="M4.22 11.29l7.07-7.07c1.56-1.56 4.09-1.56 5.66 0 1.56 1.56 1.56 4.09 0 5.66l-7.07 7.07c-1.56 1.56-4.09 1.56-5.66 0-1.56-1.56-1.56-4.09 0-5.66zm2.83 2.83l4.24-4.24-2.83-2.83-4.24 4.24 2.83 2.83z" />
                            </svg>
                        </div>
                        <div className="health-info">
                            <span className="card-kicker-sm">DRUG ALLERGY</span>
                            {isEditingHealth ? (
                                <input
                                    type="text"
                                    className="health-inline-input"
                                    value={health.allergy}
                                    onChange={(e) =>
                                        setHealth((prev) => ({ ...prev, allergy: e.target.value }))
                                    }
                                />
                            ) : (
                                <strong className="health-value">{health.allergy}</strong>
                            )}
                            <span className="health-sub">ประวัติแพ้ยา</span>
                        </div>
                    </div>

                    <div className="dash-card health-card">
                        <div className="icon-soft-box">
                            <svg viewBox="0 0 24 24" width="22" height="22" fill="#AF67C9">
                                <path d="M19 8c-1.1 0-2 .9-2 2 0 .74.4 1.38 1 1.72v2.28c0 2.76-2.24 5-5 5s-5-2.24-5-5v-1.14c2.28-.46 4-2.48 4-4.86V4H9v2h1v2c0 1.66-1.34 3-3 3S4 9.66 4 8V6h1V4H2v4c0 2.38 1.72 4.4 4 4.86V14c0 3.87 3.13 7 7 7s7-3.13 7-7v-2.28c.6-.34 1-.98 1-1.72 0-1.1-.9-2-2-2z" />
                            </svg>
                        </div>
                        <div className="health-info">
                            <span className="card-kicker-sm">DISEASE</span>
                            {isEditingHealth ? (
                                <input
                                    type="text"
                                    className="health-inline-input"
                                    value={health.disease}
                                    onChange={(e) =>
                                        setHealth((prev) => ({ ...prev, disease: e.target.value }))
                                    }
                                />
                            ) : (
                                <strong className="health-value">{health.disease}</strong>
                            )}
                            <span className="health-sub">โรคประจำตัว</span>
                        </div>
                    </div>
                </div>

                {/* 4. การแจ้งเตือน */}
                <section className="dash-card notify-card">
                    <div className="notify-left">
                        <div className="icon-soft-box">
                            <svg viewBox="0 0 24 24" width="21" height="21" fill="#8152C7">
                                <path d="M12 22c1.1 0 2-.9 2-2h-4a2 2 0 0 0 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
                            </svg>
                        </div>
                        <div>
                            <span className="card-kicker-sm">NOTIFICATIONS</span>
                            <h2 className="notify-title">การแจ้งเตือน</h2>
                            <p className="notify-sub">จัดการการแจ้งเตือนและข่าวสารต่างๆ</p>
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

                {/* 5. แถบคำแนะนำ/ข้อกำหนด AI แบบแถบด้านล่างในภาพ */}
                <section className="dash-card notice-bar">
                    <div className="notice-header">
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#8152C7" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                            <line x1="12" y1="9" x2="12" y2="13" />
                            <line x1="12" y1="17" x2="12.01" y2="17" />
                        </svg>
                        <strong>คำแนะนำและข้อจำกัดของ AI:</strong>
                    </div>
                    <p className="notice-text">
                        AI ให้คำแนะนำและคัดกรองเบื้องต้นเท่านั้น ไม่ใช่การวินิจฉัยหรือการรักษาแทนแพทย์ หากมีอาการรุนแรงควรพบแพทย์ทันที
                    </p>
                </section>

                {/* ปุ่มออกจากระบบ */}
                <div className="logout-wrapper">
                    <button type="button" className="logout-btn" onClick={handleLogout}>
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                            <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z" />
                        </svg>
                        ออกจากระบบ
                    </button>
                </div>

                <p className="app-version">เวอร์ชัน 1.0.0 &nbsp;•&nbsp; HealthChat AI</p>
            </main>
        </div>
    );
}