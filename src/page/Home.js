import React, { useState } from 'react';
import {
    MessageCircleMore,
    CalendarCheck,
    AlertTriangle,
    ChevronRight,
    ChevronLeft,
    Clock,
    Sparkles,
    Share,
    HeartPulse,
    Newspaper,
    ArrowUpRight,
    Stethoscope,
    Bell,
} from 'lucide-react';
import logoImg from '../assets/Logo.png';
import coldCareImg from '../assets/Card_1.png';
import medicineScheduleImg from '../assets/Card_2.png';
import '../style/Home.css';
import octopusImg from '../assets/U_Home.png';


const articles = [
    {
        id: 1,
        category: 'ดูแลสุขภาพ',
        title: 'วิธีดูแลตัวเองเมื่อเป็นไข้หวัด',
        subtitle: 'ดูแลตัวเองง่ายๆ เมื่อมีไข้',
        readTime: 'อ่าน 3 นาที',
        date: '12 ต.ค. 2026',
        image: coldCareImg,
        author: {
            name: 'พญ.นภัสสร แก้วดี',
            role: 'เจ้าหน้าที่ทางการแพทย์',
            avatar: 'https://placehold.co/100x100/a7f3d0/065f46?text=Dr',
        },
        sections: [
            {
                heading: '1. พักผ่อนให้เพียงพอและดื่มน้ำอุ่น',
                body: 'นอนหลับพักผ่อนอย่างน้อย 7-8 ชม. เพื่อให้ร่างกายฟื้นฟู และจิบน้ำอุ่นบ่อยๆ เพื่อช่วยบรรเทาอาการและลดการระคายเคืองคอ',
            },
            {
                heading: '2. เช็ดตัวลดไข้และดูแลอาการเบื้องต้น',
                body: 'ใช้ผ้าชุบน้ำอุ่นเช็ดตัวเมื่อมีไข้ เช็ดสวนทิศทางรูขุมขน และกลั้วคอด้วยน้ำเกลืออุ่นเพื่อลดอาการระคายเคืองและอาการคัดจมูก',
            },
            {
                heading: '3. ข้อควรระวังในการใช้ยาลดไข้เบื้องต้น',
                body: 'ทานยาลดไข้พาราเซตามอล (พาราเซตามอล 500 มก. ทุก 4-6 ชม.) เมื่อมีไข้ ไม่ควรใช้ยาเกินปริมาณที่เหมาะสม ไม่ควรใช้ยาแทนแพทย์โดยไม่ได้รับอนุประสงค์',
            },
        ],
        warningHeading: 'สัญญาณอันตรายที่ควรรีบพบแพทย์',
        warningBody:
            'หากมีไข้สูงเกิน 3 วัน หายใจหอบเหนื่อย แน่นหน้าอก หรืออาการไม่ดีขึ้นควรรีบไปพบแพทย์ทันที',
        aiButtonText: 'ปรึกษาอาการไข้หวัดกับ AI',
    },
    {
        id: 2,
        category: 'ความรู้สุขภาพ',
        title: 'เทคนิคจัดตารางทานยา',
        subtitle: 'กินยาตรงเวลา ไม่ลืมอีกต่อไป',
        readTime: 'อ่าน 4 นาที',
        date: '15 ต.ค. 2026',
        image: medicineScheduleImg,
        author: {
            name: 'ภก.ธนกร ใจดี',
            role: 'เภสัชกร',
            avatar: 'https://placehold.co/100x100/bfdbfe/1e3a8a?text=Ph',
        },
        sections: [
            {
                heading: '1. แยกประเภทและจัดกล่องยาตามมื้อ',
                body: 'ใช้กล่องใส่ยาแบ่งช่อง เช้า-กลางวัน-เย็น-ก่อนนอน เพื่อช่วยให้หยิบทานได้ง่ายและตรวจสอบได้ว่าทานไปแล้วหรือยัง',
            },
            {
                heading: '2. ตั้งแจ้งเตือนในมือถือให้เป็นเวลาเดิม',
                body: 'ตั้งนาฬิกาปลุกหรือแอปแจ้งเตือนให้ตรงกับมื้ออาหารในทุกๆ วัน เพื่อให้ร่างกายรับยาในปริมาณที่สม่ำเสมอ',
            },
            {
                heading: '3. อ่านฉลากยาก่อนทานทุกครั้ง',
                body: 'ตรวจสอบชื่อยา ขนาด และข้อควรระวัง เช่น ยาก่อนอาหารควรทานก่อนอาหาร 30 นาที และยาหลังอาหารควรทานทันทีหลังมื้ออาหาร',
            },
        ],
        warningHeading: 'ข้อควรระวังสำคัญ',
        warningBody:
            'หากลืมทานยาไม่ควรทานเพิ่มเป็น 2 เท่าในมื้อถัดไป ควรปรึกษาแพทย์หรือเภสัชกรหากมีข้อสงสัย',
        aiButtonText: 'ปรึกษาเรื่องการจัดตารางยากับ AI',
    },
    {
        id: 3,
        category: 'โภชนาการ',
        title: 'ดื่มน้ำให้พอในแต่ละวัน',
        subtitle: 'ลดอาการอ่อนเพลียและปวดหัว',
        readTime: 'อ่าน 2 นาที',
        date: '18 ต.ค. 2026',
        image: coldCareImg,
        author: {
            name: 'พญ.นภัสสร แก้วดี',
            role: 'เจ้าหน้าที่ทางการแพทย์',
            avatar: 'https://placehold.co/100x100/a7f3d0/065f46?text=Dr',
        },
        sections: [
            {
                heading: '1. จิบน้ำตลอดวันแทนการดื่มรวดเดียว',
                body: 'การจิบน้ำเรื่อยๆ ช่วยให้ร่างกายดูดซึมได้ดีและลดอาการคอแห้ง',
            },
            {
                heading: '2. สังเกตสีปัสสาวะ',
                body: 'สีเหลืองอ่อนมักแปลว่าร่างกายได้รับน้ำเพียงพอ หากสีเข้มควรเพิ่มปริมาณน้ำ',
            },
        ],
        warningHeading: 'ข้อควรระวัง',
        warningBody:
            'ผู้ป่วยโรคหัวใจหรือโรคไตควรปรึกษาแพทย์เรื่องปริมาณน้ำที่เหมาะสมต่อวัน',
        aiButtonText: 'ปรึกษาเรื่องการดื่มน้ำกับ AI',
    },
    {
        id: 4,
        category: 'การนอนหลับ',
        title: 'จัดเวลานอนให้ฟื้นตัวไวขึ้น',
        subtitle: 'นอนตรงเวลา ช่วยให้ภูมิคุ้มกันดี',
        readTime: 'อ่าน 3 นาที',
        date: '20 ต.ค. 2026',
        image: medicineScheduleImg,
        author: {
            name: 'ภก.ธนกร ใจดี',
            role: 'เภสัชกร',
            avatar: 'https://placehold.co/100x100/bfdbfe/1e3a8a?text=Ph',
        },
        sections: [
            {
                heading: '1. งดหน้าจอก่อนนอน 30-60 นาที',
                body: 'ลดแสงสีฟ้าช่วยให้สมองเตรียมเข้าสู่โหมดพักผ่อนได้ง่ายขึ้น',
            },
            {
                heading: '2. รักษาเวลาตื่นให้สม่ำเสมอ',
                body: 'ตื่นเวลาเดิมทุกวันช่วยให้นาฬิกาชีวภาพทำงานเป็นระบบ',
            },
        ],
        warningHeading: 'สัญญาณที่ควรปรึกษาแพทย์',
        warningBody:
            'หากนอนไม่หลับเรื้อรัง กรนดังผิดปกติ หรืออ่อนเพลียมากตอนกลางวันควรพบแพทย์',
        aiButtonText: 'ปรึกษาเรื่องการนอนหลับกับ AI',
    },
];

export default function Home({ onNavigate }) {
    const [showAllNews, setShowAllNews] = useState(false);
    const [selectedArticle, setSelectedArticle] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState('ทั้งหมด');
    const [hasUnreadNotif, setHasUnreadNotif] = useState(true);

    const categories = ['ทั้งหมด', ...new Set(articles.map((a) => a.category))];
    const previewArticles = articles.slice(0, 2);
    const filteredArticles =
        selectedCategory === 'ทั้งหมด'
            ? articles
            : articles.filter((a) => a.category === selectedCategory);

    const handleShare = (article) => {
        if (navigator.share) {
            navigator.share({ title: article.title, text: article.subtitle });
        } else {
            alert(`คัดลอกลิงก์บทความ: ${article.title}`);
        }
    };

    if (selectedArticle) {
        return (
            <div className="home-container detail-view">
                <header className="detail-header medtrack-banner">
                    <button
                        type="button"
                        className="back-btn"
                        onClick={() => setSelectedArticle(null)}
                    >
                        <ChevronLeft size={20} />
                        <span>ย้อนกลับ</span>
                    </button>
                    <div className="medtrack-heading-center">
                        <span className="medtrack-eyebrow">HEALTHCHAT AI / ARTICLE</span>
                        <h1 className="detail-header-title">ข่าวสารสุขภาพที่น่ารู้</h1>
                    </div>
                    <button
                        type="button"
                        className="share-btn"
                        onClick={() => handleShare(selectedArticle)}
                        aria-label="แชร์บทความ"
                    >
                        <Share size={20} color="#6b21a8" />
                    </button>
                </header>

                <main className="main-content detail-content">
                    <div className="detail-hero-img">
                        <img src={selectedArticle.image} alt={selectedArticle.title} />
                    </div>

                    <div className="detail-meta">
                        <Clock size={14} />
                        <span>
                            {selectedArticle.readTime} • {selectedArticle.date}
                        </span>
                    </div>

                    <h2 className="detail-title">{selectedArticle.title}</h2>

                    <div className="author-box">
                        <img
                            src={selectedArticle.author.avatar}
                            alt={selectedArticle.author.name}
                            className="author-avatar"
                        />
                        <div className="author-info">
                            <span className="author-label">ตรวจสอบและเผยแพร่โดย</span>
                            <p className="author-name">
                                <strong>{selectedArticle.author.name}</strong>{' '}
                                <span>• {selectedArticle.author.role}</span>
                            </p>
                        </div>
                    </div>

                    <div className="detail-body-card">
                        {selectedArticle.sections.map((sec, index) => (
                            <div key={index} className="detail-section">
                                <h3>{sec.heading}</h3>
                                <p>{sec.body}</p>
                            </div>
                        ))}

                        <div className="detail-warning">
                            <h3>{selectedArticle.warningHeading}</h3>
                            <p>{selectedArticle.warningBody}</p>
                        </div>
                    </div>

                    <button
                        type="button"
                        className="detail-ai-btn"
                        onClick={() => onNavigate && onNavigate('chat')}
                    >
                        <MessageCircleMore size={22} color="#ffffff" fill="#ffffff" />
                        <span>{selectedArticle.aiButtonText}</span>
                    </button>
                </main>
            </div>
        );
    }

    if (showAllNews) {
        return (
            <div className="home-container all-news-view">
                <header className="news-page-header medtrack-banner">
                    <button
                        type="button"
                        className="back-btn"
                        onClick={() => setShowAllNews(false)}
                    >
                        <ChevronLeft size={20} />
                        <span>ย้อนกลับ</span>
                    </button>
                    <div className="medtrack-heading-center">
                        <span className="medtrack-eyebrow">HEALTHCHAT AI / NEWS</span>
                        <h1 className="news-page-title">ข่าวสารสุขภาพที่น่ารู้</h1>
                    </div>
                </header>

                <main className="main-content">
                    <div className="category-filter-bar" role="tablist" aria-label="หมวดหมู่ข่าวสาร">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                type="button"
                                className={`category-pill ${selectedCategory === cat ? 'active' : ''}`}
                                onClick={() => setSelectedCategory(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="articles-grid articles-grid-compact">
                        {filteredArticles.map((article) => (
                            <article
                                key={article.id}
                                className="article-card article-card-row clickable"
                                onClick={() => setSelectedArticle(article)}
                            >
                                <div className="article-img-box article-img-thumb">
                                    <img src={article.image} alt={article.title} />
                                </div>
                                <div className="article-info">
                                    <div className="article-meta">
                                        <span>{article.category}</span>
                                        <span>{article.readTime}</span>
                                    </div>
                                    <h3>{article.title}</h3>
                                    <p>{article.subtitle}</p>
                                    <span className="article-read-more">
                                        อ่านเพิ่มเติม <ArrowUpRight size={14} />
                                    </span>
                                </div>
                            </article>
                        ))}
                    </div>
                </main>
            </div>
        );
    }

    return (
        <div className="home-container">
            <header className="app-header">
                <div className="brand">
                    <div className="brand-logo">
                        <img src={logoImg} alt="HealthChat AI Logo" className="brand-logo-img" />
                    </div>
                    <span className="brand-name">HealthChat AI</span>
                </div>

                <div className="header-actions">
                    <button
                        type="button"
                        className="notif-btn"
                        aria-label="การแจ้งเตือน"
                        onClick={() => {
                            setHasUnreadNotif(false);
                            onNavigate && onNavigate('notifications');
                        }}
                    >
                        <Bell size={20} color="#8152C7" strokeWidth={2.1} />
                        {hasUnreadNotif && <span className="notif-dot" />}
                    </button>
                </div>
            </header>

            <main className="main-content">
                <section className="hero-section medtrack-banner">
                    <div className="hero-text">
                        <span className="medtrack-eyebrow">ยินดีต้อนรับสู่ HEALTHCHAT AI</span>
                        <h1 className="hero-title-with-icon">
                            <span className="hero-title-icon" aria-hidden="true">
                                <HeartPulse size={28} strokeWidth={2.2} />
                            </span>
                            <span>ดูแลสุขภาพกับเรา</span>
                        </h1>
                        <p>สวัสดี! วันนี้มีอะไรให้เราช่วยดูแลสุขภาพของคุณบ้าง</p>
                    </div>

                    <img
                        src={octopusImg}
                        alt="HealthChat AI"
                        className="home-octopus"
                    />
                </section>

                <section className="services-section">
                    <div className="section-heading">
                        <div className="section-icon-box">
                            <HeartPulse size={21} color="#ffffff" strokeWidth={2.2} />
                        </div>
                        <div>
                            <h2>บริการสุขภาพ</h2>
                            <p>เลือกบริการที่ต้องการใช้งาน</p>
                        </div>
                    </div>

                    <div className="action-grid">
                        <button
                            type="button"
                            className="action-card-ai"
                            onClick={() => onNavigate && onNavigate('chat')}
                        >
                            <div className="action-icon-tile">
                                <MessageCircleMore size={24} color="#6b21a8" />
                                <Sparkles size={12} className="sparkle-icon" />
                            </div>
                            <div className="action-copy">
                                <span className="action-kicker">AI HEALTH ASSISTANT</span>
                                <strong>ปรึกษาอาการกับ AI</strong>
                                <p>พูดคุยและรับคำแนะนำสุขภาพเบื้องต้น</p>
                            </div>
                            <span className="action-arrow">
                                <ArrowUpRight size={18} />
                            </span>
                        </button>

                        <button
                            type="button"
                            className="action-card-plan"
                            onClick={() => onNavigate && onNavigate('plan')}
                        >
                            <div className="action-icon-tile">
                                <CalendarCheck size={24} color="#7c3aed" />
                            </div>
                            <div className="action-copy">
                                <span className="action-kicker">PERSONAL HEALTH PLAN</span>
                                <strong>วางแผนสุขภาพ</strong>
                                <p>จัดตารางและติดตามเป้าหมายสุขภาพ</p>
                            </div>
                            <span className="action-arrow">
                                <ArrowUpRight size={18} />
                            </span>
                        </button>
                    </div>
                </section>

                <div className="warning-banner">
                    <AlertTriangle size={18} color="#7c3aed" className="warning-icon" />
                    <span>
                        <strong>คำแนะนำ:</strong> AI ให้ข้อมูลสุขภาพเบื้องต้น ไม่สามารถวินิจฉัยโรคแทนแพทย์ได้ หากมีอาการรุนแรงควรพบแพทย์ทันที
                    </span>
                </div>

                <section className="news-section">
                    <div className="section-header">
                        <div className="section-heading">
                            <div className="section-icon-box">
                                <Newspaper size={20} color="#ffffff" />
                            </div>
                            <div>
                                <h2>ข่าวสารสุขภาพที่น่ารู้</h2>
                                <p>สาระน่ารู้เพื่อการดูแลตัวเองในทุกวัน</p>
                            </div>
                        </div>
                        <button
                            type="button"
                            className="view-all-btn"
                            onClick={() => {
                                setSelectedCategory('ทั้งหมด');
                                setShowAllNews(true);
                            }}
                        >
                            ดูทั้งหมด ({articles.length}) <ChevronRight size={16} />
                        </button>
                    </div>

                    <div className="articles-grid">
                        {previewArticles.map((article) => (
                            <article
                                key={article.id}
                                className="article-card clickable"
                                onClick={() => setSelectedArticle(article)}
                            >
                                <div className="article-img-box">
                                    <img src={article.image} alt={article.title} />
                                </div>
                                <div className="article-info">
                                    <div className="article-meta">
                                        <span>{article.category}</span>
                                        <span>{article.readTime}</span>
                                    </div>
                                    <h3>{article.title}</h3>
                                    <p>{article.subtitle}</p>
                                    <span className="article-read-more">
                                        อ่านเพิ่มเติม <ArrowUpRight size={14} />
                                    </span>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                <footer className="home-footer">
                    <Stethoscope size={15} />
                    <span>HealthChat AI · ดูแลสุขภาพอย่างเข้าใจ</span>
                </footer>
            </main>
        </div>
    );
}
