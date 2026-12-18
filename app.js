'use strict';
const $ = (s, root=document)=>root.querySelector(s);
const main = $('#main');
const icons={home:'<path d="M3 10.5 12 3l9 7.5V21h-6v-7H9v7H3z"/>',book:'<path d="M4 19.5a2.5 2.5 0 0 1 2.5-2.5H20M6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5v-13A2.5 2.5 0 0 1 6.5 3Z"/><path d="M8 7h8M8 10h6"/>',quiz:'<rect x="4" y="4" width="16" height="17" rx="2"/><path d="M8 4V2m8 2V2M8 9h8M8 13h3m2 0h3M8 17h3"/>',cards:'<rect x="4" y="4" width="12" height="16" rx="2" transform="rotate(-9 10 12)"/><path d="M10 5h8a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H9M8 9h4M7.5 12h5"/>',mistakes:'<path d="M12 9v4m0 4h.01M10.3 4.5 3.1 18a2 2 0 0 0 1.8 3h14.2a2 2 0 0 0 1.8-3L13.7 4.5a2 2 0 0 0-3.4 0Z"/>',moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',settings:'<path d="M4 6h4m5 0h7M4 12h9m5 0h2M4 18h2m5 0h9"/><circle cx="10.5" cy="6" r="2.3"/><circle cx="15.5" cy="12" r="2.3"/><circle cx="8.5" cy="18" r="2.3"/>',volume:'<path d="M11 5 6 9H2v6h4l5 4zM15 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/>',stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>',pause:'<path d="M9 4v16M15 4v16"/>',play:'<path d="m8 5 12 7-12 7z"/>',arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',back:'<path d="M19 12H5m6 6-6-6 6-6"/>',chev:'<path d="m9 18 6-6-6-6"/>',check:'<path d="m5 12 4 4L19 6"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',bookmark:'<path d="M6 3h12v18l-6-4-6 4z"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',chart:'<path d="M4 3v17h17M8 14v3m4-7v7m4-11v11"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/>',flag:'<path d="M5 21V3m0 1c5-4 9 4 14 0v11c-5 4-9-4-14 0"/>',refresh:'<path d="M20 11a8 8 0 1 0-2 6m2-13v7h-7"/>',globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',bulb:'<path d="M9 18h6m-5 3h4M8 15c-5-5-1-11 4-11s9 6 4 11l-1 1H9z"/>',layers:'<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',shuffle:'<path d="M3 6h3c5 0 7 12 12 12h3m-4-4 4 4-4 4M3 18h3c2 0 3-2 4-4m4-4c1-2 2-4 4-4h3m-4-4 4 4-4 4"/>'};
function icon(n){return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">${icons[n]||icons.info}</svg>`;}
function esc(s){return String(s??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
const navItems=[['dashboard','home','Overview'],['study','book','Study'],['quiz','quiz','Practice'],['mistakes','mistakes','Mistakes']];
const T = id=>TOPICS.find(t=>t.id===Number(id));
const C = id=>CONCEPTS.find(c=>c.id===id);
const Q = id=>QUESTIONS.find(q=>q.id===id);
const byWeek=(w)=>CONCEPTS.filter(x=>x.w===Number(w));
const baseState={version:1,theme:'dark',palette:5,stickers:true,optionsArabic:false,studied:{},bookmarks:{},attempts:{},last:null,audioEnabled:true,rate:0.95,arabic:true,session:null,studyTopic:1};
const STORAGE='os-exam-trainer-tutorials-v2';
let storageOK=true;
function load(){try{let raw=JSON.parse(localStorage.getItem(STORAGE)||'null');if(raw&&typeof raw==='object'&&raw.version===1)return {...baseState,...Object.fromEntries(Object.entries(raw).filter(([k])=>Object.prototype.hasOwnProperty.call(baseState,k))),theme:[4,5].includes(raw.palette)&&raw.theme==="light"?"light":"dark",palette:5,studied:raw.studied||{},bookmarks:raw.bookmarks||{},attempts:raw.attempts||{}};}catch(e){storageOK=false;}return JSON.parse(JSON.stringify(baseState));}
let state=load();
try{if(!localStorage.getItem(STORAGE)){const old=JSON.parse(localStorage.getItem('os-exam-trainer-v1'));if(old){for(const key of ['studied','bookmarks','last','rate','arabic','studyTopic'])if(key in old)state[key]=old[key];save();}}}catch{}
if(!T(state.studyTopic))state.studyTopic=1;
if(state.session&&(!Array.isArray(state.session.items)||state.session.items.some(i=>!Q(i.id))))state.session=null;
function save(){try{localStorage.setItem(STORAGE,JSON.stringify(state));}catch(e){storageOK=false;}}
function countMap(obj){return Object.values(obj).filter(Boolean).length;}
function studying(w){return byWeek(w).filter(c=>state.studied[c.id]).length;}
function attemptStats(){const all=Object.values(state.attempts);let n=0,correct=0;for(const a of all){n+=a.total||0;correct+=a.correct||0;}return {n,correct,accuracy:n?Math.round(100*correct/n):0,unique:all.length};}
function mistakes(){return QUESTIONS.filter(q=>state.attempts[q.id]?.lastCorrect===false);}
function record(qid,correct){const a=state.attempts[qid]||{total:0,correct:0};a.total++;if(correct)a.correct++;a.lastCorrect=correct;state.attempts[qid]=a;}
function percent(n,d){return d?Math.round(100*n/d):0;}
function bar(n,d){return `<span class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent(n,d)}"><span style="width:${percent(n,d)}%"></span></span>`;}
function btn(label,act,opts={}){return `<button type="button" class="btn ${opts.class||''}" data-action="${act}"${opts.value!==undefined?` data-value="${esc(opts.value)}"`:''}${opts.disabled?' disabled':''}>${opts.icon?icon(opts.icon):''}${esc(label)}</button>`;}
function ib(label,act,ico,value='',active=false){return `<button type="button" class="icon-btn ${active?'active':''}" data-action="${act}" data-value="${esc(value)}" aria-label="${esc(label)}" title="${esc(label)}">${icon(ico)}</button>`;}
function pill(text,cls=''){return `<span class="pill ${cls}">${esc(text)}</span>`;}
function pageHead(title,desc,action=''){return `<div class="page-head"><div><h1>${esc(title)}</h1><p>${esc(desc)}</p></div>${action}</div>`;}
function stat(iconName,value,label){return `<div class="card stat"><div class="stat-ico">${icon(iconName)}</div><div><strong>${esc(value)}</strong><p>${esc(label)}</p></div></div>`;}
const grouped=[...new Set(TOPICS.map(t=>t.group))];
let route='dashboard', study={topic:state.studyTopic,concept:C(state.last)?.w===state.studyTopic?state.last:byWeek(state.studyTopic)[0].id,query:'',bookmarks:false};
let setup={mode:'practice',weeks:WEEKS.map(w=>w.id),type:'all',count:30,duration:90};
let showQuizTranslation=false,reviewMode=false,toastTimer;
function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2500);}
function theme(){document.documentElement.dataset.theme=state.theme==='dark'?'dark':'light';document.querySelector('meta[name=theme-color]').content=state.theme==='dark'?'#4c5c45':'#efe6d0';$('#mobile-theme').innerHTML=icon(state.theme==='dark'?'sun':'moon');}
function toggleTheme(){state.theme=state.theme==='dark'?'light':'dark';save();theme();}
function navRender(){const m=mistakes().length;const nav=(mobile=false)=>navItems.map(([r,ico,label])=>`<button class="nav-link ${route===r?'active':''}" data-action="nav" data-value="${r}" ${route===r?'aria-current="page"':''}>${icon(ico)}<span>${label}</span>${!mobile&&r==='mistakes'&&m?`<span class="sidecount">${m}</span>`:''}</button>`).join('');$('#side-nav').innerHTML=nav();$('#bottom-nav').innerHTML=nav(true);}
function go(r){if(!navItems.some(x=>x[0]===r))r='dashboard';stopSpeech();if(location.hash!==`#${r}`){location.hash=r;}else{route=r;render();window.scrollTo(0,0);}}
function applyHash(){const r=location.hash.slice(1);route=navItems.some(x=>x[0]===r)?r:'dashboard';stopSpeech();render();window.scrollTo(0,0);}
window.addEventListener('hashchange',applyHash);
function refresh(){render();}
function render(){expireExam();dismissCat();navRender();if(route==='dashboard')renderDashboard();if(route==='study')renderStudy();if(route==='quiz')renderQuiz();if(route==='mistakes')renderMistakes();}
const groups=['All weeks','Foundations','Scheduling','Memory','Synchronization','Reviews'];
const weekGroup=w=>w<5?1:w===10||w===15?5:w<=11?2:w<=13?3:4;
let selectedGroup=0;
function renderDashboard(){
 const st=attemptStats(),session=state.session,active=session&&!session.done;
 const next=WEEKS.find(t=>QUESTIONS.some(q=>q.w===t.id&&!state.attempts[q.id]))?.id||1;
 const subtitle=active?Object.keys(session.answers).length+' of '+session.items.length+' answered in your current quiz':'15 weeks · 450 original questions · Theory only';
 const metrics=[
 ['target','Attempted',st.unique,'450','sky'],['chart','Accuracy',st.n?st.accuracy+'%':'—','','sage'],
 ['book','Notes studied',countMap(state.studied),CONCEPTS.length,'sand'],['mistakes','To review',mistakes().length,'','rose']];
 main.innerHTML=`<section class="vista"><div class="desk-art" aria-hidden="true"></div>
 <div class="overline">${active?'Quiz in progress':'Course overview'}</div>
 <h1 class="pixel-title">Operating Systems 1</h1><p>${subtitle}</p>
 <div class="row wrap">${btn(active?'Resume quiz':'Start week '+next,active?'resume-home':'week',{value:next,icon:'play'})}${btn('Custom exam','custom-exam',{class:'secondary',icon:'quiz'})}</div>
 </section>
 <section aria-label="Your progress" class="metrics">${metrics.map(([ico,label,value,total,color])=>`<div class="metric ${color}"><span class="tile">${icon(ico)}</span><div><small>${label}</small><strong>${value}${total?`<span> / ${total}</span>`:''}</strong></div></div>`).join('')}</section>
 <section class="practice-area"><div class="section-head"><h2>Weekly practice</h2>${btn('Mixed quiz','quick',{class:'secondary sm',icon:'shuffle'})}</div>
 <div class="filters" role="group" aria-label="Filter weeks">${groups.map((name,i)=>`<button data-action="filter" data-value="${i}" aria-pressed="${i===selectedGroup}">${name}</button>`).join('')}</div>
 <div class="weeks">${WEEKS.filter(t=>!selectedGroup||weekGroup(t.id)===selectedGroup).map(t=>{
 const done=QUESTIONS.filter(q=>q.w===t.id&&state.attempts[q.id]).length;
 const color=['sky','sand','sage','rose','sky','gold','sage','sand','sky','gold','rose','sage','sky','sand','gold'][t.id-1];
 const ico=['book','layers','settings','globe','clock','chart','arrow','target','refresh','quiz','flag','layers','book','refresh','quiz'][t.id-1];
 return `<button class="weekcard ${color}" data-action="week" data-value="${t.id}">
 <span class="week-top"><span class="tile">${icon(ico)}</span>Week ${t.id}<span class="launch">${icon(done===30?'check':'arrow')}</span></span>
 <strong>${esc(t.title)}</strong><span class="week-bottom"><span>${done} / 30 attempted</span><span>${percent(done,30)}%</span></span>${bar(done,30)}</button>`
 }).join('')}</div></section><p class="source-credit">MCQs · Operating Systems 1 Tutorials, Dr. Salam Al-Juboori, Al-Farabi University. Study notes and Arabic explanations are supplementary.</p>
 <div class="reset-action">${!storageOK?'Local storage is unavailable.':''}${btn('Reset all progress','reset-progress',{class:'ghost sm',icon:'refresh'})}</div>`;
}
function openTopic(w){w=Number(w);if(!T(w))return;study.topic=w;study.query='';study.bookmarks=false;const list=byWeek(w);study.concept=list.find(c=>!state.studied[c.id])?.id||list[0].id;state.studyTopic=w;state.last=study.concept;save();go('study');}
function openConcept(id){const item=C(id);if(!item)return;study.concept=id;if(!study.query&&!study.bookmarks)study.topic=item.w;state.studyTopic=item.w;state.last=id;save();stopSpeech();if(route!=='study'){study.topic=item.w;study.query='';study.bookmarks=false;go('study');}else{renderStudy();navRender(); if(innerWidth<621)$('#study-detail')?.scrollIntoView({block:'start',behavior:'smooth'});}}
function studyFiltered(){const query=study.query.trim().toLowerCase();let items=query||study.bookmarks?CONCEPTS:byWeek(study.topic);if(study.bookmarks)items=items.filter(x=>state.bookmarks[x.id]);if(query)items=items.filter(x=>`${x.term} ${x.en} ${x.ar} ${x.ex} ${x.w} ${T(x.w).title}`.toLowerCase().includes(query));return items;}
function studyListMarkup(){const items=studyFiltered();return items.length?items.map(c=>`<button type="button" class="concept-link ${c.id===study.concept?'current':''}" data-action="concept" data-value="${c.id}"><span>${esc(c.term)}${study.query||study.bookmarks?` <small class="muted">· W${c.w}</small>`:''}</span>${state.studied[c.id]?`<span class="check" aria-label="Reviewed">✓</span>`:`<span class="empty-dot"></span>`}</button>`).join(''):`<p class="small muted" style="padding:12px">No concepts match your search.</p>`;}
function topicOptions(value,all=false){return `${all?`<option value="all" ${value==='all'?'selected':''}>All theory units</option>`:''}${TOPICS.map(t=>`<option value="${t.id}" ${Number(value)===t.id?'selected':''}>W${t.id} · ${esc(t.short)}</option>`).join('')}`;}
function diagram(c){const name=c.term.toLowerCase(),flow=nodes=>`<div class="flow-diagram">${nodes.map((x,i)=>`${i?`<span class="arrow">${icon('arrow')}</span>`:''}<div class="node">${esc(x)}</div>`).join('')}</div>`;if(name==='system-call interface'||name==='system call')return flow(['Application','API / library','System call','Kernel']);if(name==='dispatcher'||name==='cpu scheduler')return flow(['Ready queue','Scheduler chooses','Dispatcher transfers','Process runs']);if(name==='linker'||name==='loader'||name==='compiler')return flow(['Source code','Object code','Linker','Executable','Loader']);if(name==='paging'||name==='page table'||name.includes('lookaside'))return flow(['Page number + offset','TLB / page table','Frame number + same offset']);if(name==='ia-32 segmentation'||name==='linear address')return flow(['Selector + offset','Descriptor + bounds check','Base + offset','Linear address']);if(name==='critical section'||name==='entry section')return flow(['Entry','Critical section','Exit','Remainder']);if(c.w===7&&name==='arrival-order sensitivity')return `<div class="gantt"><div class="block" style="flex:24" data-end="24">P1<small>0</small></div><div class="block" style="flex:3">P2<small>24</small></div><div class="block" style="flex:3" data-end="30">P3<small>27</small></div></div>`;return '';}
function renderStudy(){const list=byWeek(study.topic);let item=C(study.concept)||list[0];const t=T(item.w);const idx=byWeek(item.w).findIndex(c=>c.id===item.id);const items=studyFiltered();main.innerHTML=`${pageHead('Study material','Choose a week, search a term, or open a saved concept.')}
<div class="study-grid"><aside class="card study-list" aria-label="Concept navigation"><label class="field-label" for="study-topic">Week</label><select id="study-topic" class="field">${topicOptions(study.topic)}</select><div class="search-wrap" style="margin-top:11px">${icon('search')}<input id="study-search" class="field" type="search" placeholder="Find any term…" value="${esc(study.query)}" aria-label="Search English or Arabic concepts"></div><div class="row spread" style="margin-top:10px"><button class="badge-btn ${study.bookmarks?'active':''}" data-action="bookmarked">${state.bookmarks&&countMap(state.bookmarks)?countMap(state.bookmarks):''} Saved</button><span class="small muted" id="concept-count">${items.length} concepts</span></div><div class="study-items" id="study-list-items">${studyListMarkup()}</div></aside><article class="card concept-content" id="study-detail" style="scroll-margin-top:75px"><div class="row spread wrap"><div class="concept-meta">${pill('Week '+item.w)}${pill('Handout p. '+item.p,'neutral')}${pill(`${idx+1} / ${byWeek(item.w).length}`,'neutral')}</div>${ib(state.bookmarks[item.id]?'Remove bookmark':'Bookmark concept','bookmark','bookmark',item.id,!!state.bookmarks[item.id])}</div><p class="small muted">${esc(t.title)} · ${esc(t.chapter)}</p><h1>${esc(item.term)}</h1><div class="study-block"><div class="row spread"><h3>English · Study note</h3>${btn('Listen','speak-concept',{class:'secondary sm',icon:'volume',value:item.id+'|en'})}</div><p class="body-text">${esc(item.en)}</p></div>${state.arabic?`<div class="study-block"><div class="row spread"><h3>Arabic translation</h3>${btn('Hide','toggle-ar',{class:'ghost sm'})}</div><div class="arabic" lang="ar">${esc(item.ar)}</div></div>`:`<div class="study-block">${btn('Show Arabic translation','toggle-ar',{class:'secondary sm',icon:'globe'})}</div>`}<div class="study-block"><div class="row spread"><h3>English explanation</h3>${btn('Listen','speak-concept',{class:'secondary sm',icon:'volume',value:item.id+'|ex'})}</div><p class="body-text">${esc(item.ex)}</p>${diagram(item)}</div>${item.trap?`<div class="callout" style="margin-top:16px">${icon('bulb')}<div><strong>Exam trap</strong><p>${esc(item.trap)}</p></div></div>`:''}<div class="study-bottom"><div>${btn('Previous','prev-concept',{class:'secondary sm',icon:'back',disabled:idx===0})}${btn('Week quiz','week',{class:'secondary sm',value:item.w,icon:'quiz'})}</div>${btn(state.studied[item.id]?'Reviewed ✓ · Next':'Mark reviewed & next','mark-next',{icon:'check',value:item.id})}</div><p class="source-credit">Independent theory note · Handout p. ${item.p}. Audio uses your browser’s available English voice.</p></article></div>`;}
function updateStudyList(){const items=studyFiltered();$('#study-list-items').innerHTML=studyListMarkup();$('#concept-count').textContent=`${items.length} concepts`;}
function nextConcept(mark=true){const c=C(study.concept);if(!c)return;if(mark){state.studied[c.id]=true;save();}const list=(study.query||study.bookmarks)?studyFiltered():byWeek(c.w);const idx=list.findIndex(x=>x.id===c.id);if(idx>=0&&idx<list.length-1){openConcept(list[idx+1].id);}else{navRender();renderStudy();toast(mark?'Concept reviewed. End of this selection.':'End of this selection.');}}
function prevConcept(){const c=C(study.concept);const list=(study.query||study.bookmarks)?studyFiltered():byWeek(c.w);let i=list.findIndex(x=>x.id===c.id);if(i>0)openConcept(list[i-1].id);}
function shuffled(a){const b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}
function examSample(pool,size){const groups=shuffled([...new Set(pool.map(q=>q.w))]).map(w=>shuffled(pool.filter(q=>q.w===w)));const picked=[];while(picked.length<size){for(const g of groups){if(g.length&&picked.length<size)picked.push(g.pop());}}return shuffled(picked);}
function quizPool(){return QUESTIONS.filter(q=>setup.weeks.includes(q.w)&&(setup.mode==='exam'||setup.type==='all'||q.type===setup.type));}
function setSetupValue(){const type=$('#setup-type')?.value,count=$('#setup-count')?.value,duration=$('#setup-duration')?.value;if(type)setup.type=type;if(count&&Number.isInteger(Number(count)))setup.count=Number(count);if([60,90].includes(Number(duration)))setup.duration=Number(duration);}
function setupRender(){
 const available=quizPool(),max=Math.min(100,available.length),valid=max>=30;
 if(valid)setup.count=Math.max(30,Math.min(max,setup.count));
 const exam=setup.mode==='exam',types=[['all','All MCQs'],['Term','Choose the term'],['Description','Choose the description']];
 main.innerHTML=`${pageHead('Custom exam','Choose your weeks, question count and exam conditions.')}
<section class="card pad quiz-setup">
 <div class="mode-options"><button class="mode-option ${!exam?'active':''}" data-action="quiz-mode" data-value="practice" aria-pressed="${!exam}">${icon('bulb')}<strong>Learn & practice</strong><small>Translations, audio and instant feedback.</small></button><button class="mode-option ${exam?'active':''}" data-action="quiz-mode" data-value="exam" aria-pressed="${exam}">${icon('clock')}<strong>Final exam</strong><small>Timed Bubble Sheet · Score out of 100</small></button></div>
 <fieldset class="weeks-picker"><legend class="field-label">Select weeks</legend><div class="row spread wrap"><span class="small muted">${setup.weeks.length} of 15 selected · ${available.length} available questions</span><div class="row wrap">${btn('Select all','weeks-all',{class:'secondary sm',disabled:setup.weeks.length===WEEKS.length})}${btn('Clear','weeks-clear',{class:'ghost sm',disabled:!setup.weeks.length})}</div></div><div class="weeks-grid">${WEEKS.map(t=>`<label class="week-choice"><input type="checkbox" data-week="${t.id}" ${setup.weeks.includes(t.id)?'checked':''}><span><strong>Week ${t.id}</strong><small>${esc(t.short)}</small></span></label>`).join('')}</div></fieldset>
 <div class="form-grid"><div><label class="field-label" for="setup-count">Number of questions</label><select class="field" id="setup-count" ${!valid?'disabled':''}>${valid?Array.from({length:max-29},(_,i)=>i+30).map(n=>`<option value="${n}" ${setup.count===n?'selected':''}>${n} questions</option>`).join(''):'<option>Not enough questions</option>'}</select><p class="small muted">30–100 · Limited to the selected question pool.</p></div>
 ${exam?`<div><label class="field-label" for="setup-duration">Time limit</label><select class="field" id="setup-duration"><option value="60" ${setup.duration===60?'selected':''}>1 hour (60 min)</option><option value="90" ${setup.duration===90?'selected':''}>1 hour 30 min (90 min)</option></select></div>`:`<div><label class="field-label" for="setup-type">Question style</label><select class="field" id="setup-type">${types.map(([v,l])=>`<option value="${v}" ${setup.type===v?'selected':''}>${l}</option>`).join('')}</select></div>`}
 </div>
 <div class="callout">${icon('info')}<div>${!valid?'Select more weeks or All MCQs to reach at least 30 questions.':exam?'English only. No translations, audio, hints or answer feedback until submission. Questions are balanced across selected weeks and shuffled without repeats. The countdown continues if you leave or refresh; time expiry submits your answers automatically. Each question has equal weight toward 100 marks.':'Mixed questions are shuffled. Practice offers translations, audio and immediate feedback.'}</div></div>
 <div class="row spread wrap" style="margin-top:19px">${btn(exam?'Start final exam':'Start practice','start-quiz',{icon:'arrow',disabled:!valid})}${state.session&&!state.session.done?btn('Resume previous','resume-quiz',{class:'secondary'}):''}</div></section>`;
}
let configuring=false;
function startQuiz(pool,mode=setup.mode,count=setup.count,duration=setup.duration){
 if(!pool.length){toast('No matching questions.');return;}
 const exam=mode==='exam',limit=count==='all'?pool.length:Number(count);
 if(exam&&(!Number.isInteger(limit)||limit<30||limit>100||limit>pool.length||![60,90].includes(Number(duration)))){toast('Choose 30–100 available questions and a 60 or 90 minute limit.');return;}
 if(state.session&&!state.session.done&&(state.session.mode==='exam'||Object.keys(state.session.answers).length)&&!confirm('Starting a new quiz will replace your previous unfinished quiz. Continue?'))return;
 const size=Math.min(pool.length,limit||20),items=(exam?examSample(pool,size):pool.every(x=>x.w===pool[0].w)&&size===pool.length?pool:shuffled(pool)).slice(0,size).map(q=>({id:q.id,order:[0,1,2,3]}));
 const started=Date.now();
 state.session={items,mode,i:0,answers:{},flags:{},recorded:{},started,done:false,...(exam?{duration:Number(duration),deadline:started+Number(duration)*60000}:{})};
 configuring=false;reviewMode=false;showQuizTranslation=false;save();go('quiz');
}
function startSingle(qid){let q=Q(qid);if(q)startQuiz([q],'practice','all');}
function currentQuiz(){let s=state.session,item=s?.items[s.i],q=item?Q(item.id):null;return {s,item,q};}
function formatTime(ms){const sec=Math.max(0,Math.floor(ms/1000));return String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');}
function qCorrect(q,ans){return ans!==undefined && q.options[ans]?.correct===true;}
function answer(n){if(expireExam())return;const {s,item,q}=currentQuiz();if(!s||s.done||!q||configuring)return;if(s.mode==='practice'&&s.answers[q.id]!==undefined)return;s.answers[q.id]=Number(n);if(s.mode==='practice'&&!s.recorded[q.id]){record(q.id,qCorrect(q,n));s.recorded[q.id]=true;}save();stopSpeech();renderQuiz(true);navRender();if(s.mode==='practice')react(qCorrect(q,n)?'win':'miss');}
function setQuizIndex(i){if(expireExam())return;let s=state.session;if(!s||i<0||i>=s.items.length)return;s.i=i;showQuizTranslation=false;stopSpeech();save();renderQuiz();navRender();$('#quiz-controls')?.scrollIntoView({block:'start',behavior:'instant'});}
function examActive(s=state.session){return !!(s&&s.mode==='exam'&&!s.done);}
function secondsLeft(s){return Math.max(0,Math.ceil((s.deadline-Date.now())/1000));}
function timedExam(s){return examActive(s)&&Number.isFinite(s.deadline);}
function finalizeQuiz(s,expired=false){
 for(const {id} of s.items){if(s.answers[id]!==undefined&&!s.recorded[id]){record(id,qCorrect(Q(id),s.answers[id]));s.recorded[id]=true;}}
 s.done=true;s.finished=expired?s.deadline:Date.now();s.timedOut=expired;reviewMode=false;save();stopSpeech();
}
function expireExam(){const s=state.session;if(!timedExam(s)||Date.now()<s.deadline)return false;finalizeQuiz(s,true);if(route==='quiz'&&!configuring){renderQuiz();window.scrollTo(0,0);}else if(route==='dashboard')renderDashboard();navRender();toast('Time is up. Your exam was submitted automatically.');return true;}
function finishQuiz(){if(expireExam())return;const s=state.session;if(!s||s.done)return;const unanswered=s.items.length-Object.keys(s.answers).length;if((unanswered||examActive(s))&&!confirm(unanswered?`Submit with ${unanswered} unanswered question${unanswered===1?'':'s'}?`:'Submit your final exam? Answers cannot be changed afterwards.'))return;if(expireExam())return;finalizeQuiz(s);renderQuiz();navRender();window.scrollTo(0,0);}
function score100(n,total){return Number((100*n/total).toFixed(2));}
function renderQuiz(keepBar=false){if(expireExam())return;dismissCat();const {s,item,q}=currentQuiz();if(configuring||!s){setupRender();return;}if(s.done&&!reviewMode){renderResults();return;}if(!q){configuring=true;setupRender();return;}const total=s.items.length,answered=Object.keys(s.answers).length,selected=s.answers[q.id],revealed=s.done||(s.mode==='practice'&&selected!==undefined),correct=qCorrect(q,selected),letter=i=>'ABCD'[i];const topic=WEEKS.find(t=>t.id===q.w);const feedback=revealed?`<div class="feedback" role="status"><div class="row spread wrap">${pill(selected===undefined?'Unanswered':correct?'Correct answer':'Incorrect answer',correct?'positive':selected===undefined?'neutral':'red')}${pill('Tutorials p. '+q.p,'neutral')}</div><h3>English explanation ${ib('Listen to explanation','speak-question','volume','ex')}</h3><p>${esc(q.ex)}</p><p class="arabic" lang="ar">${esc(q.exar)}</p><p class="small muted">Tutorials · Week ${q.w} · Q${q.n} · Key ${q.key}</p>${T(q.w)?btn('Study this week','topic',{class:'ghost sm',value:q.w,icon:'book'}):''}</div>`:'';
const screen=`<div class="page-head quiz-head"><div><div class="eyebrow">${s.done?'RESULT REVIEW':s.mode==='exam'?'FINAL EXAM':'LEARN & PRACTICE'}</div><h1>${s.done?'Review answers':'Question '+(s.i+1)+' of '+total}</h1><p>${examActive(s)?'English only · Bubble Sheet':esc(topic.title)+' · Week '+q.w+' / Q'+q.n}</p></div><div class="row wrap">${s.done?btn('Back to score','back-score',{class:'secondary sm',icon:'back'}):btn('New quiz','quiz-setup',{class:'secondary sm',icon:'refresh'})}</div></div><div class="quiz-controls" id="quiz-controls" role="group" aria-label="Question controls">
 ${timedExam(s)?`<div class="exam-timer" id="exam-timer" data-urgent="${secondsLeft(s)<=300}">${icon('clock')}<span>Time left</span><strong id="exam-countdown">${formatTime(secondsLeft(s)*1000)}</strong></div>`:''}
 <div>${ib('Previous question','quiz-prev','back').replace('<button ',s.i===0?'<button disabled ':'<button ')}
 ${!s.done?ib(s.flags[q.id]?'Remove flag':'Flag question','flag','flag','',s.flags[q.id]):''}</div>
 <span class="step">Q ${s.i+1} <span>/ ${total}</span></span>
 ${s.i===total-1?(s.done?btn('Score','back-score',{icon:'chart'}):btn('Submit','finish',{icon:'check'})):btn('Next','quiz-next',{icon:'arrow'})}
 </div><div class="quiz-layout"><article class="card quiz-card" id="quiz-question" style="scroll-margin-top:75px"><div class="row spread wrap"><div class="row wrap">${examActive(s)?pill('MCQ'):pill(q.type)+pill('W'+q.w,'neutral')}</div>${examActive(s)?'':ib('Read question and options','speak-question','volume','stem')}</div><h2>${esc(q.stem)}</h2>${s.mode==='practice'||s.done?languageTools(q):''}<div class="options" role="group" aria-label="Answer options">${item.order.map((index,k)=>{const option=q.options[index];const cls=revealed?(option.correct?'correct':selected===index?'wrong':''):selected===index?'selected':'';return `<div class="option ${cls}" data-action="answer" data-value="${index}"><button class="bubble" aria-label="${letter(k)}. ${esc(option.text)}" aria-pressed="${selected===index}" ${revealed?'disabled':''}>${letter(k)}</button><span class="option-text">${esc(option.text)}${(s.mode==='practice'||s.done)&&state.optionsArabic?`<span class="option-ar" lang="ar" dir="rtl">${esc(AR_OPTIONS[option.text])}</span>`:''}</span><span class="verdict" aria-hidden="true">${revealed&&option.correct?icon('check'):revealed&&selected===index&&!option.correct?icon('close'):''}</span></div>`;}).join('')}</div>${feedback}</article><aside class="card bubble-panel" aria-label="Question navigator"><div class="row spread"><h3>Answer sheet</h3><span class="small muted">${answered}/${total}</span></div><div style="margin-top:10px">${bar(answered,total)}</div><div class="bubble-grid">${s.items.map(({id},i)=>{const a=s.answers[id],show=s.done||s.mode==='practice';return `<button type="button" class="qnum ${a!==undefined?(show?(qCorrect(Q(id),a)?'good':'bad'):'answered'):''} ${s.i===i?'current':''} ${s.flags[id]?'flagged':''}" data-action="quiz-jump" data-value="${i}" aria-label="Question ${i+1}${a!==undefined?', answered':''}${s.flags[id]?', flagged':''}">${i+1}</button>`;}).join('')}</div><div class="row spread muted small">${icon('clock')} <span>${timedExam(s)?'Time left':'Elapsed time'}</span><strong id="quiz-clock">${timedExam(s)?formatTime(secondsLeft(s)*1000):formatTime((s.finished||Date.now())-s.started)}</strong></div>${!s.done?`<div style="margin-top:17px">${btn('Submit quiz','finish',{class:'secondary',icon:'check'})}</div>`:''}<p class="small muted" style="margin-top:12px">Keyboard: A–D / 1–4 to answer. Use the answer sheet to jump between questions.</p></aside></div>`;
 const layout=keepBar&&main.querySelector?.('.quiz-layout');
 if(layout){
  layout.outerHTML=screen.slice(screen.indexOf('<div class="quiz-layout">'));
 }else main.innerHTML=screen;
}
function renderResults(){const s=state.session,total=s.items.length,n=Object.keys(s.answers).length,correct=s.items.filter(({id})=>qCorrect(Q(id),s.answers[id])).length,wrong=s.items.filter(({id})=>s.answers[id]!==undefined&&!qCorrect(Q(id),s.answers[id]));const rows=WEEKS.map(t=>{const items=s.items.filter(x=>Q(x.id).w===t.id);return {t,n:items.length,good:items.filter(x=>qCorrect(Q(x.id),s.answers[x.id])).length};}).filter(x=>x.n);main.innerHTML=`${pageHead('Your results','Review every answer and focus on the topics that need more practice.')}
${state.stickers&&s.mode==='practice'&&wholeWeek(s)?`<div class="week-finish"><div>Week ${Q(s.items[0].id).w} complete <small>30 / 30 answered</small></div>${sticker('week')}</div>`:''}<div class="grid two"><div class="card pad stack"><div class="eyebrow">EXAM SCORE</div><div class="score-large">${s.mode==='exam'?score100(correct,total)+' / 100':percent(correct,total)+'%'}</div><h2>${correct} / ${total} correct</h2>${s.timedOut?'<p class="small muted">Time expired · Automatically submitted</p>':''}${bar(correct,total)}<p class="muted small">${wrong.length} incorrect · ${total-n} unanswered · ${formatTime((s.finished||Date.now())-s.started)} elapsed</p><div class="row wrap">${btn('Review answers','review-answers',{icon:'book'})}${btn('New quiz','quiz-setup',{class:'secondary',icon:'refresh'})}</div>${wrong.length?btn('Retry incorrect questions','retry-session',{class:'secondary',icon:'refresh'}):''}</div><div class="card pad"><h2>Performance by unit</h2><div class="result-list">${rows.map(({t,n,good})=>`<div class="result-line"><span class="label small">W${t.id} · ${esc(t.short)}</span>${bar(good,n)}<strong>${good}/${n}</strong></div>`).join('')}</div></div></div><section class="section"><h2>Question review</h2><div class="review-list" style="margin-top:12px">${s.items.map(({id},i)=>{const q=Q(id);const a=s.answers[id];return `<div class="card review-item"><div class="text"><div class="row wrap">${pill('Q'+(i+1),'neutral')}${pill(a===undefined?'Unanswered':qCorrect(q,a)?'Correct':'Incorrect',a===undefined?'neutral':qCorrect(q,a)?'positive':'red')}</div><h3 style="margin-top:7px">${esc(q.stem)}</h3></div>${btn('Review','review-one',{class:'secondary sm',value:i,icon:'chev'})}</div>`;}).join('')}</div></section>`;}
function renderMistakes(){const wrong=mistakes();main.innerHTML=`${pageHead('Mistakes bank','Questions are added when answered incorrectly and removed after a correct attempt.',wrong.length?btn('Retry all mistakes','retry-all',{icon:'refresh'}):'')}${wrong.length?`<div class="review-list">${wrong.map(q=>`<div class="card review-item"><div class="text"><div class="row wrap">${pill('Week '+q.w,'neutral')}${pill(q.type,'warm')}${pill('p. '+q.p,'neutral')}</div><h3 style="margin-top:7px">${esc(q.stem)}</h3><p class="small muted" style="margin-top:5px">Attempts: ${state.attempts[q.id]?.total||0}</p></div>${btn('Try again','retry-one',{class:'secondary sm',icon:'refresh',value:q.id})}</div>`).join('')}</div>`:`<div class="card empty">${icon('target')}<h2>No mistakes saved yet</h2><p>Start practicing. Any missed question appears here for focused revision.</p>${btn('Start practice','quiz-setup',{icon:'quiz'})}</div>`}`;}
// One automatic English voice per page. Fall back to the system's en-US reader.
const synth=window.speechSynthesis;
let activeReading=null,englishReader=null;
function getReader(){
 if(!englishReader&&synth){
  const voices=synth.getVoices().filter(v=>/^en(?:[-_]|$)/i.test(v.lang));
  englishReader=voices.find(v=>v.lang==='en-US'&&v.localService)||voices.find(v=>v.lang==='en-US')||voices[0]||null;
 }
 return englishReader;
}
function stopSpeech(){
 activeReading=null;
 if(synth)synth.cancel();
 $('#audio-stop').classList.add('hidden');
}
function speak(content){
 if(!state.audioEnabled||(route==='quiz'&&examActive()&&!configuring))return;
 if(!synth||typeof SpeechSynthesisUtterance==='undefined'){toast('English audio is unavailable in this browser.');return;}
 stopSpeech();
 const voice=getReader(), utter=new SpeechSynthesisUtterance(content);
 utter.lang=voice?.lang||'en-US';
 if(voice)utter.voice=voice;
 utter.rate=state.rate;
 const complete=()=>{
  if(activeReading!==utter)return;
  activeReading=null;$('#audio-stop').classList.add('hidden');
 };
 utter.onend=complete;
 utter.onerror=e=>{
  if(activeReading===utter&&!['canceled','interrupted'].includes(e.error))toast('Check the English speech voice on your device.');
  complete();
 };
 activeReading=utter;
 $('#audio-stop').classList.remove('hidden');
 try{synth.speak(utter)}catch{complete();toast('English audio is unavailable.')}
}
function showAudioControls(){
 document.documentElement.dataset.audio=state.audioEnabled?'on':'off';
}
function settings(){
 dismissCat();
 const toggle=(id,checked,text)=>`<label class="pref-row" for="${id}">${text}<input type="checkbox" role="switch" id="${id}" ${checked?'checked':''}></label>`;
 $('#settings-content').innerHTML=`<div class="dialog-pad">
 <div class="row spread"><h2 id="sound-heading">Audio & display</h2>${ib('Close settings','close-settings','close')}</div>
 <div class="speed-control"><label class="row spread" for="rate">English reading speed <output id="rate-label" for="rate">${Number(state.rate).toFixed(2)}×</output></label>
 <input id="rate" type="range" class="range" min="0.65" max="1.30" step="0.05" value="${state.rate}">
 <div class="row spread small muted"><span>0.65×</span><span>1.30×</span></div></div>
 ${toggle('audio-setting',state.audioEnabled,'Show English audio buttons')}
 ${toggle('arabic-setting',state.arabic,'Show Arabic study translations')}
 ${toggle('stickers-setting',state.stickers,'Show cat stickers')}
 </div>`;
 if(!$('#settings-dialog').open)$('#settings-dialog').showModal();
}
showAudioControls();
$('#header-audio').addEventListener('click',settings);$('#mobile-theme').addEventListener('click',toggleTheme);$('#audio-stop').innerHTML=icon('stop');$('#audio-stop').addEventListener('click',stopSpeech);$('#header-audio').innerHTML=icon('volume');
function openSetup(){dismissCat();configuring=true;reviewMode=false;go('quiz');}
document.addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(!b||b.disabled)return;const a=b.dataset.action,v=b.dataset.value;switch(a){case'filter':{const y=b.getBoundingClientRect().top;selectedGroup=+v;renderDashboard();const activeFilter=$('.filters [aria-pressed=true]');activeFilter.focus({preventScroll:true});window.scrollBy(0,activeFilter.getBoundingClientRect().top-y);break;}case'custom-exam':setup.mode='exam';openSetup();break;case'week':startQuiz(QUESTIONS.filter(q=>q.w===+v),'practice','all');break;case'resume-home':configuring=false;go('quiz');break;case'nav':go(v);break;case'continue':if(state.last&&C(state.last))openConcept(state.last);else openTopic(1);break;case'topic':openTopic(v);break;case'concept':openConcept(v);break;case'bookmarked':study.bookmarks=!study.bookmarks;renderStudy();break;case'bookmark':state.bookmarks[v]=!state.bookmarks[v];save();renderStudy();toast(state.bookmarks[v]?'Concept saved':'Bookmark removed');break;case'toggle-ar':state.arabic=!state.arabic;save();renderStudy();break;case'mark-next':nextConcept();break;case'prev-concept':prevConcept();break;case'quick':startQuiz(QUESTIONS,'practice','15');break;case'quiz-setup':openSetup();break;case'quiz-mode':setSetupValue();setup.mode=v;setupRender();break;case'weeks-all':setSetupValue();setup.weeks=WEEKS.map(w=>w.id);setupRender();break;case'weeks-clear':setSetupValue();setup.weeks=[];setupRender();break;case'start-quiz':setSetupValue();if(setup.count>=30&&setup.count<=100&&setup.count<=quizPool().length)startQuiz(quizPool());break;case'resume-quiz':configuring=false;renderQuiz();break;case'answer':answer(v);break;case'quiz-prev':setQuizIndex(state.session.i-1);break;case'quiz-next':setQuizIndex(state.session.i+1);break;case'quiz-jump':setQuizIndex(Number(v));break;case'flag':{if(expireExam())break;let {s,q}=currentQuiz();if(!s||s.done||!q)break;s.flags[q.id]=!s.flags[q.id];save();renderQuiz();break;}case'dismiss-cat':dismissCat();break;case'options-ar':state.optionsArabic=!state.optionsArabic;save();renderQuiz(true);break;case'quiz-ar':showQuizTranslation=!showQuizTranslation;renderQuiz(true);break;case'finish':finishQuiz();break;case'review-answers':reviewMode=true;setQuizIndex(0);break;case'review-one':reviewMode=true;setQuizIndex(Number(v));break;case'back-score':reviewMode=false;renderQuiz();window.scrollTo(0,0);break;case'retry-session':{const s=state.session;startQuiz(s.items.filter(x=>s.answers[x.id]!==undefined&&!qCorrect(Q(x.id),s.answers[x.id])).map(x=>Q(x.id)),'practice','all');break;}case'retry-all':startQuiz(mistakes(),'practice','all');break;case'retry-one':startSingle(v);break;case'speak-concept':{let [id,key]=v.split('|');const c=C(id);speak(c.term+'. '+c[key]);break;}case'speak-question':{const {q,item,s}=currentQuiz();if(q&&!examActive(s))speak(v==='ex'?q.ex:q.stem+' '+item.order.map((idx,i)=>'Option '+'ABCD'[i]+'. '+q.options[idx].text).join('. '));break;}case'close-settings':$('#settings-dialog').close();break;case'reset-progress':if(confirm('Erase all local study progress, bookmarks, quiz history, and mistakes?')){state={...JSON.parse(JSON.stringify(baseState)),theme:state.theme,stickers:state.stickers,optionsArabic:state.optionsArabic,audioEnabled:state.audioEnabled,rate:state.rate,arabic:state.arabic};study={topic:1,concept:byWeek(1)[0].id,query:'',bookmarks:false};configuring=false;save();go('dashboard');toast('Local study progress reset');}break;}});
document.addEventListener('input',e=>{const el=e.target;if(el.id==='study-search'){study.query=el.value;updateStudyList();}if(el.id==='rate'){state.rate=Number(el.value);save();$('#rate-label').textContent=state.rate.toFixed(2)+'×';}});
document.addEventListener('change',e=>{const el=e.target;if(el.id==='study-topic')openTopic(el.value);if(el.dataset?.week){setSetupValue();const w=Number(el.dataset.week);setup.weeks=el.checked?[...new Set([...setup.weeks,w])]:setup.weeks.filter(x=>x!==w);setupRender();main.querySelector?.('[data-week="'+w+'"]')?.focus();}if(['setup-type','setup-count','setup-duration'].includes(el.id)){setSetupValue();setupRender();}if(el.id==='audio-setting'){state.audioEnabled=el.checked;if(!el.checked)stopSpeech();showAudioControls();save();}if(el.id==='stickers-setting'){state.stickers=el.checked;save();dismissCat();if(route==='quiz'&&state.session?.done&&!reviewMode&&!configuring)renderResults();}if(el.id==='arabic-setting'){state.arabic=el.checked;save();if(route==='study')renderStudy();}});
document.addEventListener('keydown',e=>{if(route!=='quiz'||$('#settings-dialog').open||e.altKey||e.ctrlKey||e.metaKey||['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName))return;const {s,item}=currentQuiz();if(!s||s.done||configuring||!item)return;const key=e.key.toLowerCase(),n='abcd'.includes(key)&&key.length===1?'abcd'.indexOf(key):'1234'.includes(key)&&key.length===1?'1234'.indexOf(key):-1;if(n>=0){e.preventDefault();answer(item.order[n]);}});
function tickClock(){if(expireExam())return;const s=state.session;if(!s||s.done)return;const clock=$('#quiz-clock'),countdown=$('#exam-countdown'),timer=$('#exam-timer');const value=timedExam(s)?formatTime(secondsLeft(s)*1000):formatTime(Date.now()-s.started);if(clock)clock.textContent=value;if(countdown)countdown.textContent=value;if(timer&&timedExam(s))timer.dataset.urgent=String(secondsLeft(s)<=300);}
setInterval(tickClock,1000);document.addEventListener('visibilitychange',tickClock);window.addEventListener('pageshow',tickClock);
// Keep a separate shuffled queue for each reaction. Do not repeat at a refill.
const cats={
 win:[2,6,8,10,11,18,19,26,27,30,31,32,35],
 miss:[1,3,4,5,7,9,12,13,14,15,16,17,21,22,24,25,28,29,33,34],
 week:[6,11,20,23,26,27,30,31,32,35,36]
};
const bags={},recent={};
const captions={win:['عاشت إيدك!','صح، كمّل!','ضبطتها!','كفو والله!'],miss:['تصير، راجع الشرح','بعدك تتعلّم، عادي','خلّينا نراجعها','الجاية أحسن!'],week:['عاشت إيدك، خلّصت الأسبوع!','أسبوع كامل، كفو!','هسه تستاهل استراحة!']};
let reactionTimer;
function nextCat(kind){
 if(!bags[kind]?.length){
  const list=bags[kind]=shuffled([...cats[kind]]);
  if(list[list.length-1]===recent[kind])list.unshift(list.pop());
 }
 recent[kind]=bags[kind].pop();
 return String(recent[kind]).padStart(2,'0');
}
function sticker(kind){
 const id=nextCat(kind),lines=captions[kind],caption=lines[Math.floor(Math.random()*lines.length)];
 const src=typeof CAT_FILES!=='undefined'?CAT_FILES[id]:'stickers/'+id+'.jpg';
 return `<img src="${src}" alt="" width="108" height="108"><strong lang="ar" dir="rtl">${caption}</strong>`;
}
function dismissCat(){
 clearTimeout(reactionTimer);
 const el=$('#cat-pop');
 el.hidden=true;el.innerHTML='';
}
function react(kind){
 dismissCat();
 if(!state.stickers)return;
 const el=$('#cat-pop');
 el.innerHTML='<div class="cat-card">'+sticker(kind)+ib('Dismiss sticker','dismiss-cat','close')+'</div>';
 el.hidden=false;
 reactionTimer=setTimeout(dismissCat,2450);
}
function wholeWeek(s){
 return s.items.length===30&&s.items.every(({id})=>s.answers[id]!==undefined&&Q(id).w===Q(s.items[0].id).w);
}
function languageTools(q){
 const toggle=(title,action,on)=>`<button type="button" class="lang-btn" data-action="${action}" aria-pressed="${on}" dir="rtl" lang="ar">${icon('globe')}${title}</button>`;
 return `<div class="language-tools">${toggle('ترجمة السؤال','quiz-ar',showQuizTranslation)}${toggle('ترجمة الخيارات','options-ar',state.optionsArabic)}</div>${showQuizTranslation?`<p class="arabic translated-stem" lang="ar">${esc(q.ar)}</p>`:''}`;
}

theme();applyHash();
