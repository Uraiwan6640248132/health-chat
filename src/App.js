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
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
           สวัสดี world!
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}