// FESTIVAL editorial campaign layer. Assets are first-party generated concepts,
// delivered only in protected preview. No customer data or external image requests.
const sets=Object.freeze({
 C01:{hero:'c01-hero.webp',support:'c01-story-1.webp',alt:'c01-story-2.webp',tone:'meal'},
 C02:{hero:'c02-story-1.webp',support:'c02-story-2.webp',tone:'pickup'},
 C03:{hero:'c03-story-1.webp',support:'c03-story-2.webp',tone:'discovery'},
 C04:{hero:'c04-story-1.webp',support:'c04-story-2.webp',tone:'guidance'}
});
export const campaignAssetNames=Object.freeze([...new Set(Object.values(sets).flatMap(x=>[x.hero,x.support,x.alt].filter(Boolean)))]);
export function campaignAsset(id,slot='hero'){return Object.hasOwn(sets,id)&&Object.hasOwn(sets[id],slot)&&slot!=='tone'?'/festival-art/'+sets[id][slot]:null}
export function campaignTone(id){return Object.hasOwn(sets,id)?sets[id].tone:null}
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=String(text);return n}
const notice='تصویر مفهومی تولیدشده با هوش مصنوعی؛ نه عکس واقعی شعبه، مشتری یا خدمت فعال.';
function text(s){return typeof s==='string'&&s.trim()?s.trim():''}
function photo(id,slot,alt){const path=campaignAsset(id,slot);if(!path)return null;const img=el('img','campaign-photo');img.src=path;img.alt=text(alt)||'تصویر مفهومی از تجربه پیشنهادی';img.loading=slot==='hero'?'eager':'lazy';img.decoding='async';img.width=slot==='hero'&&id==='C01'?1400:828;img.height=slot==='hero'&&id==='C01'?788:464;img.addEventListener('error',()=>{img.hidden=true;const fallback=el('p','photo-fallback','تصویر در این محیط بارگذاری نشد؛ نمایش مفهومی قبلی در پرونده حفظ شده است.');img.after(fallback)},{once:true});return img}
export function renderCampaignHero(id,d){if(!campaignTone(id)||!text(d?.slogan))return null;const fig=el('figure','campaign-hero');fig.dataset.tone=campaignTone(id);const image=photo(id,'hero',d.heroAlt);const copy=el('div','campaign-hero-copy');copy.append(el('span','campaign-kicker','فستیوال / ایده خلاقانه پیشنهادی'),el('h3','campaign-slogan',d.slogan),el('p','campaign-subline',d.subline));fig.append(image,copy,el('figcaption','campaign-caption',text(d.visualNote)||notice));return fig}
function frame(label,cls){const root=el('section','campaign-frame '+cls);root.append(el('span','campaign-frame-label',label));return root}
function poster(id,slot,heading,copy,alt){const root=el('div','poster');const img=photo(id,slot,alt);if(img)root.append(img);const p=el('div','poster-copy');p.append(el('span','poster-brand','فستیوال / طرح پیشنهادی'),el('h4','',heading),el('p','',copy));root.append(p);return root}
export function renderCampaignLab(id,d){if(!campaignTone(id)||!d||!text(d.slogan)||!Array.isArray(d.digital)||d.digital.length!==4)return null;const root=el('section','campaign-lab');root.dataset.tone=campaignTone(id);root.append(el('p','campaign-kicker','از ایده تا نقطه تماس'),el('h3','campaign-lab-title','یک کمپین، چهار تجربه قابل مشاهده'),el('p','campaign-lab-intro','نمونه‌های زیر برای تصمیم مدیر ساخته شده‌اند؛ هیچ تبلیغ یا خدمت واقعی منتشر یا فعال نشده است. متن نهایی باید پس از تأیید ظرفیت و شرایط اجرا تصویب شود.'));
const outdoor=frame('۰۱ / تبلیغات محیطی','outdoor');outdoor.append(poster(id,'hero',d.slogan,d.outdoor,d.heroAlt));
const pos=frame('۰۲ / داخل فروشگاه','pos');pos.append(poster(id,'support',d.pos,d.subline,d.supportAlt));
const social=frame('۰۳ / شبکه اجتماعی','social');social.append(poster(id,id==='C01'?'alt':'support',d.slogan,d.social,d.supportAlt));
const digital=frame('۰۴ / تجربه دیجیتال','digital');const phone=el('div','phone-demo');phone.append(el('span','phone-top','فستیوال'),el('h4','',d.slogan));const steps=el('ol','phone-steps');for(const s of d.digital)steps.append(el('li','',s));phone.append(steps,el('p','phone-status','ماکاپ مطالعه؛ بدون سفارش یا پرداخت واقعی'));digital.append(phone);
const grid=el('div','campaign-grid');grid.append(outdoor,pos,social,digital);root.append(grid,el('p','campaign-caption',notice));return root}
export function renderBoardQuestions(d){if(!Array.isArray(d?.board)||d.board.length!==5||d.board.some(x=>!Array.isArray(x)||x.length!==3||x.some(y=>typeof y!=='string')))return null;const root=el('section','board-review');root.append(el('p','campaign-kicker','آمادگی برای جلسه تصمیم'),el('h3','','پنج پرسش پیش از تصویب'),el('p','','شبیه‌سازی تحلیلی؛ نه نظر واقعی مدیران یا بازبینی مستقل.'));for(const [role,q,a] of d.board){const part=el('details','board-question');const s=el('summary','');s.append(el('span','board-role',role),el('span','board-q',q));part.append(s,el('p','board-a',a));root.append(part)}return root}
export function renderRelatedPhoto(id,alt){if(!campaignTone(id))return null;const fig=el('figure','campaign-context');fig.dataset.tone=campaignTone(id);const im=photo(id,'support',alt);fig.append(im,el('figcaption','campaign-caption','تصویر زمینه مشترک کانسپت مرتبط؛ تصویر اختصاصی این ایده یا عکس واقعی شعبه نیست.'));return fig}
