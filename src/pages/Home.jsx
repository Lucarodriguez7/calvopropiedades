import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* ─────────────────────────────────────────────
   DATOS
───────────────────────────────────────────── */
const CATEGORIAS = [
    { id: 'departamentos', label: 'Departamentos', sub: 'RESIDENCIAL', desc: 'Explorar unidades', img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80' },
    { id: 'casas', label: 'Casas', sub: 'EXCLUSIVO', desc: 'Explorar casas', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80' },
    { id: 'oficinas', label: 'Oficinas', sub: 'CORPORATIVO', desc: 'Ver oficinas', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80' },
    { id: 'locales', label: 'Locales', sub: 'COMERCIAL', desc: 'Ver locales', img: 'https://images.unsplash.com/photo-1582037928769-181f2644ecb7?w=600&q=80' },
];

const PROPIEDADES = [
    { id: 1, titulo: 'Departamento 2 Amb. Centro', zona: 'Centro, Mercedes', precio: 'USD 72.000', tipo: 'Venta', dorms: 1, banos: 1, m2: 55, img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700&q=80' },
    { id: 2, titulo: 'Casa con Pileta y Quincho', zona: 'Barrio Norte, Mercedes', precio: 'USD 185.000', tipo: 'Venta', dorms: 3, banos: 2, m2: 220, img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=700&q=80' },
    { id: 3, titulo: 'Chalet en Barrio Parque', zona: 'Barrio Parque, Mercedes', precio: 'USD 210.000', tipo: 'Venta', dorms: 4, banos: 3, m2: 310, img: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=700&q=80' },
    { id: 4, titulo: 'Local Comercial s/ Av. 29', zona: 'Centro, Mercedes', precio: '$650.000/mes', tipo: 'Alquiler', dorms: 0, banos: 1, m2: 80, img: 'https://images.unsplash.com/photo-1582037928769-181f2644ecb7?w=700&q=80' },
    { id: 5, titulo: 'PH Reciclado con Patio', zona: 'San Martín, Mercedes', precio: 'USD 95.000', tipo: 'Venta', dorms: 2, banos: 1, m2: 110, img: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=700&q=80' },
];

const RATINGS = [
    { label: 'Atención al cliente', value: 5, max: 5 },
    { label: 'Tiempo de respuesta', value: 5, max: 5 },
    { label: 'Recomendación', value: 4.5, max: 5 },
    { label: 'Conocimiento del mercado', value: 4.8, max: 5 },
];

const SEARCH_OPTIONS = {
    ubicacion: ['Mercedes', 'Centro', 'Barrio Norte', 'Barrio Parque', 'San Martín', 'Todos'],
    tipo: ['Departamento', 'Casa', 'Local', 'Oficina', 'PH', 'Terreno'],
    precio: ['Hasta USD 80.000', 'Hasta USD 150.000', 'Hasta USD 250.000', 'Hasta USD 400.000', 'Sin límite'],
};

const WA = 'https://wa.me/5492324476638';

/* ─────────────────────────────────────────────
   CSS GLOBAL
───────────────────────────────────────────── */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800&display=swap');

:root {
  --gold-1:#8B6914; --gold-2:#C9A84C; --gold-3:#FDEAA8;
  --black:#050508; --black2:#0D0D12; --black3:#131318;
  --white:#FFFFFF; --off:#F2EDE4;
  --border:rgba(201,168,76,0.18); --border-s:rgba(255,255,255,0.06);
}
*{margin:0;padding:0;box-sizing:border-box;}
body{background:var(--black);overflow-x:hidden;font-family:'Montserrat',sans-serif;}

@keyframes goldShift{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
@keyframes shimmer{0%{left:-120%}60%,100%{left:160%}}
@keyframes marquee{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
@keyframes floatImg{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}

.gt{background:linear-gradient(120deg,var(--gold-1),var(--gold-2),var(--gold-3),var(--gold-2));background-size:300% 300%;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:goldShift 5s ease infinite;}

.btn-gold{position:relative;display:inline-flex;align-items:center;gap:10px;padding:15px 38px;background:linear-gradient(120deg,var(--gold-1),var(--gold-2),var(--gold-3),var(--gold-2));background-size:300% 300%;animation:goldShift 5s ease infinite;color:#0a0800;font-family:'Montserrat',sans-serif;font-weight:700;font-size:12px;letter-spacing:2.5px;text-transform:uppercase;border:none;cursor:pointer;overflow:hidden;text-decoration:none;transition:transform .25s,box-shadow .25s;}
.btn-gold::before{content:'';position:absolute;top:-60%;left:-120%;width:60%;height:220%;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.45),transparent);transform:skewX(-18deg);animation:shimmer 3.5s ease infinite;}
.btn-gold:hover{transform:translateY(-3px);box-shadow:0 14px 40px rgba(201,168,76,0.45);}

.btn-ghost{display:inline-flex;align-items:center;gap:10px;padding:14px 36px;background:transparent;color:var(--gold-2);font-family:'Montserrat',sans-serif;font-weight:600;font-size:12px;letter-spacing:2.5px;text-transform:uppercase;border:1px solid rgba(201,168,76,0.4);cursor:pointer;text-decoration:none;transition:all .3s;}
.btn-ghost:hover{background:rgba(201,168,76,0.08);border-color:var(--gold-2);transform:translateY(-3px);}

.sec-label{display:flex;align-items:center;gap:12px;margin-bottom:14px;}
.sec-label-line{width:32px;height:1px;background:var(--gold-2);flex-shrink:0;}
.sec-label-text{font-family:'Montserrat',sans-serif;font-size:10px;font-weight:600;letter-spacing:.3em;text-transform:uppercase;color:var(--gold-2);}
.sec-title{font-family:'Montserrat',sans-serif;font-weight:800;font-size:clamp(32px,4.5vw,58px);color:var(--white);line-height:1.1;}
.sec-title-sm{font-family:'Montserrat',sans-serif;font-weight:800;font-size:clamp(24px,3vw,38px);color:var(--white);line-height:1.1;}

.reveal{opacity:0;transform:translateY(32px);transition:opacity .85s cubic-bezier(.16,1,.3,1),transform .85s cubic-bezier(.16,1,.3,1);}
.reveal.visible{opacity:1;transform:translateY(0);}
.rv1{transition-delay:.1s}.rv2{transition-delay:.2s}.rv3{transition-delay:.3s}.rv4{transition-delay:.4s}

.noise{position:fixed;inset:0;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");opacity:.024;pointer-events:none;z-index:9990;}

::-webkit-scrollbar{width:6px}::-webkit-scrollbar-track{background:var(--black)}::-webkit-scrollbar-thumb{background:rgba(201,168,76,.3);border-radius:3px}

/* ══════ HERO ══════ */
.hero{position:relative;min-height:100vh;display:flex;align-items:center;overflow:hidden;background:#050508;}
.hero-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}
.hero-gradient{position:absolute;inset:0;background:linear-gradient(90deg,rgba(5,5,8,0.92) 0%,rgba(5,5,8,0.7) 40%,rgba(5,5,8,0.25) 70%,rgba(5,5,8,0.1) 100%);}
.hero-gradient-bottom{position:absolute;bottom:0;left:0;right:0;height:200px;background:linear-gradient(to top,#050508,transparent);}
.hero-inner{position:relative;z-index:2;width:100%;max-width:1320px;margin:0 auto;padding:140px 60px 80px;}
.hero-content{max-width:720px;}

.hero h1{font-family:'Montserrat',sans-serif;font-weight:800;font-size:clamp(32px,4vw,56px);line-height:1.08;color:var(--white);margin-bottom:24px;}
.hero h1 em{font-style:normal;font-weight:800;background:linear-gradient(120deg,var(--gold-1),var(--gold-2),var(--gold-3),var(--gold-2));background-size:300% 300%;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:goldShift 5s ease infinite;}
.hero-desc{font-family:'Montserrat',sans-serif;font-weight:300;font-size:15px;line-height:1.85;color:rgba(255,255,255,0.55);max-width:500px;margin-bottom:48px;}

/* Search bar - wider */
.hero-search{display:flex;align-items:stretch;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border-radius:14px;overflow:visible;width:100%;max-width:750px;position:relative;}
.hero-search-col{flex:1;position:relative;}
.hero-search-col + .hero-search-col{border-left:1px solid rgba(255,255,255,0.08);}
.hero-search-trigger{display:flex;flex-direction:column;gap:3px;padding:20px 28px;cursor:pointer;transition:background .2s;height:100%;justify-content:center;user-select:none;}
.hero-search-trigger:hover{background:rgba(255,255,255,0.04);}
.hero-search-label{font-size:10px;font-weight:600;letter-spacing:1.8px;text-transform:uppercase;color:rgba(255,255,255,0.4);}
.hero-search-value{font-size:14px;font-weight:500;color:var(--white);display:flex;align-items:center;gap:8px;}
.hero-search-value svg{opacity:.4;flex-shrink:0;transition:transform .3s;}
.hero-search-col.open .hero-search-value svg{transform:rotate(180deg);}

/* Dropdown */
.hero-search-dropdown{position:absolute;top:calc(100% + 8px);left:0;right:0;background:rgba(13,13,18,0.97);border:1px solid rgba(201,168,76,0.15);border-radius:12px;backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);padding:8px 0;z-index:100;opacity:0;transform:translateY(-8px);pointer-events:none;transition:opacity .25s,transform .25s;box-shadow:0 20px 60px rgba(0,0,0,0.6);}
.hero-search-col.open .hero-search-dropdown{opacity:1;transform:translateY(0);pointer-events:all;}
.hero-search-option{padding:12px 24px;font-size:13px;font-weight:400;color:rgba(255,255,255,0.6);cursor:pointer;transition:all .2s;display:flex;align-items:center;justify-content:space-between;}
.hero-search-option:hover{background:rgba(201,168,76,0.08);color:var(--white);}
.hero-search-option.selected{color:var(--gold-2);font-weight:600;}
.hero-search-option.selected::after{content:'✓';font-size:11px;color:var(--gold-2);}

.hero-search-btn{display:flex;align-items:center;gap:8px;padding:0 32px;background:linear-gradient(120deg,var(--gold-1),var(--gold-2),var(--gold-3),var(--gold-2));background-size:300% 300%;animation:goldShift 5s ease infinite;border:none;cursor:pointer;font-family:'Montserrat',sans-serif;font-size:13px;font-weight:700;letter-spacing:1px;color:#0a0800;transition:opacity .2s;white-space:nowrap;border-radius:0 14px 14px 0;min-width:130px;justify-content:center;}
.hero-search-btn:hover{opacity:.9;}

/* Hero stats */
.hero-stats{display:flex;gap:48px;margin-top:56px;flex-wrap:wrap;}
.hero-stat{text-align:left;}
.hero-stat-number{font-family:'Montserrat',sans-serif;font-size:clamp(20px,2.5vw,32px);font-weight:800;line-height:1;background:linear-gradient(120deg,var(--gold-1),var(--gold-2),var(--gold-3),var(--gold-2));background-size:300% 300%;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:goldShift 5s ease infinite;}
.hero-stat-label{font-family:'Montserrat',sans-serif;font-size:8px;font-weight:400;letter-spacing:1.5px;text-transform:uppercase;color:rgba(255,255,255,0.35);margin-top:4px;}

/* ══════ CATEGORÍAS ══════ */
.cat-section{position:relative;padding:110px 0;background:var(--black);overflow:hidden;}
.cat-inner{max-width:1320px;margin:0 auto;padding:0 60px;}
.cat-header{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:52px;flex-wrap:wrap;gap:20px;}
.cat-viewport{overflow:hidden;position:relative;}
.cat-track{display:flex;gap:20px;}
.cat-card{position:relative;flex:0 0 calc(25% - 15px);height:440px;border-radius:14px;overflow:hidden;cursor:pointer;border:2px solid transparent;transition:border-color .4s;}
.cat-card:hover{border-color:rgba(201,168,76,0.35);}
.cat-card-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .8s cubic-bezier(.16,1,.3,1);}
.cat-card:hover .cat-card-img{transform:scale(1.06);}
.cat-card-overlay{position:absolute;inset:0;background:linear-gradient(180deg,rgba(5,5,8,0.1) 0%,rgba(5,5,8,0.78) 100%);transition:background .4s;}
.cat-card:hover .cat-card-overlay{background:linear-gradient(180deg,rgba(5,5,8,0.05) 0%,rgba(5,5,8,0.88) 100%);}
.cat-card-tag{position:absolute;top:16px;left:16px;padding:5px 14px;font-size:9px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;background:linear-gradient(120deg,var(--gold-1),var(--gold-2),var(--gold-3));background-size:200%;animation:goldShift 4s ease infinite;color:#0a0800;border-radius:6px;}
.cat-card-content{position:absolute;bottom:0;left:0;right:0;padding:28px;}
.cat-card-sub{font-size:9px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:rgba(255,255,255,0.4);margin-bottom:6px;}
.cat-card-title{font-family:'Montserrat',sans-serif;font-size:24px;font-weight:800;color:var(--white);margin-bottom:10px;}
.cat-card-explore{display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--gold-2);text-decoration:none;transform:translateY(6px);opacity:0;transition:all .4s;}
.cat-card:hover .cat-card-explore{transform:translateY(0);opacity:1;}
.cat-dots{display:none;justify-content:center;gap:8px;margin-top:24px;}
.cat-dot{width:7px;height:7px;border-radius:50%;border:none;cursor:pointer;padding:0;transition:all .3s;}

/* Score card */
.score-section-grid{display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center;}
.score-card{background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.15);border-radius:8px;overflow:hidden;padding:36px 40px;}
.score-header{display:flex;align-items:center;gap:12px;margin-bottom:28px;padding-bottom:20px;border-bottom:1px solid rgba(201,168,76,0.08);}
.score-bars{display:flex;flex-direction:column;gap:20px;}
.score-cta{margin-top:28px;padding-top:20px;border-top:1px solid rgba(201,168,76,0.08);}
.score-float-img{width:100%;max-width:420px;border-radius:12px;overflow:hidden;animation:floatImg 5s ease-in-out infinite;box-shadow:0 24px 80px rgba(0,0,0,0.5),0 0 0 1px rgba(201,168,76,0.08);}
.score-float-img img{width:100%;height:100%;object-fit:cover;display:block;}

/* ══════ RESPONSIVE ══════ */
@media(max-width:1024px){
  .hero-inner{padding:120px 32px 60px;}
  .hero-search{flex-wrap:wrap;border-radius:10px;}
  .hero-search-col{flex:1 1 45%;min-width:140px;}
  .hero-search-col + .hero-search-col{border-left:none;border-top:1px solid rgba(255,255,255,0.08);}
  .hero-search-btn{flex:1 1 100%;padding:16px;justify-content:center;border-radius:0 0 10px 10px;min-width:auto;}
  .cat-card{flex:0 0 calc(50% - 10px);height:380px;}
  .serv-grid{grid-template-columns:1fr !important;gap:40px !important;}
  .about-grid{grid-template-columns:1fr !important;gap:40px !important;}
  .score-section-grid{grid-template-columns:1fr;gap:40px;}
}
@media(max-width:768px){
  .hero-inner{padding:110px 20px 48px;}
  .hero h1{font-size:clamp(32px,8vw,48px);}
  .hero-desc{font-size:14px;margin-bottom:32px;}
  .hero-search{flex-direction:column;}
  .hero-search-col + .hero-search-col{border-left:none;border-top:1px solid rgba(255,255,255,0.08);}
  .hero-search-trigger{padding:14px 20px;}
  .hero-search-btn{padding:16px 20px;justify-content:center;border-radius:0 0 14px 14px;min-width:auto;}
  .hero-stats{gap:28px;margin-top:40px;}
  .cat-inner{padding:0 20px;}
  .cat-card{flex:0 0 78vw;height:340px;}
  .cat-card .cat-card-explore{transform:translateY(0);opacity:1;}
  .cat-dots{display:flex;}
  .sec-inner-r{padding:0 20px !important;}
  .feat-grid{grid-template-columns:1fr !important;}
  .stats-grid{grid-template-columns:1fr 1fr !important;gap:12px !important;}
  .score-section-grid{grid-template-columns:1fr;}
  .score-float-img{max-width:100%;}
}
@media(max-width:480px){
  .hero h1{font-size:28px;}
  .cat-card{flex:0 0 85vw;height:300px;}
  .cat-card-title{font-size:20px;}
}
`;

/* ─────────────────────────────────────────────
   HOOKS
───────────────────────────────────────────── */
function useReveal() {
    useEffect(() => {
        const io = new IntersectionObserver(
            (entries) => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } }),
            { threshold: 0.12, rootMargin: '0px 0px -48px 0px' }
        );
        document.querySelectorAll('.reveal').forEach(el => io.observe(el));
        return () => io.disconnect();
    });
}

/* ─────────────────────────────────────────────
   SEARCH DROPDOWN
───────────────────────────────────────────── */
function SearchCol({ label, value, options, onChange, isOpen, onToggle }) {
    const ref = useRef(null);
    useEffect(() => {
        const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) onToggle(false); };
        if (isOpen) document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, [isOpen, onToggle]);

    return (
        <div className={`hero-search-col${isOpen ? ' open' : ''}`} ref={ref}>
            <div className="hero-search-trigger" onClick={() => onToggle(!isOpen)}>
                <span className="hero-search-label">{label}</span>
                <span className="hero-search-value">
                    {value}
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M3 4.5l3 3 3-3" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
            </div>
            <div className="hero-search-dropdown">
                {options.map(opt => (
                    <div key={opt} className={`hero-search-option${opt === value ? ' selected' : ''}`}
                        onClick={() => { onChange(opt); onToggle(false); }}>
                        {opt}
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ─────────────────────────────────────────────
   COMPONENTE PRINCIPAL
───────────────────────────────────────────── */
export default function Home() {
    const [propIdx, setPropIdx] = useState(0);
    const [catIdx, setCatIdx] = useState(0);
    const [ratingVisible, setRatingVisible] = useState(false);
    const ratingRef = useRef(null);

    // Search state
    const [searchUbi, setSearchUbi] = useState('Mercedes');
    const [searchTipo, setSearchTipo] = useState('Departamento');
    const [searchPrecio, setSearchPrecio] = useState('Sin límite');
    const [openDrop, setOpenDrop] = useState(null);

    const heroRef = useRef(null);
    const heroH1Ref = useRef(null);
    const heroDescRef = useRef(null);
    const heroSearchRef = useRef(null);
    const heroStatsRef = useRef(null);
    const catSectionRef = useRef(null);
    const catCardsRef = useRef([]);
    const catHeaderRef = useRef(null);
    const catTrackRef = useRef(null);

    useEffect(() => {
        if (document.getElementById('calvo-css')) return;
        const s = document.createElement('style');
        s.id = 'calvo-css';
        s.textContent = CSS;
        document.head.appendChild(s);
        return () => { const el = document.getElementById('calvo-css'); if (el) el.remove(); };
    }, []);

    useReveal();

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
            tl.fromTo(heroH1Ref.current?.children || [], { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.15 }, 0.3)
                .fromTo(heroDescRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, 0.7)
                .fromTo(heroSearchRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, 0.9)
                .fromTo(heroStatsRef.current?.children || [], { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.12 }, 1.2);
        }, heroRef);
        return () => ctx.revert();
    }, []);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(catHeaderRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: catSectionRef.current, start: 'top 80%' } });
            gsap.fromTo(catCardsRef.current, { y: 60, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: catSectionRef.current, start: 'top 70%' } });
        }, catSectionRef);
        return () => ctx.revert();
    }, []);

    useEffect(() => {
        if (!ratingRef.current) return;
        const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setRatingVisible(true); io.disconnect(); } }, { threshold: 0.3 });
        io.observe(ratingRef.current);
        return () => io.disconnect();
    }, []);

    const catTouch = useRef(null);
    const onCatTouchStart = e => { catTouch.current = e.touches[0].clientX; };
    const onCatTouchEnd = e => {
        if (!catTouch.current) return;
        const dx = e.changedTouches[0].clientX - catTouch.current;
        if (dx < -50 && catIdx < CATEGORIAS.length - 1) setCatIdx(i => i + 1);
        if (dx > 50 && catIdx > 0) setCatIdx(i => i - 1);
        catTouch.current = null;
    };
    useEffect(() => {
        if (!catTrackRef.current || window.innerWidth > 768) return;
        gsap.to(catTrackRef.current, { x: -catIdx * (window.innerWidth * 0.78 + 20), duration: 0.5, ease: 'power3.out' });
    }, [catIdx]);

    const propTouch = useRef(null);
    const onPropTouchStart = e => { propTouch.current = e.touches[0].clientX; };
    const onPropTouchEnd = e => {
        if (!propTouch.current) return;
        const dx = e.changedTouches[0].clientX - propTouch.current;
        if (dx < -50 && propIdx < PROPIEDADES.length - 1) setPropIdx(i => i + 1);
        if (dx > 50 && propIdx > 0) setPropIdx(i => i - 1);
        propTouch.current = null;
    };

    return (
        <div style={{ background: 'var(--black)', minHeight: '100vh', overflowX: 'hidden', fontFamily: "'Montserrat',sans-serif" }}>
            <div className="noise" />

            {/* ══════ HERO ══════ */}
            <section className="hero" ref={heroRef}>
                <img className="hero-bg" src="hero.png" alt="Propiedad" />
                <div className="hero-gradient" />
                <div className="hero-gradient-bottom" />
                <div className="hero-inner">
                    <div className="hero-content">
                        <h1 ref={heroH1Ref}>
                            <span style={{ display: 'block' }}>Encontrá el lugar</span>
                            <span style={{ display: 'block' }}>que podés llamar <em>hogar</em></span>
                        </h1>
                        <p className="hero-desc" ref={heroDescRef}>
                            En Calvo Propiedades te acompañamos a encontrar la propiedad ideal en Mercedes, Buenos Aires. Venta, alquiler y tasaciones con atención personalizada y transparencia total.
                        </p>

                        <div className="hero-search" ref={heroSearchRef}>
                            <SearchCol label="Ubicación" value={searchUbi} options={SEARCH_OPTIONS.ubicacion} isOpen={openDrop === 'ubi'} onChange={setSearchUbi} onToggle={v => setOpenDrop(v ? 'ubi' : null)} />
                            <SearchCol label="Tipo de propiedad" value={searchTipo} options={SEARCH_OPTIONS.tipo} isOpen={openDrop === 'tipo'} onChange={setSearchTipo} onToggle={v => setOpenDrop(v ? 'tipo' : null)} />
                            <SearchCol label="Precio" value={searchPrecio} options={SEARCH_OPTIONS.precio} isOpen={openDrop === 'precio'} onChange={setSearchPrecio} onToggle={v => setOpenDrop(v ? 'precio' : null)} />
                            <button className="hero-search-btn" onClick={() => { /* link to catalog later */ }}>
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="7" cy="7" r="5" stroke="#0a0800" strokeWidth="1.8" /><path d="M11 11l3.5 3.5" stroke="#0a0800" strokeWidth="1.8" strokeLinecap="round" /></svg>
                                Buscar
                            </button>
                        </div>

                        <div className="hero-stats" ref={heroStatsRef}>
                            {[['+ 200', 'Propiedades vendidas'], ['7 Años', 'De experiencia'], ['98%', 'Satisfacción']].map(([n, l]) => (
                                <div key={l} className="hero-stat">
                                    <div className="hero-stat-number">{n}</div>
                                    <div className="hero-stat-label">{l}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════ MARQUEE ══════ */}
            <div style={sMarqueeWrap}>
                <div style={sMarqueeTrack}>
                    {[0, 1].map(r => (<div key={r} style={{ display: 'flex', flexShrink: 0 }}>{['Venta', '·', 'Alquiler', '·', 'Tasaciones', '·', 'Asesoramiento', '·', 'Inversiones', '·', 'Administración', '·'].map((t, i) => (<span key={`${r}-${i}`} style={sMarqueeItem}>{t}</span>))}</div>))}
                </div>
            </div>

            {/* ══════ CATEGORÍAS ══════ */}
            <section className="cat-section" ref={catSectionRef} id="categorias">
                <div className="cat-inner">
                    <div className="cat-header" ref={catHeaderRef}>
                        <div>
                            <div className="sec-label"><div className="sec-label-line" /><span className="sec-label-text">¿Qué estás buscando?</span></div>
                            <h2 style={{ fontWeight: 800, fontSize: 'clamp(28px,4vw,48px)', color: 'var(--white)', lineHeight: 1.1 }}>Encontrá el espacio <span className="gt">ideal.</span></h2>
                            <p style={{ fontWeight: 300, fontSize: 14, color: 'rgba(255,255,255,0.45)', marginTop: 12, lineHeight: 1.8, maxWidth: 480 }}>Desde el hogar de tus sueños hasta el próximo paso para tu negocio.</p>
                        </div>
                        <a href="#" className="btn-ghost" onClick={e => e.preventDefault()}>Ver catálogo →</a>
                    </div>
                    <div className="cat-viewport" onTouchStart={onCatTouchStart} onTouchEnd={onCatTouchEnd}>
                        <div className="cat-track" ref={catTrackRef}>
                            {CATEGORIAS.map((cat, i) => (
                                <a href="#" key={cat.id} className="cat-card" ref={el => catCardsRef.current[i] = el} onClick={e => e.preventDefault()}>
                                    <img className="cat-card-img" src={cat.img} alt={cat.label} loading="lazy" />
                                    <div className="cat-card-overlay" />
                                    <div className="cat-card-tag">{cat.sub}</div>
                                    <div className="cat-card-content">
                                        <div className="cat-card-sub">{cat.sub}</div>
                                        <div className="cat-card-title">{cat.label}</div>
                                        <span className="cat-card-explore">Explorar →</span>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>
                    <div className="cat-dots">{CATEGORIAS.map((_, i) => (<button key={i} onClick={() => setCatIdx(i)} className="cat-dot" style={{ background: i === catIdx ? 'var(--gold-2)' : 'rgba(201,168,76,0.25)', transform: i === catIdx ? 'scale(1.3)' : 'scale(1)' }} />))}</div>
                </div>
            </section>

            {/* ══════ SERVICIOS ══════ */}
            <section style={{ ...sSec, background: 'var(--black2)', borderTop: '1px solid var(--border-s)', borderBottom: '1px solid var(--border-s)' }} id="servicios">
                <div className="sec-inner-r" style={sSecInner}>
                    <div className="serv-grid" style={sServGrid}>
                        <div className="reveal" style={{ position: 'relative' }}>
                            <div style={sServImgWrap}>
                                <div style={sServImg1}><img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /><div style={sServImg1Overlay} /></div>
                                <div style={sServImg2} className="reveal rv2"><img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
                                <div style={sServBadge} className="reveal rv3">
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                        <div style={{ display: 'flex' }}>{['MG', 'RA', 'LF', 'SP'].map((ini, i) => (<div key={ini} style={{ ...sAvatar, marginLeft: i === 0 ? 0 : -8, zIndex: 4 - i }}><span style={{ fontSize: 9, fontWeight: 700, color: 'var(--gold-2)' }}>{ini}</span></div>))}</div>
                                        <div><div style={{ fontSize: 18, fontWeight: 800, color: 'var(--white)', lineHeight: 1 }}>+800</div><div style={{ fontSize: 9, letterSpacing: '.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)', marginTop: 2 }}>Clientes satisfechos</div></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                            <div className="reveal">
                                <div className="sec-label"><div className="sec-label-line" /><span className="sec-label-text">Bienvenido a tu próxima inversión</span></div>
                                <h2 style={{ fontWeight: 800, fontSize: 'clamp(28px,3.5vw,48px)', color: 'var(--white)', lineHeight: 1.1, marginBottom: 16 }}>en <span className="gt">Mercedes.</span></h2>
                                <p style={{ fontWeight: 300, fontSize: 14, color: 'rgba(255,255,255,0.5)', lineHeight: 1.85, marginBottom: 36, maxWidth: 480 }}>Nos especializamos en propiedades con foco en inversión y calidad de vida. Cada oportunidad viene con análisis del mercado local y acompañamiento integral.</p>
                            </div>
                            <div className="feat-grid" style={sFeatGrid}>
                                {[{ ico: <SearchIco />, title: 'Búsqueda a medida', desc: 'Analizamos tu perfil y te acercamos opciones que se ajustan a lo que buscás.' }, { ico: <TasIco />, title: 'Tasación gratuita', desc: 'Valuación profesional basada en datos reales del mercado local.' }, { ico: <LegalIco />, title: 'Respaldo legal', desc: 'Documentación verificada y acompañamiento jurídico en cada operación.' }, { ico: <InvIco />, title: 'Inversión inteligente', desc: 'Te asesoramos sobre ROI, renta proyectada y revalorización.' }].map((f, i) => (
                                    <div key={f.title} className={`reveal rv${i + 1}`} style={sFeature}><div style={{ marginBottom: 12 }}>{f.ico}</div><div style={{ fontSize: 13, fontWeight: 700, color: 'var(--white)', marginBottom: 6 }}>{f.title}</div><div style={{ fontSize: 12, fontWeight: 300, color: 'rgba(255,255,255,0.45)', lineHeight: 1.7 }}>{f.desc}</div></div>
                                ))}
                            </div>
                            <div className="reveal rv4" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 32 }}>
                                <a href="#propiedades" className="btn-gold">Explorar propiedades →</a>
                                <a href={WA + '?text=Hola, quiero asesoramiento'} target="_blank" rel="noreferrer" className="btn-ghost" style={{ display: 'flex', alignItems: 'center', gap: 8 }}><WaIcoSmall />+54 9 2324 47-6638</a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════ PROPIEDADES ══════ */}
            <section style={sSec} id="propiedades">
                <div className="sec-inner-r" style={sSecInner}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 52, flexWrap: 'wrap', gap: 20 }}>
                        <div className="reveal">
                            <div className="sec-label"><div className="sec-label-line" /><span className="sec-label-text">Selección exclusiva</span></div>
                            <h2 className="sec-title-sm">Propiedades <span className="gt">destacadas</span></h2>
                        </div>
                        <div className="reveal rv2" style={{ display: 'flex', gap: 10 }}>
                            <button onClick={() => setPropIdx(i => Math.max(0, i - 1))} style={{ ...sArrow, opacity: propIdx === 0 ? .3 : 1 }}><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M11 4L6 9l5 5" stroke="var(--gold-2)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
                            <button onClick={() => setPropIdx(i => Math.min(PROPIEDADES.length - 1, i + 1))} style={{ ...sArrow, opacity: propIdx === PROPIEDADES.length - 1 ? .3 : 1 }}><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M7 4l5 5-5 5" stroke="var(--gold-2)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
                        </div>
                    </div>
                    <div style={{ overflow: 'hidden' }} onTouchStart={onPropTouchStart} onTouchEnd={onPropTouchEnd}>
                        <div style={{ display: 'flex', gap: 24, transition: 'transform .55s cubic-bezier(.16,1,.3,1)', transform: `translateX(calc(-${propIdx} * (min(340px, 90vw) + 24px)))` }}>
                            {PROPIEDADES.map(p => <PropCard key={p.id} prop={p} />)}
                        </div>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 32 }}>
                        {PROPIEDADES.map((_, i) => <button key={i} onClick={() => setPropIdx(i)} style={{ width: 6, height: 6, borderRadius: '50%', border: 'none', cursor: 'pointer', transition: 'all .3s', padding: 0, background: i === propIdx ? 'var(--gold-2)' : 'rgba(201,168,76,0.25)', transform: i === propIdx ? 'scale(1.3)' : 'scale(1)' }} />)}
                    </div>
                    <div style={{ textAlign: 'center', marginTop: 44 }} className="reveal"><a href="#" className="btn-ghost" onClick={e => e.preventDefault()}>Ver todas las propiedades →</a></div>
                </div>
            </section>

            {/* ══════ NOSOTROS ══════ */}
            <section style={{ ...sSec, background: 'var(--black3)', borderTop: '1px solid var(--border-s)' }} id="nosotros">
                <div className="sec-inner-r" style={sSecInner}>
                    <div className="about-grid" style={sAboutGrid}>
                        <div>
                            <div className="reveal"><div className="sec-label"><div className="sec-label-line" /><span className="sec-label-text">Quiénes somos</span></div><h2 style={{ fontWeight: 800, fontSize: 'clamp(28px,4vw,52px)', color: 'var(--white)', lineHeight: 1.1, marginBottom: 20 }}>Construyendo <span className="gt">confianza.</span></h2></div>
                            <div className="reveal rv1" style={{ width: 48, height: 2, background: 'linear-gradient(90deg,var(--gold-2),transparent)', marginBottom: 28 }} />
                            <p className="reveal rv2" style={{ fontWeight: 300, fontSize: 14, color: 'rgba(255,255,255,0.5)', lineHeight: 1.9, marginBottom: 20 }}>En Calvo Propiedades entendemos que cada operación es una de las decisiones más importantes de tu vida. Trabajamos con transparencia y atención personalizada.</p>
                            <p className="reveal rv3" style={{ fontWeight: 300, fontSize: 14, color: 'rgba(255,255,255,0.5)', lineHeight: 1.9, marginBottom: 36 }}>Desde Mercedes, Buenos Aires, acompañamos a compradores, vendedores e inversores con tasaciones precisas y gestión legal integral.</p>
                            <div className="reveal rv4" style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}><a href={WA + '?text=Hola, quiero tasar mi propiedad'} target="_blank" rel="noreferrer" className="btn-gold">Tasá tu propiedad</a><a href="#contacto" className="btn-ghost">Contactanos</a></div>
                        </div>
                        <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, alignSelf: 'center' }}>
                            {[{ n: '+200', l: 'Propiedades vendidas' }, { n: '7 Años', l: 'En el mercado' }, { n: '98%', l: 'Clientes satisfechos' }, { n: '24hs', l: 'Tiempo de respuesta' }].map((s, i) => (
                                <div key={s.l} className={`reveal rv${i + 1}`} style={sStatBox}><div className="gt" style={{ fontSize: 'clamp(32px,3.5vw,52px)', fontWeight: 300, lineHeight: 1, marginBottom: 8 }}>{s.n}</div><div style={{ fontSize: 9, fontWeight: 600, letterSpacing: '.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)' }}>{s.l}</div></div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════ ZONAPROP ══════ */}
            <section style={{ ...sSec, background: 'var(--black2)', borderTop: '1px solid var(--border-s)' }} ref={ratingRef}>
                <div className="sec-inner-r" style={sSecInner}>
                    <div style={{ textAlign: 'center', marginBottom: 52 }} className="reveal">
                        <div className="sec-label" style={{ justifyContent: 'center' }}><div className="sec-label-line" /><span className="sec-label-text">Reputación verificada</span><div className="sec-label-line" style={{ background: 'linear-gradient(90deg,var(--gold-2),transparent)' }} /></div>
                        <h2 className="sec-title">Nuestra puntuación en <span className="gt">Zonaprop</span></h2>
                    </div>

                    <div className="score-section-grid">
                        {/* Izquierda: Score card */}
                        <div className="reveal rv1">
                            <div className="score-card">
                                <div className="score-header">
                                    <svg width="32" height="32" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="#C9A84C" /></svg>
                                    <span className="gt" style={{ fontSize: 48, fontWeight: 800, lineHeight: 1 }}>4.6</span>
                                    <div style={{ marginLeft: 8 }}>
                                        <div style={{ fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.6)', letterSpacing: '.1em', textTransform: 'uppercase' }}>Puntuación general</div>
                                        <div style={{ fontSize: 11, fontWeight: 300, color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>Calificaciones verificadas</div>
                                    </div>
                                </div>
                                <div className="score-bars">
                                    {RATINGS.map((r, i) => (
                                        <div key={r.label}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                                                <span style={{ fontSize: 12, fontWeight: 500, color: 'rgba(255,255,255,0.7)' }}>{r.label}</span>
                                                <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--gold-2)' }}>{r.value}/{r.max}</span>
                                            </div>
                                            <div style={{ height: 6, background: 'rgba(255,255,255,0.07)', borderRadius: 3, overflow: 'hidden' }}>
                                                <div style={{ height: '100%', width: ratingVisible ? `${(r.value / r.max) * 100}%` : '0%', background: 'linear-gradient(90deg,var(--gold-1),var(--gold-2),var(--gold-3))', borderRadius: 3, transition: `width 1.2s cubic-bezier(.16,1,.3,1) ${.15 + i * .2}s` }} />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="score-cta">
                                    <a href="https://www.zonaprop.com.ar/inmobiliarias/calvo-propiedades_30419403-inmuebles.html?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQMMjU2MjgxMDQwNTU4AAGn1DBJ-yDcpyMZULvtWsn5kG5OYS7OTImYybg6OfCxeTLjwGOU0GsgM8MRZLw_aem_8A9f-00FHTOjXD-QkyXAaA" target="_blank" rel="noreferrer" className="btn-gold" style={{ width: '100%', justifyContent: 'center', padding: '14px 24px' }}>
                                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M5.5 2H3a1 1 0 00-1 1v8a1 1 0 001 1h8a1 1 0 001-1V8.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /><path d="M8 2h4v4M7 7l5-5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                        Ver en Zonaprop
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="reveal rv3" style={{ display: 'flex', justifyContent: 'center' }}>
                            <img
                                src="zonap.png"
                                alt="Propiedad Calvo"
                                style={{
                                    width: '100%',
                                    maxWidth: 500,
                                    height: 'auto',
                                    display: 'block'
                                }}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════ CTA ══════ */}
            <section style={sCta} id="contacto">
                <div style={sCtaGlow} />
                <div style={{ ...sGridWrap, opacity: .4 }}>{[20, 50, 80].map(l => <div key={l} style={{ ...sGridV, left: `${l}%` }} />)}{[40, 70].map(t => <div key={t} style={{ ...sGridH, top: `${t}%` }} />)}</div>
                <div style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginBottom: 24 }} className="reveal"><div style={{ width: 60, height: 1, background: 'linear-gradient(90deg,transparent,var(--gold-2))' }} /><div style={{ width: 8, height: 8, background: 'var(--gold-2)', transform: 'rotate(45deg)' }} /><div style={{ width: 60, height: 1, background: 'linear-gradient(90deg,var(--gold-2),transparent)' }} /></div>
                    <h2 className="reveal rv1" style={{ fontWeight: 800, fontSize: 'clamp(28px,5vw,64px)', color: 'var(--white)', lineHeight: 1.1, marginBottom: 16 }}>¿Listo para el <span className="gt">próximo paso?</span></h2>
                    <p className="reveal rv2" style={{ fontWeight: 300, fontSize: 15, color: 'rgba(255,255,255,0.45)', maxWidth: 480, margin: '0 auto 44px', lineHeight: 1.8 }}>Escribinos por WhatsApp y recibí asesoramiento inmediato. Sin formularios, sin esperas.</p>
                    <div className="reveal rv3" style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
                        <a href={WA + '?text=Hola, quiero asesoramiento'} target="_blank" rel="noreferrer" className="btn-gold" style={{ fontSize: 13, padding: '18px 48px' }}><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.025.506 3.932 1.395 5.608L.054 23.395a.5.5 0 00.611.586l5.584-1.468A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22a9.94 9.94 0 01-5.332-1.546l-.382-.228-3.32.873.884-3.236-.253-.4A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" /></svg>Escribinos ahora</a>
                        <a href="tel:+5492324476638" className="btn-ghost">Llamar al +54 9 2324 47-6638</a>
                    </div>
                </div>
            </section>

            <a href={WA + '?text=Hola, estoy navegando su web'} target="_blank" rel="noreferrer" style={sWaFloat}><svg width="28" height="28" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.025.506 3.932 1.395 5.608L.054 23.395a.5.5 0 00.611.586l5.584-1.468A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22a9.94 9.94 0 01-5.332-1.546l-.382-.228-3.32.873.884-3.236-.253-.4A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" /></svg></a>
        </div>
    );
}

/* ─── SUB-COMPONENTES ─── */
function PropCard({ prop }) {
    const [hov, setHov] = useState(false);
    return (
        <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{ ...sPropCard, borderColor: hov ? 'rgba(201,168,76,0.3)' : 'rgba(201,168,76,0.08)', transform: hov ? 'translateY(-8px)' : 'translateY(0)', boxShadow: hov ? '0 28px 70px rgba(0,0,0,0.55)' : '0 4px 20px rgba(0,0,0,0.2)' }}>
            <div style={{ position: 'relative', height: 240, overflow: 'hidden', flexShrink: 0 }}>
                <img src={prop.img} alt={prop.titulo} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform .7s cubic-bezier(.16,1,.3,1)', transform: hov ? 'scale(1.07)' : 'scale(1)' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,transparent 45%,rgba(5,5,8,0.85))' }} />
                <div style={{ position: 'absolute', top: 14, left: 14, padding: '5px 14px', fontSize: 9, fontWeight: 700, letterSpacing: '.18em', textTransform: 'uppercase', background: 'linear-gradient(120deg,var(--gold-1),var(--gold-2),var(--gold-3))', color: '#0a0800', backgroundSize: '200%', animation: 'goldShift 4s ease infinite' }}>{prop.tipo}</div>
            </div>
            <div style={{ padding: '22px 24px 24px' }}>
                <div className="gt" style={{ fontSize: 24, fontWeight: 400, lineHeight: 1, marginBottom: 6 }}>{prop.precio}</div>
                <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--white)', marginBottom: 4 }}>{prop.titulo}</div>
                <div style={{ fontSize: 11, fontWeight: 300, color: 'rgba(255,255,255,0.4)', marginBottom: 18, display: 'flex', alignItems: 'center', gap: 5 }}><svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M6 1a3.5 3.5 0 00-3.5 3.5C2.5 7.5 6 11 6 11s3.5-3.5 3.5-6.5A3.5 3.5 0 006 1zm0 4.5a1 1 0 110-2 1 1 0 010 2z" fill="rgba(255,255,255,0.4)" /></svg>{prop.zona}</div>
                <div style={{ display: 'flex', gap: 16, paddingTop: 14, borderTop: '1px solid rgba(201,168,76,0.08)', alignItems: 'center' }}>
                    {prop.dorms > 0 && <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}><span style={{ fontWeight: 600, color: 'var(--off)' }}>{prop.dorms}</span> dorm.</div>}
                    <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}><span style={{ fontWeight: 600, color: 'var(--off)' }}>{prop.banos}</span> baño{prop.banos > 1 ? 's' : ''}</div>
                    <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}><span style={{ fontWeight: 600, color: 'var(--off)' }}>{prop.m2}m²</span></div>
                    <a href={WA + `?text=Hola, me interesa: ${prop.titulo} (${prop.precio})`} target="_blank" rel="noreferrer" style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center', width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg,#25D366,#128C7E)', flexShrink: 0, transition: 'transform .2s', transform: hov ? 'scale(1.1)' : 'scale(1)' }}><svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.025.506 3.932 1.395 5.608L.054 23.395a.5.5 0 00.611.586l5.584-1.468A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22a9.94 9.94 0 01-5.332-1.546l-.382-.228-3.32.873.884-3.236-.253-.4A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" /></svg></a>
                </div>
            </div>
        </div>
    );
}

const SearchIco = () => <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="8.5" cy="8.5" r="5.5" stroke="url(#si)" strokeWidth="1.5" /><path d="M13 13l4 4" stroke="url(#si)" strokeWidth="1.5" strokeLinecap="round" /><defs><linearGradient id="si" x1="0" y1="0" x2="20" y2="20"><stop stopColor="#C9A84C" /><stop offset="1" stopColor="#FDEAA8" /></linearGradient></defs></svg>;
const TasIco = () => <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><rect x="2" y="4" width="16" height="13" rx="2" stroke="url(#ti)" strokeWidth="1.5" /><path d="M6 8h8M6 12h5" stroke="url(#ti)" strokeWidth="1.5" strokeLinecap="round" /><defs><linearGradient id="ti" x1="0" y1="0" x2="20" y2="20"><stop stopColor="#C9A84C" /><stop offset="1" stopColor="#FDEAA8" /></linearGradient></defs></svg>;
const LegalIco = () => <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 2l7 3v5c0 4-3 7-7 8-4-1-7-4-7-8V5l7-3z" stroke="url(#li)" strokeWidth="1.5" strokeLinejoin="round" /><path d="M7 10l2 2 4-4" stroke="url(#li)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><defs><linearGradient id="li" x1="0" y1="0" x2="20" y2="20"><stop stopColor="#C9A84C" /><stop offset="1" stopColor="#FDEAA8" /></linearGradient></defs></svg>;
const InvIco = () => <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M3 14l4-4 3 3 4-5 3 2" stroke="url(#ii)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><circle cx="17" cy="5" r="2" stroke="url(#ii)" strokeWidth="1.5" /><defs><linearGradient id="ii" x1="0" y1="0" x2="20" y2="20"><stop stopColor="#C9A84C" /><stop offset="1" stopColor="#FDEAA8" /></linearGradient></defs></svg>;
const WaIcoSmall = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--gold-2)"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.025.506 3.932 1.395 5.608L.054 23.395a.5.5 0 00.611.586l5.584-1.468A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22a9.94 9.94 0 01-5.332-1.546l-.382-.228-3.32.873.884-3.236-.253-.4A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" /></svg>;

/* ─── STYLES ─── */
const sMarqueeWrap = { background: 'var(--black)', borderTop: '1px solid rgba(201,168,76,0.07)', borderBottom: '1px solid rgba(201,168,76,0.07)', padding: '18px 0', overflow: 'hidden' };
const sMarqueeTrack = { display: 'flex', animation: 'marquee 28s linear infinite' };
const sMarqueeItem = { fontSize: 17, fontWeight: 400, color: 'rgba(201,168,76,0.22)', letterSpacing: '.28em', textTransform: 'uppercase', padding: '0 40px', flexShrink: 0 };
const sSec = { position: 'relative', padding: '110px 0', background: 'var(--black)', overflow: 'hidden' };
const sSecInner = { maxWidth: 1320, margin: '0 auto', padding: '0 60px' };
const sServGrid = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' };
const sServImgWrap = { position: 'relative', height: 500 };
const sServImg1 = { position: 'absolute', top: 0, left: 0, right: 60, height: 380, overflow: 'hidden', borderRadius: 2 };
const sServImg1Overlay = { position: 'absolute', inset: 0, background: 'linear-gradient(180deg,transparent 60%,rgba(13,13,18,0.7))' };
const sServImg2 = { position: 'absolute', bottom: 0, right: 0, width: '52%', height: 220, overflow: 'hidden', border: '3px solid var(--black2)', borderRadius: 2, boxShadow: '0 20px 60px rgba(0,0,0,0.6)' };
const sServBadge = { position: 'absolute', bottom: 40, left: -20, background: 'rgba(13,13,18,0.95)', border: '1px solid rgba(201,168,76,0.2)', padding: '16px 20px', backdropFilter: 'blur(10px)', boxShadow: '0 8px 40px rgba(0,0,0,0.5)' };
const sAvatar = { width: 30, height: 30, borderRadius: '50%', background: 'rgba(201,168,76,0.15)', border: '2px solid rgba(13,13,18,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center' };
const sFeatGrid = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 };
const sFeature = { padding: '20px', border: '1px solid rgba(255,255,255,0.05)', transition: 'border-color .3s', borderRadius: 2 };
const sArrow = { width: 44, height: 44, border: '1px solid rgba(201,168,76,0.25)', background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all .2s', borderRadius: 2 };
const sPropCard = { width: 'min(340px,82vw)', flexShrink: 0, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(201,168,76,0.08)', borderRadius: 2, overflow: 'hidden', transition: 'all .45s cubic-bezier(.16,1,.3,1)', display: 'flex', flexDirection: 'column' };
const sAboutGrid = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' };
const sStatBox = { padding: '28px 24px', border: '1px solid rgba(201,168,76,0.1)', borderRadius: 2, transition: 'all .3s' };
const sCta = { position: 'relative', padding: '140px 48px', background: 'var(--black)', overflow: 'hidden' };
const sCtaGlow = { position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 700, height: 700, background: 'radial-gradient(circle, rgba(201,168,76,0.07), transparent 70%)', pointerEvents: 'none' };
const sGridWrap = { position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 };
const sGridV = { position: 'absolute', top: 0, width: 1, height: '100%', background: 'linear-gradient(to bottom, transparent, rgba(201,168,76,0.05), transparent)' };
const sGridH = { position: 'absolute', left: 0, height: 1, width: '100%', background: 'linear-gradient(to right, transparent, rgba(201,168,76,0.05), transparent)' };
const sWaFloat = { position: 'fixed', bottom: 28, right: 28, width: 58, height: 58, background: 'linear-gradient(135deg,#25D366,#128C7E)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 24px rgba(37,211,102,0.4)', zIndex: 999, transition: 'transform .2s', textDecoration: 'none' };