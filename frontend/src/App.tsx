import { useEffect, useMemo, useState } from 'react';
import type { Category, Technology } from './types';
import { technologies as localTechnologies } from './data';

type Recommendation = { title: string; items: string[]; note: string };
const categories: Category[] = ['همه', 'Frontend', 'Backend', 'Database', 'Tools'];
const labels: Record<Exclude<Category, 'همه'>, string> = {
  Frontend: 'فرانت‌اند', Backend: 'بک‌اند', Database: 'پایگاه داده', Tools: 'ابزارها'
};
const categoryIcons: Record<Exclude<Category, 'همه'>, string> = {
  Frontend: 'bi-window', Backend: 'bi-hdd-network', Database: 'bi-database', Tools: 'bi-tools'
};

function Difficulty({ value }: { value: number }) {
  const text = ['خیلی آسان', 'آسان', 'متوسط', 'سخت', 'خیلی سخت'][value - 1];
  return <span className={`difficulty difficulty-${value}`}><span className="difficulty-dots">{'●'.repeat(value)}{'○'.repeat(5 - value)}</span><span>{text}</span><small>{value}/۵</small></span>;
}

function TechCard({ item, saved, onToggle }: { item: Technology; saved: boolean; onToggle: () => void }) {
  return <article className="tech-card">
    <div className="card-topline"><span className="tech-icon">{item.icon}</span><button className={`save-btn ${saved ? 'is-saved' : ''}`} onClick={onToggle} aria-label={saved ? 'حذف از مسیر' : 'افزودن به مسیر'} title={saved ? 'حذف از مسیر' : 'افزودن به مسیر'}><i className={`bi ${saved ? 'bi-bookmark-star-fill' : 'bi-bookmark-plus'}`}></i></button></div>
    <div className="card-category">{labels[item.category]}</div>
    <h3>{item.name}</h3><div className="tech-subtitle">{item.subtitle}</div>
    <p>{item.description}</p>
    <div className="tag-row">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
    <div className="card-footer"><Difficulty value={item.difficulty}/><span className="learn-order">مرحله {item.order.toLocaleString('fa-IR')}</span></div>
  </article>;
}

export default function App() {
  const [items, setItems] = useState<Technology[]>(localTechnologies);
  const [activeCategory, setActiveCategory] = useState<Category>('همه');
  const [search, setSearch] = useState('');
  const [saved, setSaved] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem('webverse-saved') || '[]') as string[]; } catch { return []; }
  });
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);
  const [recommendLoading, setRecommendLoading] = useState(false);
  const [apiStatus, setApiStatus] = useState<'checking' | 'online' | 'offline'>('checking');
  const [serviceStatus, setServiceStatus] = useState({ python: 'checking', java: 'checking', sql: 'checking' });
  const [level, setLevel] = useState('beginner');
  const [interest, setInterest] = useState('fullstack');
  const isStaticDemo = import.meta.env.VITE_STATIC_DEMO === 'true';

  useEffect(() => {
    if (isStaticDemo) {
      // GitHub Pages فقط فایل‌های استاتیک را میزبانی می‌کند؛ APIها در این حالت اجرا نمی‌شوند.
      setApiStatus('offline');
      setServiceStatus({ python: 'offline', java: 'offline', sql: 'offline' });
      return;
    }
    fetch('/api/technologies').then(r => { if (!r.ok) throw new Error('API'); return r.json(); })
      .then(data => { if (Array.isArray(data) && data.length) setItems(data); setApiStatus('online'); })
      .catch(() => setApiStatus('offline'));
    fetch('/python-api/health').then(r => { if (!r.ok) throw new Error('Python'); setServiceStatus(s => ({ ...s, python: 'online' })); }).catch(() => setServiceStatus(s => ({ ...s, python: 'offline' })));
    fetch('/java-api/health').then(r => { if (!r.ok) throw new Error('Java'); setServiceStatus(s => ({ ...s, java: 'online' })); }).catch(() => setServiceStatus(s => ({ ...s, java: 'offline' })));
    fetch('/api/sql/health').then(r => { if (!r.ok) throw new Error('SQL'); setServiceStatus(s => ({ ...s, sql: 'online' })); }).catch(() => setServiceStatus(s => ({ ...s, sql: 'offline' })));
  }, [isStaticDemo]);

  useEffect(() => { localStorage.setItem('webverse-saved', JSON.stringify(saved)); }, [saved]);

  const filtered = useMemo(() => items.filter(item => {
    const matchesCategory = activeCategory === 'همه' || item.category === activeCategory;
    const query = search.trim().toLocaleLowerCase();
    const matchesSearch = !query || [item.name, item.subtitle, item.description, ...item.tags, labels[item.category]].join(' ').toLocaleLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  }), [items, activeCategory, search]);

  const toggleSaved = (id: string) => setSaved(current => current.includes(id) ? current.filter(x => x !== id) : [...current, id]);
  const savedItems = items.filter(item => saved.includes(item.id)).sort((a,b) => a.order - b.order);

  async function buildPath() {
    setRecommendLoading(true);
    try {
      if (isStaticDemo) throw new Error('Static GitHub Pages build');
      const response = await fetch('/python-api/recommend', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ level, interest })
      });
      if (!response.ok) throw new Error('recommendation service unavailable');
      setRecommendation(await response.json());
    } catch {
      const basics = ['HTML', 'CSS', 'JavaScript'];
      const path = interest === 'frontend' ? [...basics, 'Responsive Design', 'React', 'TypeScript'] : interest === 'backend' ? [...basics, 'Node.js', 'Express.js', 'API و REST', 'SQL یا MongoDB'] : [...basics, 'React', 'Node.js', 'API و REST', 'SQL یا MongoDB', 'Deployment'];
      setRecommendation({ title: 'مسیر پیشنهادی شما', items: path, note: isStaticDemo ? 'این نسخه روی GitHub Pages اجرا می‌شود؛ پیشنهاد مسیر مستقیماً داخل مرورگر ساخته شد.' : 'سرویس پیشنهاددهنده Python در دسترس نبود؛ این مسیر به‌صورت محلی ساخته شد.' });
    } finally { setRecommendLoading(false); }
  }

  return <div className="app-shell">
    <nav className="navbar web-navbar"><div className="container nav-inner">
      <a className="brand" href="#top"><span className="brand-mark"><i className="bi bi-braces-asterisk"></i></span><span>WEB<span className="brand-accent">VERSE</span><small>دنیای توسعه وب</small></span></a>
      <div className="nav-links"><a href="#technologies">فناوری‌ها</a><a href="#roadmap">نقشه راه</a><a href="#architecture">معماری سایت</a></div>
      <a href="#technologies" className="nav-cta">شروع یادگیری <i className="bi bi-arrow-up-left"></i></a>
    </div></nav>

    <main id="top">
      <section className="hero-section">
        <div className="hero-glow glow-one"></div><div className="hero-glow glow-two"></div>
        <div className="container hero-content">
          <div className="eyebrow"><span className="live-dot"></span> راهنمای جامع طراحی و توسعه وب</div>
          <div className="row align-items-center gy-5">
            <div className="col-lg-7">
              <h1>از اولین خط کد<br/>تا <span>ساخت یک وب‌سایت</span><br/>کامل و حرفه‌ای.</h1>
              <p className="hero-lead">نقشه راه فناوری‌های وب را کشف کن؛ از HTML و CSS تا React، بک‌اند، دیتابیس و انتشار پروژه.</p>
              <div className="hero-actions"><a href="#technologies" className="btn-primary-glow">مشاهده فناوری‌ها <i className="bi bi-arrow-left"></i></a><a href="#roadmap" className="btn-quiet">ساخت مسیر یادگیری</a></div>
              <div className="hero-stats"><div><strong>{items.length.toLocaleString('fa-IR')}+</strong><span>فناوری و ابزار</span></div><div><strong>۴</strong><span>حوزه اصلی</span></div><div><strong>۱ تا ۵</strong><span>درجه سختی</span></div></div>
            </div>
            <div className="col-lg-5"><div className="code-window">
              <div className="window-bar"><div className="window-dots"><b></b><b></b><b></b></div><span>your-first-website.tsx</span><i className="bi bi-three-dots"></i></div>
              <div className="code-body"><div className="code-line"><em>01</em><code><span className="code-purple">import</span> React <span className="code-purple">from</span> <span className="code-green">'react'</span>;</code></div><div className="code-line"><em>02</em><code></code></div><div className="code-line"><em>03</em><code><span className="code-purple">function</span> <span className="code-yellow">Website</span>() {'{'}</code></div><div className="code-line"><em>04</em><code>&nbsp;&nbsp;<span className="code-purple">return</span> (</code></div><div className="code-line"><em>05</em><code>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-blue">&lt;main&gt;</span></code></div><div className="code-line"><em>06</em><code>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-blue">&lt;h1&gt;</span>سلام، وب!<span className="code-blue">&lt;/h1&gt;</span></code></div><div className="code-line"><em>07</em><code>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-blue">&lt;p&gt;</span>ایده‌ات را بساز.<span className="code-blue">&lt;/p&gt;</span></code></div><div className="code-line"><em>08</em><code>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-blue">&lt;/main&gt;</span></code></div><div className="code-line"><em>09</em><code>&nbsp;&nbsp;);</code></div><div className="code-line"><em>10</em><code>{'}'}</code></div><div className="code-line"><em>11</em><code></code></div><div className="code-line code-success"><em>✓</em><code>Ready to build something great.</code></div></div>
              <div className="code-status"><span><i className="bi bi-circle-fill"></i> TypeScript</span><span>UTF-8&nbsp; · &nbsp;Ln 11, Col 1</span></div>
            </div></div>
          </div>
        </div>
      </section>

      <section className="container overview-strip"><div className="overview-item"><span className="overview-icon purple"><i className="bi bi-window"></i></span><div><b>Frontend</b><small>آنچه کاربر می‌بیند</small></div></div><i className="bi bi-plus-lg overview-plus"></i><div className="overview-item"><span className="overview-icon blue"><i className="bi bi-hdd-network"></i></span><div><b>Backend</b><small>منطق و پردازش سایت</small></div></div><i className="bi bi-plus-lg overview-plus"></i><div className="overview-item"><span className="overview-icon green"><i className="bi bi-database"></i></span><div><b>Database</b><small>ذخیره اطلاعات</small></div></div><i className="bi bi-plus-lg overview-plus"></i><div className="overview-item"><span className="overview-icon orange"><i className="bi bi-cloud-arrow-up"></i></span><div><b>Deployment</b><small>انتشار در اینترنت</small></div></div></section>

      <section id="technologies" className="section-block container">
        <div className="section-heading"><div><div className="section-kicker">TECH STACK LIBRARY</div><h2>جعبه‌ابزار توسعه وب</h2><p>هر فناوری را بشناس، کاربردش را ببین و درجه سختی آن را مقایسه کن.</p></div><div className={`api-indicator ${apiStatus}`}><span></span>{isStaticDemo ? 'نسخه استاتیک GitHub Pages' : apiStatus === 'online' ? 'اتصال به API برقرار است' : apiStatus === 'offline' ? 'حالت نمایش محلی' : 'در حال بررسی اتصال'}</div></div>
        <div className="filter-panel"><div className="category-tabs">{categories.map(category => <button key={category} className={activeCategory === category ? 'active' : ''} onClick={() => setActiveCategory(category)}>{category === 'همه' ? 'همه موارد' : <><i className={`bi ${categoryIcons[category]}`}></i> {labels[category]}</>}</button>)}</div><label className="search-box"><i className="bi bi-search"></i><input value={search} onChange={e => setSearch(e.target.value)} placeholder="جست‌وجوی فناوری، زبان یا ابزار..."/><kbd>⌘ K</kbd></label></div>
        <div className="results-line"><span>{filtered.length.toLocaleString('fa-IR')} مورد پیدا شد</span><span>برای اضافه‌کردن به مسیر، نشانک هر کارت را بزن.</span></div>
        <div className="tech-grid">{filtered.map(item => <TechCard key={item.id} item={item} saved={saved.includes(item.id)} onToggle={() => toggleSaved(item.id)}/>)}{filtered.length === 0 && <div className="empty-state"><i className="bi bi-search"></i><b>چیزی پیدا نشد</b><span>عبارت جست‌وجو یا دسته‌بندی را تغییر بده.</span></div>}</div>
      </section>

      <section id="roadmap" className="roadmap-section"><div className="container"><div className="section-heading"><div><div className="section-kicker">YOUR LEARNING JOURNEY</div><h2>مسیر یادگیری خودت را بساز</h2><p>فناوری‌های موردعلاقه‌ات را نشانک بزن یا از پیشنهاددهنده کمک بگیر.</p></div><span className="roadmap-count"><i className="bi bi-bookmark-check"></i> {saved.length.toLocaleString('fa-IR')} انتخاب</span></div>
        <div className="roadmap-layout"><div className="roadmap-builder"><div className="builder-head"><div><span className="builder-icon"><i className="bi bi-stars"></i></span><div><b>پیشنهاد مسیر یادگیری</b><small>{isStaticDemo ? 'پیشنهاد مسیر داخل مرورگر' : 'با کمک سرویس Python'}</small></div></div><span className="ai-chip">SMART PATH</span></div><div className="builder-fields"><label>سطح فعلی<select value={level} onChange={e => setLevel(e.target.value)}><option value="beginner">تازه‌کار</option><option value="intermediate">متوسط</option><option value="advanced">پیشرفته</option></select></label><label>هدف یادگیری<select value={interest} onChange={e => setInterest(e.target.value)}><option value="fullstack">توسعه‌دهنده فول‌استک</option><option value="frontend">طراحی فرانت‌اند</option><option value="backend">برنامه‌نویسی بک‌اند</option></select></label></div><button className="generate-btn" onClick={buildPath} disabled={recommendLoading}>{recommendLoading ? <><span className="spinner-border spinner-border-sm"></span> در حال ساخت مسیر...</> : <>ساخت مسیر پیشنهادی <i className="bi bi-magic"></i></>}</button>{recommendation && <div className="recommendation"><b>{recommendation.title}</b><ol>{recommendation.items.map((name, i) => <li key={`${name}-${i}`}>{name}</li>)}</ol><small>{recommendation.note}</small></div>}</div>
        <div className="saved-path"><div className="saved-head"><div><b>مسیر انتخابی من</b><small>موارد نشانک‌خورده در این مرورگر ذخیره می‌شوند.</small></div><span>{savedItems.length.toLocaleString('fa-IR')} / {items.length.toLocaleString('fa-IR')}</span></div>{savedItems.length ? <div className="saved-list">{savedItems.map((item, i) => <div className="saved-row" key={item.id}><span className="saved-number">{(i+1).toLocaleString('fa-IR')}</span><div><b>{item.name}</b><small>{item.subtitle}</small></div><Difficulty value={item.difficulty}/><button onClick={() => toggleSaved(item.id)} aria-label="حذف"><i className="bi bi-x-lg"></i></button></div>)}</div> : <div className="saved-empty"><i className="bi bi-bookmark-plus"></i><b>هنوز مسیری نساختی</b><span>از کارت‌های بالا چند فناوری را نشانک بزن تا اینجا نمایش داده شوند.</span></div>}</div></div>
      </div></section>

      <section id="architecture" className="container section-block architecture-section"><div className="section-heading"><div><div className="section-kicker">HOW THE PIECES CONNECT</div><h2>این فناوری‌ها چطور کنار هم کار می‌کنند؟</h2><p>یک نمای ساده از ارتباط اجزای یک وب‌سایت فول‌استک.</p></div></div><div className="architecture-flow"><div className="arch-node frontend-node"><i className="bi bi-display"></i><div><b>Frontend</b><small>React · TypeScript · Bootstrap · CSS</small></div><span>رابط کاربری</span></div><div className="arch-connector"><span>درخواست و پاسخ HTTP / JSON</span><i className="bi bi-arrow-down-up"></i></div><div className="arch-node backend-node"><i className="bi bi-cpu"></i><div><b>Backend و API</b><small>Node.js · Express · Python · Java</small></div><span>منطق برنامه</span></div><div className="arch-connector"><span>خواندن و نوشتن اطلاعات</span><i className="bi bi-arrow-down-up"></i></div><div className="database-nodes"><div className="arch-node db-node"><i className="bi bi-table"></i><div><b>SQL</b><small>داده‌های رابطه‌ای</small></div></div><div className="arch-node db-node"><i className="bi bi-leaf"></i><div><b>MongoDB</b><small>داده‌های سندمحور</small></div></div></div><div className="deploy-note"><i className="bi bi-cloud-check"></i><span><b>Git + GitHub + Docker + Deployment</b><small>نسخه‌بندی، بسته‌بندی، آزمایش و انتشار پروژه</small></span></div><div className="service-health"><span className={serviceStatus.python}><i></i>Python API</span><span className={serviceStatus.java}><i></i>Java API</span><span className={serviceStatus.sql}><i></i>SQL</span></div></div></section>

      <section className="bottom-cta"><div className="container bottom-cta-inner"><div><div className="section-kicker">BUILD. LEARN. LAUNCH.</div><h2>اولین قدم را بردار.</h2><p>یک فناوری را انتخاب کن و یادگیری را از همان‌جا شروع کن.</p></div><a href="#technologies" className="btn-primary-glow">رفتن به فهرست فناوری‌ها <i className="bi bi-arrow-left"></i></a></div></section>
    </main>
    <footer className="site-footer"><div className="container"><a className="brand" href="#top"><span className="brand-mark"><i className="bi bi-braces-asterisk"></i></span><span>WEB<span className="brand-accent">VERSE</span><small>دنیای توسعه وب</small></span></a><span>ساخته‌شده برای یادگیری و تجربه‌کردن دنیای وب.</span><a href="#top">بازگشت به بالا <i className="bi bi-arrow-up"></i></a></div></footer>
  </div>;
}
