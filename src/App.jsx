import React, { useEffect, useState } from 'react';
import { Gamepad2, Smartphone, Code2, Monitor, Mail, ExternalLink } from 'lucide-react';
import './App.css';

function App() {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Glowing cursor tracking
    const handleMouseMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Scroll fade-in animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.section').forEach((el) => {
      el.classList.add('fade-in');
      observer.observe(el);
    });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      observer.disconnect();
    };
  }, []);
  return (
    <div className="app-wrapper">
      <div className="glow-cursor" style={{ top: cursorPos.y, left: cursorPos.x }}></div>
      <header>
        <div className="container">
          <nav>
            <div className="logo neon-text">محفظة الأعمال</div>
            <div className="nav-links">
              <a href="#about">عنّي</a>
              <a href="#projects">مشاريعي</a>
              <a href="#skills">المهارات</a>
              <a href="#contact">تواصل معي</a>
            </div>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="hero container">
          <div className="hero-visual"></div>
          <div className="hero-content">
            <h1 className="neon-text">أهلاً بك، أنا مطور ألعاب وتطبيقات</h1>
            <p>
              خريج حاسبات ومعلومات قسم IT، أعمل كمستقل على منصة مستقل لإنشاء ألعاب ممتعة وتطبيقات عملية ذات جودة عالية وتجربة مستخدم مميزة.
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">تصفح أعمالي</a>
              <a href="#contact" className="btn">تواصل معي</a>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="section container">
          <h2 className="section-title neon-text">عنّي</h2>
          <div className="glass-panel" style={{ padding: '3rem' }}>
            <p style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>
              مرحباً! أنا مطور شغوف بمجال البرمجة والتكنولوجيا. تخرجت من كلية الحاسبات والمعلومات قسم تقنية المعلومات (IT).
            </p>
            <p style={{ fontSize: '1.2rem' }}>
              بدأت رحلتي في عالم العمل الحر عبر منصة "مستقل"، حيث أنجزت العديد من المشاريع الناجحة التي تنوعت بين تطوير الألعاب التفاعلية وتطبيقات الهواتف الذكية. أهتم جداً بأدق التفاصيل لضمان تقديم منتج نهائي يفوق توقعات العميل.
            </p>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="section container">
          <h2 className="section-title neon-text">أبرز مشاريعي</h2>
          <div className="projects-grid">
            
            <div className="project-card glass-panel">
              <div className="project-image-placeholder">
                <Gamepad2 size={64} />
              </div>
              <h3 className="project-title">لعبة استراتيجية</h3>
              <p className="project-desc">لعبة استراتيجية متعددة اللاعبين مع نظام حروب وإدارة موارد ذكي، تم تصميمها خصيصاً لتعمل بسلاسة.</p>
              <div className="project-tags">
                <span className="tag">Godot</span>
                <span className="tag">Multiplayer</span>
                <span className="tag">C#</span>
              </div>
            </div>

            <div className="project-card glass-panel">
              <div className="project-image-placeholder">
                <Smartphone size={64} />
              </div>
              <h3 className="project-title">تطبيق إدارة المهام</h3>
              <p className="project-desc">تطبيق هواتف ذكية لمساعدة المستخدمين على تنظيم وقتهم وإدارة مهامهم اليومية بواجهة مستخدم عصرية.</p>
              <div className="project-tags">
                <span className="tag">React Native</span>
                <span className="tag">Firebase</span>
                <span className="tag">UI/UX</span>
              </div>
            </div>

            <div className="project-card glass-panel">
              <img src="/edu-platform.png" alt="منصة تعليمية" style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '8px', marginBottom: '1rem' }} />
              <h3 className="project-title">أكاديمية المستقبل - منصة تعليمية RTL</h3>
              <p className="project-desc">منصة تعليمية متكاملة تدعم اتجاه اليمين لليسار (RTL) مع نظام بث فيديو آمن ومتقدم (HLS) لحماية المحتوى التعليمي.</p>
              <div className="project-tags">
                <span className="tag">React</span>
                <span className="tag">Video HLS</span>
                <span className="tag">Web</span>
              </div>
              <a href="https://mostaql.com/portfolio/3702768-%D9%85%D9%86%D8%B5%D8%A9-%D8%AA%D8%B9%D9%84%D9%8A%D9%85%D9%8A%D8%A9-%D9%85%D8%AA%D9%83%D8%A7%D9%85%D9%84%D8%A9-rtl-%D9%85%D8%B9-%D9%86%D8%B8%D8%A7%D9%85-%D8%A8%D8%AB-%D9%81%D9%8A%D8%AF%D9%8A%D9%88-%D8%A2%D9%85%D9%86-hls" target="_blank" rel="noreferrer" style={{marginTop: '1rem', color: 'var(--accent-blue)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold'}}>
                <ExternalLink size={16} />
                عرض تفاصيل المشروع
              </a>
            </div>

          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="section container">
          <h2 className="section-title neon-text">المهارات التقنية</h2>
          <div className="skills-container">
            <div className="skill-item glass-panel">
              <Gamepad2 className="skill-icon" />
              <h3>Godot Engine</h3>
            </div>
            <div className="skill-item glass-panel">
              <Smartphone className="skill-icon" />
              <h3>React Native</h3>
            </div>
            <div className="skill-item glass-panel">
              <Code2 className="skill-icon" />
              <h3>React.js</h3>
            </div>
            <div className="skill-item glass-panel">
              <Monitor className="skill-icon" />
              <h3>UI/UX Design</h3>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section container" style={{ textAlign: 'center' }}>
          <h2 className="section-title neon-text">تواصل معي</h2>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
            هل لديك فكرة مشروع ترغب في تحويلها إلى واقع؟ أو لعبة تريد تطويرها؟ لا تتردد في مراسلتي!
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
            <a href="#" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Mail size={20} />
              راسلني عبر البريد
            </a>
            <a href="#" className="btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ExternalLink size={20} />
              حسابي على مستقل
            </a>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <p>© {new Date().getFullYear()} - تم التطوير بحب 💜</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
