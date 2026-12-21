import React, { useState } from "react";
import ChatPage from "./page/ChatPage";
import Home from "./page/Home";
import History from "./page/History";
import Plan from "./page/Plan";
import Profile from "./page/Profile";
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

        {activePage !== "chat" &&
          activePage !== "home" &&
          activePage !== "history" &&
          activePage !== "plan" &&
          activePage !== "profile" && (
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