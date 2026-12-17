import React from 'react';
import {
    Bell,
    MessageCircleMore,
    CalendarCheck,
    AlertTriangle,
    ChevronRight,
    Clock,
    Sparkles,
} from 'lucide-react';
import '../css/Home.css';

const articles = [
    {
        id: 1,
        title: 'วิธีดูแลตัวเองเมื่อเป็นไข้หวัด',
        subtitle: 'ดูแลตัวเองง่ายๆ เมื่อมีไข้',
        readTime: 'อ่าน 3 นาที',
        // แทนที่ URL ด้านล่างด้วยไฟล์รูปภาพของคุณ (เช่น import img1 from '../assets/cold.png')
        image: 'https://placehold.co/300x200/e9d5ff/6b21a8?text=Cold+Care',
    },
    {
        id: 2,
        title: 'เทคนิคจัดตารางทานยา',
        subtitle: 'กินยาตรงเวลา ไม่ลืมอีกต่อไป',
        readTime: 'อ่าน 4 นาที',
        image: 'https://placehold.co/300x200/e0e7ff/4338ca?text=Medicine+Schedule',
    },
];

export default function Home({ onNavigate }) {
    return (
        <div className="home-container">
            {/* Header */}
            <header className="app-header">
                <div className="brand">
                    <div className="brand-logo">
                        <span className="heart-icon">💜</span>
                    </div>
                    <span className="brand-name">HealthChat AI</span>
                </div>

                <div className="header-actions">
                    <button className="notif-btn" aria-label="การแจ้งเตือน">
                        <Bell size={22} color="#1f2937" />
                        <span className="notif-dot" />
                    </button>
                    <img
                        src="https://placehold.co/80x80/ec4899/ffffff?text=U"
                        alt="Profile"
                        className="avatar"
                    />
                </div>
            </header>

            {/* Main Content */}
            <main className="main-content">
                {/* Hero Section */}
                <section className="hero-section">
                    <div className="hero-text">
                        <h1>สวัสดี! 👋</h1>
                        <p>
                            มีอะไรให้ช่วย
                            <br />
                            เรื่องสุขภาพวันนี้?
                        </p>
                    </div>
                    <div className="hero-mascot">
                        <div className="hello-bubble">Hello</div>
                        {/* แทนที่ด้วยรูปมาสคอตปลาหมึกสีม่วงของคุณ */}
                        <img
                            src="https://placehold.co/150x150/d8b4fe/4c1d95?text=Octopus+AI"
                            alt="AI Mascot"
                            className="mascot-img"
                        />
                    </div>
                </section>

                {/* Action Cards */}
                <section className="action-grid">
                    <button
                        className="action-card"
                        onClick={() => onNavigate && onNavigate('chat')}
                    >
                        <div className="action-icon-wrap">
                            <MessageCircleMore size={34} color="#ffffff" fill="#ffffff" />
                            <Sparkles size={14} className="sparkle-icon" />
                        </div>
                        <span>ปรึกษาอาการกับ AI</span>
                    </button>

                    <button
                        className="action-card"
                        onClick={() => onNavigate && onNavigate('plan')}
                    >
                        <div className="action-icon-wrap">
                            <CalendarCheck size={34} color="#ffffff" />
                            <Sparkles size={14} className="sparkle-icon" />
                        </div>
                        <span>วางแผนสุขภาพ</span>
                    </button>
                </section>

                {/* Warning Banner */}
                <div className="warning-banner">
                    <AlertTriangle size={18} color="#eab308" className="warning-icon" />
                    <span>
                        คำเตือน: AI ให้คำแนะนำเบื้องต้น ไม่ใช่การวินิจฉัยโรคทางการแพทย์
                    </span>
                </div>

                {/* Health News Section */}
                <section className="news-section">
                    <div className="section-header">
                        <div className="section-title">
                            <span className="title-bar" />
                            <h2>ข่าวสารสุขภาพที่น่ารู้</h2>
                        </div>
                        <a href="#all-news" className="view-all">
                            ดูทั้งหมด <ChevronRight size={16} />
                        </a>
                    </div>

                    <div className="articles-grid">
                        {articles.map((article) => (
                            <article key={article.id} className="article-card">
                                <div className="article-img-box">
                                    <img src={article.image} alt={article.title} />
                                </div>
                                <div className="article-divider" />
                                <div className="article-info">
                                    <h3>{article.title}</h3>
                                    <p>{article.subtitle}</p>
                                    <div className="read-time">
                                        <Clock size={12} />
                                        <span>{article.readTime}</span>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
}