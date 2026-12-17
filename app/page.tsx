"use client";

import { useState } from "react";
import { DreamArt } from "./components/dream-art";
import { RegistrationPreview } from "./components/registration-preview";
import {
  Atom,
  BrainCircuit,
  CalendarDays,
  Code2,
  Compass,
  FlaskConical,
  Gamepad2,
  Menu,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";

const topics = [
  {
    icon: Code2,
    title: "Web",
    copy: "เปลี่ยนไอเดียให้เป็นหน้าจอที่จับต้องได้",
  },
  {
    icon: BrainCircuit,
    title: "AI",
    copy: "สำรวจโลกที่เทคโนโลยีเรียนรู้และคิดได้",
  },
  { icon: Gamepad2, title: "Game Dev", copy: "เล่าเรื่องและสร้างโลกของตัวเอง" },
  { icon: Atom, title: "IoT", copy: "เชื่อมโลกจริงเข้ากับโลกดิจิทัล" },
  {
    icon: ShieldCheck,
    title: "Cybersecurity",
    copy: "เข้าใจวิธีดูแลโลกออนไลน์ให้ปลอดภัย",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main>
      <div className="space-top" id="top">
        <div className="stars" aria-hidden="true" />
        <header className="site-header shell">
          <a className="brand" href="#top" aria-label="i cs you กลับไปด้านบน">
            <span className="brand__symbol">ics</span>
            <span>
              i cs you<span className="brand__dot">.</span>
            </span>
          </a>
          <nav
            className={menuOpen ? "nav nav--open" : "nav"}
            aria-label="เมนูหลัก"
          >
            <a href="#about" onClick={() => setMenuOpen(false)}>
              รู้จักค่าย
            </a>
            <a href="#explore" onClick={() => setMenuOpen(false)}>
              สิ่งที่ได้ลอง
            </a>
            <a href="#schedule" onClick={() => setMenuOpen(false)}>
              กำหนดการ
            </a>
            <a
              className="nav__cta"
              href="#register"
              onClick={() => setMenuOpen(false)}
            >
              ลงทะเบียน
            </a>
          </nav>
          <button
            className="menu-button"
            type="button"
            aria-label={menuOpen ? "ปิดเมนู" : "เปิดเมนู"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </header>
        <section className="hero shell" aria-labelledby="hero-title">
          <div className="hero__copy">
            <div className="eyebrow">
              ✦ &nbsp; ENTER THE UNKNOWN / DREAM LAB <span />
            </div>
            <h1 id="hero-title">
              ถอดรหัสความฝัน
              <br />
              <em>ตามหาคำตอบ</em> ที่นี่<span className="hero__dot">.</span>
            </h1>
            <p>
              ทุกคำถามคือเบาะแส ทุกการทดลองคือทางออก
              เข้ามาสำรวจโลกคอมพิวเตอร์ แล้วค่อย ๆ ค้นพบทางของตัวเองในค่าย{" "}
              <strong>i cs you</strong>
            </p>
            <div className="hero__actions">
              <a className="button button--bright" href="#register">
                ลงทะเบียนเข้าร่วม
              </a>
              <a className="button button--outline" href="#about">
              เปิดแฟ้มค่าย
              </a>
            </div>
            <div className="hero__meta">
              <CalendarDays size={18} /> เปิดรับสมัคร 3–24 มกราคม 2570{" "}
              <span>•</span> เบาะแสแรกอยู่ในห้องแลป
            </div>
          </div>
          <DreamArt />
        </section>
        <div className="hero-bottom shell">
          SCROLL TO DECODE <span /> 01 / THE LAB
        </div>
      </div>
      <div className="ribbon" aria-hidden="true">
        FOLLOW THE CLUES <span>✳</span> FOLLOW THE CLUES{" "}
        <span>✳</span> FOLLOW THE CLUES <span>✳</span>
      </div>
      <section
        className="about-section"
        id="about"
        aria-labelledby="about-title"
      >
        <div className="shell about-grid">
          <div>
            <span className="section-label">
              <i /> ABOUT THE CAMP
            </span>
            <h2 id="about-title">
              ไม่แน่ใจว่าฝันอะไร
              <br />
              ก็เริ่ม <em>ค้นหา</em> ได้
            </h2>
          </div>
          <div className="about-copy">
            <p>
              i cs you คือพื้นที่ชวนให้น้อง ๆ
              มาทดลองความสนใจด้านวิทยาการคอมพิวเตอร์ ผ่านไอเดีย คำถาม
              และการลงมือทำในบรรยากาศที่กล้าลองผิดลองถูก
            </p>
            <p>
              ไม่ว่าจะชอบสร้างเว็บ เล่นกับ AI ออกแบบเกม
              หรือยังไม่รู้เลยว่าชอบอะไร ทุกความอยากรู้มีที่ทางในห้องแลปนี้
            </p>
            <a href="#explore" className="text-link">
              ดูสิ่งที่ได้สำรวจ ✳
            </a>
          </div>
        </div>
        <div className="shell feature-strip">
          <div className="feature">
            <span>
              <Compass />
            </span>
            <div>
              <h3>ค้นหาตัวเอง</h3>
              <p>เริ่มจากสิ่งที่สงสัย แล้วค่อย ๆ เห็นทางที่สนใจ</p>
            </div>
          </div>
          <div className="feature">
            <span>
              <FlaskConical />
            </span>
            <div>
              <h3>กล้าทดลอง</h3>
              <p>เปลี่ยนไอเดียในหัวเป็นสิ่งที่ได้ลองทำจริง</p>
            </div>
          </div>
          <div className="feature">
            <span>
              <Sparkles />
            </span>
            <div>
              <h3>เติบโตไปด้วยกัน</h3>
              <p>แลกมุมมองกับเพื่อนที่อยากรู้อยากลองเหมือนกัน</p>
            </div>
          </div>
        </div>
      </section>
      <section
        className="explore-section"
        id="explore"
        aria-labelledby="explore-title"
      >
        <div className="shell">
          <div className="explore-head">
            <div>
              <span className="section-label section-label--light">
                <i /> PICK YOUR CURIOSITY
              </span>
              <h2 id="explore-title">
                หนึ่งห้องแลป
                <br />
                <em>หลายจักรวาลให้ลอง</em>
              </h2>
            </div>
            <p>
              ลองมองหาสิ่งที่ทำให้ตาเป็นประกาย
              หัวข้อเหล่านี้เป็นตัวอย่างเส้นทางที่น้อง ๆ อาจอยากสำรวจ
            </p>
          </div>
          <div className="topic-grid">
            {topics.map((topic, i) => (
              <article className="topic-card" key={topic.title}>
                <div className="topic-card__top">
                  <span>
                    <topic.icon size={29} strokeWidth={1.8} />
                  </span>
                  <small>0{i + 1}</small>
                </div>
                <h3>{topic.title}</h3>
                <p>{topic.copy}</p>
              </article>
            ))}
          </div>
          <p className="explore-note">
            * หัวข้อเป็นแนวทางความสนใจจากข้อมูลค่าย
            รายละเอียดกิจกรรมจริงโปรดติดตามประกาศจากผู้จัด
          </p>
        </div>
      </section>
      <section className="journey-section" aria-labelledby="journey-title">
        <div className="shell">
          <div className="journey-heading">
            <span className="section-label">
              <i /> YOUR LAB JOURNEY
            </span>
            <h2 id="journey-title">
              เริ่มจาก <em>“อยากลอง”</em>
              <br />
              ไปถึง <em>“เราอาจทำได้”</em>
            </h2>
          </div>
          <div className="steps">
            <div className="step">
              <b>01</b>
              <h3>จุดประกาย</h3>
              <p>เริ่มจากคำถามเล็ก ๆ ว่าเราสนใจอะไร และอยากลองสร้างอะไร</p>
            </div>
            <div className="step">
              <b>02</b>
              <h3>เข้าห้องแลป</h3>
              <p>สำรวจไอเดียด้านคอมพิวเตอร์ผ่านการลงมือคิดและทดลอง</p>
            </div>
            <div className="step">
              <b>03</b>
              <h3>พบทางของตัวเอง</h3>
              <p>เก็บแรงบันดาลใจและเพื่อนร่วมทางไว้ต่อยอดความฝัน</p>
            </div>
          </div>
        </div>
      </section>
      <section
        className="schedule-section"
        id="schedule"
        aria-labelledby="schedule-title"
      >
        <div className="shell schedule-grid">
          <div>
            <span className="section-label">
              <i /> MARK YOUR CALENDAR
            </span>
            <h2 id="schedule-title">
              บันทึกวันสำคัญ
              <br />
              ของ <em>Dream Lab</em>
            </h2>
            <p>
              เตรียมความอยากรู้ให้พร้อม แล้วมาเริ่มต้นเรื่องราวบทใหม่ด้วยกัน
            </p>
          </div>
          <div className="dates">
            <div className="date-card date-card--primary">
              <span className="date-icon">
                <CalendarDays />
              </span>
              <div>
                <small>ช่วงเปิดรับสมัคร</small>
                <strong>3–24 มกราคม 2570</strong>
              </div>
              <span className="date-badge">3 สัปดาห์</span>
            </div>
            <div className="date-card">
              <span className="date-bullet" />
              <div>
                <small>ประกาศผลตัวจริง</small>
                <strong>11 กุมภาพันธ์ 2570</strong>
              </div>
            </div>
            <div className="date-card">
              <span className="date-bullet" />
              <div>
                <small>ยืนยันสิทธิ์ตัวจริง</small>
                <strong>11–13 กุมภาพันธ์ 2570</strong>
              </div>
            </div>
            <div className="date-card">
              <span className="date-bullet" />
              <div>
                <small>ตัวสำรองและยืนยันสิทธิ์</small>
                <strong>14–16 กุมภาพันธ์ 2570</strong>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        className="register-section"
        id="register"
        aria-labelledby="register-title"
      >
        <div className="shell register-grid">
          <div className="register-copy">
            <span className="section-label section-label--light">
              <i /> JOIN THE DREAM LAB
            </span>
            <h2 id="register-title">
              พร้อมเปิดประตู
              <br />
              <em>ความฝัน</em> หรือยัง?
            </h2>
            <p>
              ลองดูหน้าตาฟอร์มสมัครที่ออกแบบไว้ ขณะนี้เป็นตัวอย่างฝั่งหน้าเว็บ
              จึงยังไม่ส่งหรือบันทึกข้อมูลของคุณ
            </p>
            <div className="register-note">
              <Sparkles size={22} />
              <span>
                รับสมัครจริง 3–24 มกราคม 2570
                <br />
                รายละเอียดและลิงก์ส่งใบสมัครจะอัปเดตภายหลัง
              </span>
            </div>
          </div>
          <RegistrationPreview />
        </div>
      </section>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <div>
            <a className="brand" href="#top">
              <span className="brand__symbol">ics</span>
              <span>
                i cs you<span className="brand__dot">.</span>
              </span>
            </a>
            <p>พื้นที่เล็ก ๆ ให้ความฝันได้เริ่มทดลอง</p>
          </div>
          <div className="footer-right">
            <span>FOLLOW YOUR DREAM. FIND YOUR WAY.</span>
            <a href="#top">กลับไปด้านบน ↑</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
