import React, { useState } from "react";
import ChatPage from "./page/ChatPage";
import Home from "./page/Home";
import History from './page/History';
import Plan from "./page/Plan";
import Nav from "./components/Nav";
import "./App.css";

export default function App() {
  // เปลี่ยนค่าเริ่มต้นเป็น "home" เพื่อให้เปิดแอปมาเจอหน้าหลักก่อน
  const [activePage, setActivePage] = useState("home");

  const handleNavigate = (pageKey) => {
    setActivePage(pageKey);
  };

  return (
    <div className="app-shell">
      <Nav activeNav={activePage} onNavigate={handleNavigate} />

      <div className="app-content">
        {/* แสดงหน้า Home */}
        {activePage === "home" && (
          <Home onNavigate={handleNavigate} />
        )}

        {/* แสดงหน้า Chat */}
        {activePage === "chat" && (
          <ChatPage onNavigate={handleNavigate} />
        )}

        {activePage === "history" && (
          <History onNavigate={handleNavigate} />
        )}

        {activePage === "plan" && (
          <Plan onNavigate={handleNavigate} />
        )}

        {/* แสดงหน้าอื่น ๆ ที่ยังไม่ได้สร้าง */}
        {activePage !== "chat" && activePage !== "home" && activePage !== "history" && activePage !== "plan" && (
          <section className="placeholder-page">
            <h2>หน้า: {activePage}</h2>
            <p>กำลังเตรียมสร้างหน้านี้เพิ่มเติมครับ</p>
            <button
              type="button"
              className="back-to-chat-btn"
              onClick={() => handleNavigate("home")}
            >
              กลับไปหน้าหลัก
            </button>
          </section>
        )}
      </div>
    </div>
  );
}