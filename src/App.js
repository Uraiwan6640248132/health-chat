import React, { useState } from "react";
import ChatPage from "./page/ChatPage";
import Home from "./page/Home";
import History from "./page/History";
import Plan from "./page/Plan";
import Profile from "./page/Profile";
import Notifications from "./page/Notifications";
import Nav from "./components/Nav";
import "./App.css";

export default function App() {
  const [activePage, setActivePage] = useState("home");

  const handleNavigate = (pageKey) => {
    setActivePage(pageKey);
  };

  return (
    <div className="app-shell">
      <Nav activeNav={activePage} onNavigate={handleNavigate} />

      <div className="app-content">
        {activePage === "home" && <Home onNavigate={handleNavigate} />}

        {activePage === "chat" && <ChatPage onNavigate={handleNavigate} />}

        {activePage === "history" && <History onNavigate={handleNavigate} />}

        {activePage === "plan" && <Plan onNavigate={handleNavigate} />}

        {activePage === "profile" && <Profile onNavigate={handleNavigate} />}

        {activePage === "notifications" && (
          <Notifications onNavigate={handleNavigate} />
        )}

        {activePage !== "chat" &&
          activePage !== "home" &&
          activePage !== "history" &&
          activePage !== "plan" &&
          activePage !== "profile" &&
          activePage !== "notifications" && (
            <section className="placeholder-page">
              <div className="placeholder-card">
                <span className="placeholder-badge">HEALTHCHAT AI</span>
                <h2 className="placeholder-title">หน้า: {activePage}</h2>
                <p className="placeholder-desc">กำลังเตรียมสร้างหน้านี้เพิ่มเติมจ้า</p>
                <button
                  type="button"
                  className="back-to-chat-btn"
                  onClick={() => handleNavigate("home")}
                >
                  กลับไปหน้าหลัก
                </button>
              </div>
            </section>
          )}
      </div>
    </div>
  );
}