export const normalize=v=>String(v??'').normalize('NFKC').replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/\u200c/g,' ').toLocaleLowerCase('fa').trim();
export const readKind=r=>r.kind==='report'&&(r.body?.chapter_v116||r.body?.chapter_v115||r.body?.chapter_v114||r.body?.chapter_v11)?'report':r.kind==='concept'?'concept':r.kind==='idea'?'idea':null;
export const recordId=value=>/^(?:F(?:0[1-9]|[1-9][0-9]|10[0-8])|C0[1-4]|CH(?:0[1-9]|1[0-9]|2[0-7]))$/.test(String(value??''))?String(value):null;
export function readingMinutes(sections,lead=''){const words=[lead,...sections.map(s=>s[1]??'')].join(' ').trim().split(/\s+/).filter(Boolean).length;return Math.max(1,Math.ceil(words/180));}
export function selectRecords(rows,kind='all',query=''){const q=normalize(query);return rows.filter(r=>readKind(r)&&(kind==='all'||readKind(r)===kind)&&normalize([r.id,r.title,JSON.stringify(r.body??{})].join(' ')).includes(q)).sort((a,b)=>{const rank={report:0,concept:1,idea:2};return rank[readKind(a)]-rank[readKind(b)]||a.id.localeCompare(b.id,'en',{numeric:true})})}
function readDetail114(r){
 const b=r.body??{};
 if(b.chapter_v114){const d=b.chapter_v114;return {title:d.headline??r.title,stage:'فصل مدیریتی ۱۱.۴؛ پیشنهاد آزمون‌نشده',sections:[['شرح مدیریتی',d.content],['تمرکز اجرایی و استاندارد جدید',d.executive_focus],['تصمیم پیشنهادی',d.decision]],related:d.related_ids??b.chapter_v11?.related_ids??[],sources:d.sources??b.chapter_v11?.sources??[],genome:b.proposal_genome_v114??null}}
 if(b.dossier_v114){const d=b.dossier_v114;return {title:d.title??r.title,stage:'پرونده کانسپت ۱۱.۴؛ پیشنهاد آزمون‌نشده',lead:d.lead,scene:d.visual_scene,sceneCaption:d.visual_caption,sections:[['فلسفه و فرصت',d.philosophy],['داستان مشتری',d.scenario],['تفاوت با روش معمول',d.difference],['ایده مرکزی کمپین',d.campaign],['مدل خدمت',d.service],['نقشه خدمت؛ روی صحنه و پشت صحنه',d.service_blueprint],['اقتصاد خدمت',d.economics],['مثال اقتصادی آموزشی؛ اعداد فرضی',d.economics_case],['اجرای آزمایشی',d.pilot],['معیار موفقیت و توقف',d.metrics_and_stop],['چشم‌انداز توسعه',d.future],['تصمیم پیشنهادی مدیر',d.manager_decision],['مرجع قبلی و محدودیت آن',d.benchmark]],related:d.related_ids??b.dossier_v11?.related_ids??[],sources:[d.source,...(b.dossier_v11?.source?[b.dossier_v11.source]:[])].filter((x,i,a)=>x&&a.indexOf(x)===i)}}
 if(b.editorial_v114){const d=b.editorial_v114;return {title:d.title??r.title,stage:'پیشنهاد تجاری ۱۱.۴؛ آزمون‌نشده',sections:[['مسئله و فلسفه',d.problem],['سناریوی مشتری',d.scenario],['تفاوت با روش معمول',d.difference],['ارزش پیشنهادی',d.value],['منطق اقتصادی و روش سنجش',d.economics_case],['روش اجرا',d.implementation],['شاخص‌ها و ریسک',d.kpi],['توسعه بعدی',d.future],['تصمیم پیشنهادی مدیر',d.manager_decision]],related:d.related_ids??b.editorial_v11?.related_ids??[],sources:[]}}
 if(b.chapter_v11)return {title:r.title,stage:'پیش‌نویس فصل',sections:[['شرح مدیریتی',b.chapter_v11.content],['تصمیم پیشنهادی',b.chapter_v11.decision]],related:b.chapter_v11.related_ids??[],sources:b.chapter_v11.sources??[]};
 if(b.dossier_v11){const d=b.dossier_v11;return {title:d.title??r.title,stage:'پرونده کانسپت؛ آزمون‌نشده',sections:[['فلسفه',d.philosophy],['داستان مشتری',d.scenario],['مدل خدمت',d.service],['اقتصاد خدمت',d.economics],['اجرای آزمایشی',d.pilot],['معیار و توقف',d.metrics_and_stop],['مسیر توسعه',d.future],['نمونه جهانی',d.benchmark]],related:d.related_ids??[],sources:[d.source].filter(Boolean)}}
 if(b.editorial_v11){const d=b.editorial_v11;return {title:d.title??r.title,stage:'پرونده توسعه‌یافته؛ آزمون‌نشده',sections:[['مسئله و فلسفه',d.problem],['سناریوی مشتری',d.scenario],['ارزش پیشنهادی',d.value],['روش اجرا',d.implementation],['شاخص‌ها و ریسک',d.kpi],['توسعه بعدی',d.future]],related:d.related_ids??[],sources:[]}}
 const d=b.editorial_fa??{};return {title:r.title,stage:'توضیح اولیه؛ نیازمند تکمیل',sections:[['معرفی',d.description??'شرح تفصیلی در انتظار تکمیل است.'],['پایلوت و معیار',d.pilot_and_metric??'نیازمند تدوین']],related:[],sources:[]}
}

function readDetail116(r){
 const b=r.body??{};
 if(b.editorial_v116){const c=b.editorial_v116;const d=readDetail114({...r,body:{...b,editorial_v114:c}});d.stage='پرونده تجاری ۱۱.۶؛ پیشنهاد آزمون‌نشده';d.sections.splice(2,0,['تجربه پیشنهادی در عمل',c.service_preview]);d.sections.splice(d.sections.length-1,0,['پاسخ به سؤال مدیر',c.board_answer]);return d}
 if(b.chapter_v116){const c=b.chapter_v116;const d=readDetail114({...r,body:{...b,chapter_v114:c}});d.stage='فصل مدیریتی ۱۱.۶؛ پیشنهاد آزمون‌نشده';d.sections.splice(d.sections.length-1,0,['کاربرد مدیریتی و مسیر تصمیم',c.meeting_focus]);return d}
 if(b.dossier_v115){const c=b.dossier_v115;const d=readDetail114({...r,body:{...b,dossier_v114:c}});d.stage='پرونده کمپین ۱۱.۵؛ پیشنهاد آزمون‌نشده';d.sections.splice(2,0,['روایت تصویری تجربه مشتری',c.story]);d.campaign=c;return d}
 if(b.editorial_v115){const c=b.editorial_v115;const d=readDetail114({...r,body:{...b,editorial_v114:c}});d.stage='پیشنهاد تجاری ۱۱.۵؛ آزمون‌نشده';d.sections.splice(2,0,['تجربه پیشنهادی در عمل',c.service_preview]);d.sections.splice(d.sections.length-1,0,['پاسخ به سؤال مدیر',c.board_answer]);d.campaignRef=c.campaign_ref??null;return d}
 if(b.chapter_v115){const c=b.chapter_v115;const d=readDetail114({...r,body:{...b,chapter_v114:c}});d.stage='فصل مدیریتی ۱۱.۵؛ پیشنهاد آزمون‌نشده';d.sections.splice(d.sections.length-1,0,['آمادگی جلسه و اصلاحات ۱۱.۵',c.meeting_focus]);if(b.art_direction_v115){const a=b.art_direction_v115;d.sections.push(['مدیریت هنری؛ فلسفه بصری',a.philosophy],['عکاسی و نورپردازی',a.photography],['شخصیت رنگ‌ها',a.colors],['تایپوگرافی فارسی',a.typography],['ریتم صفحات و نمایش کاربردی',a.layout],['نمایش داده‌ها',a.data],['حدود مقایسه',a.limits]);}return d}
 return readDetail114(r)
}

export function readDetail(r){
 const b=r.body??{},local=b.local_v120,chapter=b.local_chapter_v120;
 let d;
 if(b.editorial_v120){const c=b.editorial_v120;d=readDetail114({...r,body:{...b,editorial_v114:c}});d.sections.splice(2,0,['نمونه تجربه در عمل',c.service_preview]);d.sections.splice(d.sections.length-1,0,['برنامه ارتباطات و بازاریابی',c.marketing],['پاسخ به سؤال مدیر',c.board_answer]);d.related=c.related_ids??[]}
 else d=readDetail116(r);
 if(local){d.stage='پرونده اقدسیه ۱۲.۰؛ پیشنهاد آزمون‌نشده';d.sections.splice(0,0,['تناسب با امکانات اقدسیه',local.fit]);if(r.kind==='idea'){const stages={1:'قابل بررسی با امکانات جاری',2:'مشروط به هماهنگی محدود',3:'نیازمند مطالعه یا سرمایه‌گذاری',4:'نوآوری آزمایشی'};const types={A:'مدل عرضه‌شده جهانی',B:'اقتباس پیشنهادی؛ اعتبار شاهد در رجیستری',C:'ترکیب محلی تأییدنشده',D:'طراحی آزمون‌نشده؛ بدون ادعای اولین در جهان'};d.sections.splice(d.sections.length-1,0,['مسیر اجرا و نوع شواهد',types[local.group]+'؛ '+stages[local.execution_group]+'؛ امکانات: '+local.assets+'. '+local.next_action]);}d.related=[...new Set([...(d.related??[]),...(local.related_ids??[])])];d.local=local}
 if(chapter){d.stage='فصل مدیریتی؛ پیشنهاد آزمون‌نشده';d.sections.splice(0,0,['نتیجه اختصاصی برای اقدسیه',chapter.text]);}
 const growth=b.growth_review_v121;
 if(growth){d.stage='پیشنهاد تجاری؛ در انتظار آزمون میدانی';d.sections.splice(1,0,['ایده خلاقانه؛ '+growth.headline,growth.activation],['سنجش ارزش تجاری',growth.measurement]);}
 if(b.signature_link_v121){d.related=[...new Set([...(d.related??[]),...(b.signature_link_v121.ids??[])])]}
 if(b.executive_v121)d.sections.unshift(['جمع‌بندی مدیریتی',b.executive_v121]);
 d.stage=r.kind==='idea'?'پیشنهاد تجاری؛ آزمون‌نشده':r.kind==='concept'?'مسیر پیشنهادی توسعه':'فصل مدیریتی';
 return d
}
