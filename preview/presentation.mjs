import '@fontsource-variable/vazirmatn';
import Reveal from 'reveal.js';
import 'reveal.js/dist/reveal.css';
import 'reveal.js/dist/theme/white.css';
const style=document.createElement('style');style.textContent=`
:root{--ink:#203b32;--paper:#f5efe5;--wine:#742f40}
body{background:var(--paper)}.reveal{font-family:'Vazirmatn Variable',Vazirmatn,Tahoma,sans-serif;color:var(--ink);font-size:30px}
.reveal .slides{text-align:right}.reveal .slides section{box-sizing:border-box;padding:56px 70px;border-right:8px solid var(--wine)}
.reveal h1,.reveal h2{font-family:inherit;text-transform:none;color:var(--ink);line-height:1.55;font-size:1.8em}
.reveal h1{font-size:2.5em}.reveal .folio{display:block;font-size:.55em;letter-spacing:0;color:var(--wine);margin-bottom:36px}
.reveal .lead{font-size:1.15em;line-height:1.9}.reveal .detail{font-size:.8em;line-height:2;border-top:1px solid #a69e8f;padding-top:24px}
.reveal .accent{background:#e5e9df}.reveal .cover{background:var(--ink);color:var(--paper);border-color:#bca484}.reveal .cover h1,.reveal .cover .folio{color:var(--paper)}
.reveal a{color:var(--wine);text-decoration:underline}.reveal input{font:inherit;width:5em;border:1px solid #82614b;padding:8px;background:white;color:var(--ink)}
.reveal small{font-size:.65em;line-height:1.8}.reveal .controls,.reveal .progress{color:var(--wine)}

.reveal .slides section.campaign-slide{padding:42px 44px;background:#f8f2e7;border-right:8px solid #8a503d}
.reveal .campaign-slide .folio{margin-bottom:20px}
.reveal .campaign-slide-layout{display:grid;grid-template-columns:0.9fr 1.4fr;gap:26px;align-items:center}
.reveal .campaign-slide-layout h2{font-size:1.75em;margin:0 0 18px}
.reveal .campaign-slide-layout .lead{font-size:1em}
.reveal .campaign-slide-layout figure{margin:0;min-width:0}
.reveal .campaign-slide-layout img{width:100%;height:auto;max-height:400px;object-fit:contain;margin:0}
.reveal .campaign-slide-layout figcaption{font-size:.52em;line-height:1.8}
.reveal .campaign-slide-layout a{font-size:.66em}
`;document.head.append(style);
const deck=new Reveal({rtl:true,hash:true,controls:true,progress:true,width:1100,height:760,transition:matchMedia('(prefers-reduced-motion: reduce)').matches?'none':'slide'});deck.initialize();
const fmt=n=>n.toLocaleString('fa-IR');const bind=(id,out,max,fn)=>{const el=document.getElementById(id),target=document.getElementById(out);const render=()=>{const n=el.valueAsNumber;target.textContent=Number.isInteger(n)&&n>=Number(el.min)&&n<=max?fn(n):'عدد معتبر وارد کنید.'};el.addEventListener('input',render);render()};
bind('guests','meal',30,n=>fmt(n*150)+' گرم برنج خام و '+fmt(n*200)+' گرم ماده پروتئینی؛ مقادیر صرفاً فرض نمونه هستند.');
bind('orders','profit',10000,n=>fmt(n*80000-1000000)+' تومان نتیجه روزانه فرضی');
