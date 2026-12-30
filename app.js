import {lesson as fan} from './lessons/fan.js';
import {lesson as bike} from './lessons/bike.js';
import {lesson as earth} from './lessons/earth.js';
import {lesson as cooling} from './lessons/cooling.js';
import {lesson as heating} from './lessons/heating.js';
import {lesson as stars} from './lessons/stars.js';
import {createCourse} from './scripts/course.js';
import {createNarrator} from './scripts/narrator.js';
const lessons=[fan,bike,earth,cooling,heating,stars];
const app=document.querySelector('#app'),narrator=createNarrator();
const palettes=['#d9eee3','#f8e1ba','#dce9fa','#d5edf1','#fae3d4','#dcdff2'];
const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let course=null,lastSpoken='',complete=new Set();
try{complete=new Set(JSON.parse(localStorage.getItem('why-lab-completed')||'[]'));}catch{}
function record(id){complete.add(id);try{localStorage.setItem('why-lab-completed',JSON.stringify([...complete]));}catch{}}
function button(label,action,value='',klass='',extra=''){return `<button type="button" class="${klass}" data-action="${action}" data-value="${esc(value)}" ${extra}>${esc(label)}</button>`;}
function home(){
 narrator.stop();course=null;lastSpoken='';
 app.className='home';
 app.innerHTML=`<header class="home-head"><div class="brand"><img src="./icon.svg" alt=""><div>为什么实验室<small>WHY LAB</small></div></div><span class="chip">🔬 6 个小实验</span></header>
 <section class="hero"><div><span class="eyebrow">今天，你有什么好奇的？</span><h1>每一个为什么，<br>都是一次小探险。</h1><p>先猜一猜，再动手试一试，把答案找出来。</p></div><div class="hero-art" aria-hidden="true"><span>?</span><i>✨</i><b>🔎</b></div></section>
 <div class="catalog-title"><h2>选择一个实验</h2><span>已完成 ${complete.size} / 6</span></div><section class="catalog">${lessons.map((l,i)=>`<button class="lesson-tile" style="--card:${palettes[i]}" data-action="open" data-value="${l.id}"><span class="tile-icon">${esc(l.icon)}</span><div><strong>${esc(l.title)}</strong><small>${esc(l.description)}</small></div><span class="tile-arrow">${complete.has(l.id)?'✓':'›'}</span></button>`).join('')}</section><footer>小小科学家 · 观察 / 猜想 / 实验 / 发现</footer>`;
}
function render({speak=true}={}){
 if(!course)return home();
 const v=course.snapshot(),{lesson:l,scene:s,state,kind,index,steps}=v;
 app.className='lesson';
 let title='',instruction='',visual='',actions='',nextText='继续探索';
 if(kind==='experiment'){
  title=s.title;instruction=s.instruction;visual=s.render(state);
  actions=s.controls(state).map(c=>button(c.label,'choose',c.id,c.primary?'primary':'control')).join('');
  nextText=index===0?'提出我的猜想':'收集线索';
 }else if(kind==='guess'){
  title='先猜一猜';instruction='你觉得是什么原因？选一个想法，再用实验去验证。';
  visual=`<div class="question-art"><span>${esc(l.icon)}</span><b>?</b></div>`;
  actions=l.hypotheses.map((label,i)=>button(label,'choose',i,'choice'+(v.guess===i?' selected':''),`aria-pressed="${v.guess===i}"`)).join('');nextText='去做实验';
 }else if(kind==='quiz'){
  title='小小科学家挑战';instruction=l.quiz.question;
  visual=`<div class="clue-board"><h3>你已经发现了</h3>${v.clues.map(c=>`<p><span>🔑</span> ${esc(c)}</p>`).join('')}</div>`;
  actions=l.quiz.options.map((label,i)=>button(label,'choose',i,'choice'+(v.answer===i?(v.ready?' selected':' retry'):''),`aria-pressed="${v.answer===i}"`)).join('');nextText='揭晓答案';
 }else{
  title='找到答案了！';instruction=l.summary;
  visual=`<div class="celebrate"><span>🏅</span><h2>实验完成</h2><div class="clue-board">${v.clues.map(c=>`<p><span>✓</span> ${esc(c)}</p>`).join('')}</div></div>`;
  actions=button('再玩一遍','open',l.id,'control')+button('选择下一个实验','home','','primary');record(l.id);
 }
 const narration=v.feedback||((index===0)?l.intro+' '+instruction:instruction);
 app.innerHTML=`<header class="lab-head">${button('‹ 实验室','home','','back')}<div class="progress" aria-label="步骤 ${index+1}/${steps.length}">${steps.map((step,i)=>`<span class="step ${i===index?'active':i<index?'done':''}" title="${esc(step.label)}"><b>${i<index?'✓':i+1}</b><small>${step.label}</small></span>`).join('')}</div>${button(narrator.enabled?'🔊 语音':'🔇 语音','audio','','sound',`aria-pressed="${narrator.enabled}"`)}</header>
 <div class="lesson-title"><span class="eyebrow">${esc(l.title)} · ${index+1}/${steps.length}</span><h1>${esc(title)}</h1></div>
 <section class="stage" aria-label="实验画面">${visual}</section>
 <section class="actions ${kind==='guess'||kind==='quiz'?'choices':''}" aria-label="可操作选项">${actions}</section>
 <section class="guide"><div class="guide-avatar" aria-hidden="true">🦊</div><div class="guide-copy"><span class="guide-label">小芽 · ${v.feedback?'发现':'提示'}</span><p id="instruction" aria-live="polite">${esc(narration)}</p></div>${kind!=='summary'?button(nextText+' ›','next','','primary next',v.ready?'':'disabled'):''}</section>`;
 if(speak&&narration!==lastSpoken){narrator.speak(narration);lastSpoken=narration;}
}
function open(id){const lesson=lessons.find(l=>l.id===id);if(!lesson)return home();course=createCourse(lesson);lastSpoken='';render();window.scrollTo(0,0);}
app.addEventListener('click',event=>{
 const el=event.target.closest('[data-action]');if(!el||el.disabled)return;
 const {action,value}=el.dataset;
 if(action==='open'){location.hash=value;open(value);return}
 if(action==='home'){location.hash='';home();return}
 if(action==='audio'){narrator.enabled=!narrator.enabled;const text=document.querySelector('#instruction')?.textContent;render({speak:false});if(narrator.enabled&&!narrator.speak(text)){const p=document.querySelector('#instruction');if(p)p.textContent=text+'（本机暂时没有可用的中文离线语音。）';}return}
 if(action==='choose'){course.select(value);render();return}
 if(action==='next'){course.next();render();return}
});
window.addEventListener('hashchange',()=>{const id=location.hash.slice(1);if(id&&course?.snapshot().lesson.id!==id)open(id);else if(!id&&course)home()});
if(location.hash)open(location.hash.slice(1));else home();
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>{});
