/** Conceptual reversible heat-pump model; not a real refrigerant circuit diagram. */
const svg = body=>`<svg viewBox="0 0 720 360" role="img" aria-label="空调制热模拟" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="heat-bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f6f9ff"/><stop offset="1" stop-color="#ffe7cd"/></linearGradient>
    <marker id="heat-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#e9803c"/></marker>
  </defs><rect width="720" height="360" rx="26" fill="url(#heat-bg)"/>${body}
</svg>`;
const label=(x,y,t,c='#263957',size=20)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-family="system-ui,sans-serif" font-size="${size}" font-weight="700">${t}</text>`;
const observe = {
  title:'寒冷的房间',instruction:'打开制热空调，按「等一会」观察室温变化。试着换一个目标温度。',
  initial:{temp:13,setpoint:22,power:false,steps:0},
  render:s=>svg(`
    <rect x="28" y="32" width="440" height="285" rx="20" fill="#fffaf1" stroke="#ead4b6" stroke-width="3"/>
    <rect x="484" y="32" width="208" height="285" rx="20" fill="#e8f3fe"/>
    ${label(248,64,'室内')}${label(588,64,'室外')}
    <g stroke="#9dbce0" stroke-width="3" stroke-linecap="round"><path d="M565 104v36M547 122h36M552 109l26 26M578 109l-26 26 M636 180v30m-15-15h30m-26-11 22 22m0-22-22 22"/></g>
    <rect x="75" y="88" width="220" height="70" rx="20" fill="#e4e8ed" stroke="#a9beca" stroke-width="2"/>
    <rect x="90" y="134" width="190" height="13" rx="6" fill="#536d80"/>
    <circle cx="264" cy="106" r="6" fill="${s.power?'#2cbc79':'#aab5c1'}"/>${label(183,116,s.power?'☀ 制热':'已关机','#7b654b',18)}
    ${s.power?`<g fill="none" stroke="#ef9a50" stroke-width="6" stroke-linecap="round"><path d="M111 168q-26 35-22 62"/><path d="M169 168v70"/><path d="M225 168q26 35 22 63"/></g>`:''}
    <rect x="326" y="128" width="110" height="111" rx="16" fill="#fff0cf" stroke="#ebc168"/>
    ${label(381,153,'室温','#967049',17)}${label(381,190,s.temp+'°C',s.temp<18?'#4889bd':'#c26b25',30)}${label(381,218,'目标 '+s.setpoint+'°C','#967049',14)}
    <path d="M105 296v-33q0-20 20-20h58q20 0 20 20v33z" fill="#f3c994"/>
    <circle cx="154" cy="235" r="23" fill="#c6a16c"/>
    ${label(588,222,'5°C','#5395d1',32)}
    <rect x="534" y="251" width="108" height="45" rx="10" fill="#b9ccd9"/>
    <circle cx="561" cy="274" r="14" fill="#e6eff6" stroke="#7198b2" stroke-width="4"/>
    ${label(607,278,'外机','#587c92',14)}
  `),
  controls:s=>[{id:'power',label:s.power?'关闭空调':'打开制热'},{id:'wait',label:'等一会'},{id:'raise',label:'设高 2°C'},{id:'lower',label:'设低 2°C'}],
  act:(s,a)=>{
    const n={...s};let feedback='观察房间的变化。';
    if(a==='power'){n.power=!n.power;feedback=n.power?'空调开始给房间送热量！':'空调停止送热了。'}
    else if(a==='raise'){n.setpoint=Math.min(28,n.setpoint+2);feedback='目标温度提高啦。'}
    else if(a==='lower'){n.setpoint=Math.max(16,n.setpoint-2);feedback='目标温度降低啦。'}
    else if(a==='wait'){if(n.power&&n.temp<n.setpoint){n.temp=Math.min(n.setpoint,n.temp+2);n.steps++;feedback='房间变暖了一点！'}else if(!n.power){n.temp=Math.max(5,n.temp-1);feedback='关机后，室内热量慢慢散到室外。'}else feedback='已经达到目标温度，空调会减小制热或暂停。'}
    return {state:n,feedback,complete:n.steps>=2};
  }
};
const outdoorHeat = {
  title:'冷地方也有热量',instruction:'试着把室外空气中的热量搬进房间。看看热量越来越多时，房间怎样变化。',
  clue:'即使室外很冷，空气里仍然有可搬运的热量。',
  initial:{moved:0},
  render:s=>svg(`
    <rect x="30" y="45" width="280" height="267" rx="20" fill="#ffeacf" stroke="#eac291" stroke-width="3"/>
    <rect x="410" y="45" width="280" height="267" rx="20" fill="#e1f3ff" stroke="#a4cde5" stroke-width="3"/>
    ${label(170,80,'室内')}${label(550,80,'室外 5°C')}
    ${label(170,116,(13+s.moved*2)+'°C','#d37a37',26)}${label(550,116,'空气里的热量','#5188b8',17)}
    ${Array.from({length:s.moved},(_,i)=>`<circle cx="${115+i%2*80}" cy="${160+Math.floor(i/2)*72}" r="25" fill="#ffab65" stroke="#e87d39" stroke-width="3"/>${label(115+i%2*80,167+Math.floor(i/2)*72,'热','#a7562a',16)}`).join('')}
    ${Array.from({length:4-s.moved},(_,i)=>`<circle cx="${502+i%2*80}" cy="${160+Math.floor(i/2)*72}" r="25" fill="#ffbd83" stroke="#e99c63" stroke-width="3"/>${label(502+i%2*80,167+Math.floor(i/2)*72,'热','#a7562a',16)}`).join('')}
    <path d="M449 174H270" stroke="#e9803c" stroke-width="9" stroke-linecap="round" marker-end="url(#heat-arrow)"/>
    ${label(360,151,'热泵','#b57638',17)}${label(360,287,'已搬进 '+s.moved+'/4','#405d78',18)}
  `),
  controls:s=>[{id:'move',label:'搬进一份热量'},{id:'reset',label:'再来一次'}],
  act:(s,a)=>{
    const n={moved:a==='reset'?0:Math.min(4,s.moved+(a==='move'?1:0))};
    return {state:n,feedback:a==='reset'?'重新观察。':n.moved===4?'室内明显变暖了！室外空气虽然冷，仍能提供热量。':'热量被搬进了室内。热泵还需要用电来驱动循环。',complete:n.moved===4};
  }
};
const reverse = {
  title:'把热量运输方向换一换',instruction:'试一试制冷、制热两种模式。打开电源，分别搬运一次，比较两个方向。',
  clue:'热泵切换模式，就能改变热量搬运的方向。',
  initial:{mode:'heat',power:false,temp:18,heatSeen:false,coolSeen:false,moves:0},
  render:s=>svg(`
    <rect x="38" y="54" width="260" height="245" rx="20" fill="${s.mode==='heat'?'#fff0ce':'#e3f4ff'}" stroke="#c2ced9" stroke-width="3"/>
    <rect x="423" y="54" width="260" height="245" rx="20" fill="${s.mode==='heat'?'#e3f4ff':'#fff0ce'}" stroke="#c2ced9" stroke-width="3"/>
    ${label(170,89,'室内')}${label(553,89,'室外')}
    ${label(170,145,s.temp+'°C',s.mode==='heat'?'#d48036':'#2f87b9',33)}
    ${label(553,145,s.mode==='heat'?'吸热':'放热',s.mode==='heat'?'#3d8abf':'#d48036',24)}
    <rect x="280" y="18" width="160" height="49" rx="22" fill="${s.power?'#dcf4db':'#e5eaf2'}" stroke="#91a5ba" stroke-width="2"/>
    ${label(360,49,(s.power?'⚡ ':'')+(s.mode==='heat'?'制热':'制冷'),'#536b85',20)}
    <path d="${s.mode==='heat'?'M548 186H169':'M169 186H548'}" stroke="${s.power?'#e9803c':'#b3c2d0'}" fill="none" stroke-width="13" stroke-linecap="round" ${s.power?'marker-end="url(#heat-arrow)"':''}/>
    ${s.power?`<circle r="9" fill="#ffe5ab"><animateMotion path="${s.mode==='heat'?'M548 186 H169':'M169 186 H548'}" dur="1.3s" repeatCount="indefinite"/></circle>`:''}
    ${label(360,230,s.power?'热量移动方向':'打开电源才能搬运热量','#64819b',16)}
    ${label(170,275,s.heatSeen?'✓ 体验过制热':'□ 体验制热',s.heatSeen?'#2e996a':'#8b9eaf',16)}
    ${label(553,275,s.coolSeen?'✓ 体验过制冷':'□ 体验制冷',s.coolSeen?'#2e996a':'#8b9eaf',16)}
  `),
  controls:s=>[{id:'power',label:s.power?'关闭电源':'打开电源'},{id:'heat',label:'选择制热'},{id:'cool',label:'选择制冷'},{id:'move',label:'搬运一次热量'}],
  act:(s,a)=>{
    const n={...s};let feedback='观察热量的流动方向。';
    if(a==='power'){n.power=!n.power;feedback=n.power?'电源打开了。':'没有电，热泵无法持续搬运热量。'}
    else if(a==='heat'||a==='cool'){n.mode=a;feedback=a==='heat'?'制热：把热量搬进房间。':'制冷：把热量搬出房间。'}
    else if(a==='move'){if(!n.power)feedback='先打开电源吧。';else{n.moves++;if(n.mode==='heat'){n.temp=Math.min(30,n.temp+2);n.heatSeen=true;feedback='热量进来，房间升温了。'}else{n.temp=Math.max(10,n.temp-2);n.coolSeen=true;feedback='热量出去，房间降温了。'}}}
    return {state:n,feedback,complete:n.heatSeen&&n.coolSeen};
  }
};
export const lesson = {
  id:'heating',title:'空调为什么能吹热风？',icon:'☀️',description:'让热量运输车调转方向',intro:'冬天冷飕飕，为什么同一台空调还能送来温暖？我们来试试。',
  hypotheses:['冷空气里完全没有热量','有些空调用电把室外的热量搬到室内','风扇转得快就能让房间升温'],
  observe,experiments:[outdoorHeat,reverse],
  summary:'热泵型空调制热时，就把室外空气的热量搬到室内，像把制冷过程的热量运输方向倒过来；室外冷也仍有热量，循环需要用电。有些设备也会用电阻直接发热，或辅助制热。这里是简化的虚拟模型，不要自行拆空调。',
  quiz:{question:'热泵型空调制热和制冷有什么不同？',options:['热量搬运方向相反','制热时不需要用电','制冷时热量消失了'],correct:0,explanation:'热泵运行靠电驱动。制热时室外吸热、室内放热；制冷时室内吸热、室外放热。'}
};
