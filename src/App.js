import React, { useState } from "react";
import ChatPage from "./page/ChatPage";
import Nav from "./components/Nav";
import "./App.css";

export default function App() {
  const [activePage, setActivePage] = useState("chat");

  const handleNavigate = (pageKey) => {
    setActivePage(pageKey);
  };

  return (
    <div className="app-shell">
      <Nav activeNav={activePage} onNavigate={handleNavigate} />

      <div className="app-content">
        {activePage === "chat" && (
          <ChatPage onNavigate={handleNavigate} />
        )}

        {activePage !== "chat" && (
          <section className="placeholder-page">
            <h2>หน้า: {activePage}</h2>
            <p>กำลังเตรียมสร้างหน้านี้เพิ่มเติมครับ</p>
            <button
              type="button"
              className="back-to-chat-btn"
              onClick={() => handleNavigate("chat")}
            >
              กลับไปหน้าแชท
            </button>
          </section>
        )}
      </div>
    </div>
  );
}