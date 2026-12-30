/** A simplified, safe model: AC moves heat, not "cold particles".
 * All temperatures are illustrative; children should never open a real AC. */
const svg = (body) => `<svg viewBox="0 0 720 360" role="img" aria-label="空调制冷模拟" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="cool-bg" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#e5f4ff"/><stop offset="1" stop-color="#fff6e7"/></linearGradient>
    <marker id="cool-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#e97940"/></marker>
  </defs>
  <rect width="720" height="360" rx="26" fill="url(#cool-bg)"/>
  ${body}
</svg>`;
const label = (x,y,text,color='#233658',size=20) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="700" fill="${color}" font-family="system-ui,sans-serif">${text}</text>`;
const room = ({temp, power=false, setpoint=26, outdoor=35}) => svg(`
  <rect x="30" y="25" width="450" height="300" rx="20" fill="#fcfdff" stroke="#bfdaed" stroke-width="3"/>
  <rect x="494" y="25" width="196" height="300" rx="20" fill="#fff5ca"/>
  ${label(255,58,'室内')}${label(592,58,'室外')}
  <circle cx="620" cy="108" r="28" fill="#ffb73e"/>
  <g stroke="#ffb73e" stroke-width="4" stroke-linecap="round"><path d="M620 65v-12M620 163v-12M577 108h-12M663 108h12M589 77l-9-9M651 139l9 9M651 77l9-9M589 139l-9 9"/></g>
  <rect x="70" y="89" width="220" height="70" rx="20" fill="#dae7f2" stroke="#8fa9bc" stroke-width="2"/>
  <rect x="83" y="135" width="193" height="13" rx="6" fill="#49637d"/>
  <circle cx="266" cy="107" r="6" fill="${power?'#28c37d':'#b5c0ca'}"/>
  ${label(180,117,power?'❄ 制冷':'已关机','#55738f',17)}
  ${power?`<g fill="none" stroke="#3aa8e8" stroke-width="5" stroke-linecap="round"><path d="M102 168q-20 25-30 56"/><path d="M156 168q-5 35 0 61"/><path d="M214 168q12 35 28 59"/><path d="M258 168q28 22 40 50"/></g>`:''}
  <rect x="332" y="125" width="108" height="105" rx="16" fill="#edf6ff" stroke="#bad8ed"/>
  ${label(386,153,'室温','#506b92',17)}${label(386,187,temp+'°C',temp>26?'#e97940':'#2286cb',30)}
  ${label(386,213,'目标 '+setpoint+'°C','#506b92',14)}
  <rect x="75" y="261" width="338" height="43" rx="18" fill="#b2d7e9"/>
  <circle cx="129" cy="245" r="20" fill="#a17d5c"/><path d="M109 248q20 31 40 0" fill="#d5ae86"/>
  ${label(592,204,outdoor+'°C','#d88a28',32)}
  <rect x="529" y="245" width="126" height="54" rx="9" fill="#b8c5d0"/>
  <circle cx="562" cy="272" r="18" stroke="#6f8ca1" stroke-width="5" fill="#dae3eb"/>
  <path d="M562 254v36M544 272h36" stroke="#6f8ca1" stroke-width="4"/>
  ${label(617,275,'外机','#51697e',14)}`);
const observe = {
  title:'炎热的房间', instruction:'打开空调，再按几次「等一会」，看看温度发生什么变化。',
  initial:{temp:32,power:false,setpoint:26,steps:0},
  render:room,
  controls:s=>[{id:'power',label:s.power?'关闭空调':'打开空调'},{id:'wait',label:'等一会'},{id:'lower',label:'设低 2°C'},{id:'raise',label:'设高 2°C'}],
  act:(s,a)=>{
    const n={...s}; let feedback='继续观察。';
    if(a==='power'){n.power=!n.power; feedback=n.power?'空调开始搬运热量啦！':'空调停止制冷了。'}
    else if(a==='lower'){n.setpoint=Math.max(18,n.setpoint-2);feedback='设定的是希望达到的温度。'}
    else if(a==='raise'){n.setpoint=Math.min(30,n.setpoint+2);feedback='目标温度高了，空调需要搬走的热量就少一些。'}
    else if(a==='wait'){if(n.power && n.temp>n.setpoint){n.temp=Math.max(n.setpoint,n.temp-2);n.steps++;feedback='房间的温度降了！'}else if(!n.power){n.temp=Math.min(35,n.temp+1);feedback='室外热量慢慢进入，房间变暖了。'}else feedback='已经达到目标温度，空调会减小制冷或停一会。'}
    return {state:n, feedback,complete:n.steps>=2}
  }
};
const heatPackets = {
  title:'热量跑到哪里了？',instruction:'按下搬运按钮，把室内的热量送到室外。',
  clue:'制冷不是制造冷，而是把热搬出去。',
  initial:{moved:0},
  render:s=>svg(`
    <rect x="28" y="40" width="285" height="275" rx="20" fill="#ecf7ff" stroke="#b0dbe8" stroke-width="2"/>
    <rect x="407" y="40" width="285" height="275" rx="20" fill="#fff0d1" stroke="#edc978" stroke-width="2"/>
    ${label(170,76,'室内')}${label(550,76,'室外')}
    ${label(170,112,(30-s.moved)+'°C','#1680bc',25)}${label(550,112,'排出的热量','#a85f23',20)}
    ${Array.from({length:4-s.moved},(_,i)=>`<circle cx="${112+(i%2)*72}" cy="${153+Math.floor(i/2)*70}" r="23" fill="#ffab65" stroke="#ed7e3a" stroke-width="3"/>${label(112+(i%2)*72,160+Math.floor(i/2)*70,'热','#963f1c',16)}`).join('')}
    ${Array.from({length:s.moved},(_,i)=>`<circle cx="${500+(i%2)*72}" cy="${153+Math.floor(i/2)*70}" r="23" fill="#ffab65" stroke="#ed7e3a" stroke-width="3"/>${label(500+(i%2)*72,160+Math.floor(i/2)*70,'热','#963f1c',16)}`).join('')}
    <path d="M280 170h156" fill="none" stroke="#e97940" stroke-width="9" stroke-linecap="round" marker-end="url(#cool-arrow)"/>
    ${label(360,150,'空调','#bb682e',17)}${label(360,285,'已搬出 '+s.moved+'/4','#3e5875',18)}
  `),
  controls:s=>[{id:'move',label:'搬走一份热量'},{id:'reset',label:'再来一次'}],
  act:(s,a)=>{
    const n={moved:a==='reset'?0:Math.min(4,s.moved+(a==='move'?1:0))};
    return {state:n,feedback:n.moved===4?'四份热量都搬到外面了，室内就凉快下来！':a==='reset'?'热量回到室内，再做一遍模拟。':'热量从室内搬到室外了。',complete:n.moved===4};
  }
};
const circuit = {
  title:'热量运输环',instruction:'打开虚拟压缩机，沿管路搬运热量。没有电，循环无法持续。',
  clue:'室内吸热、室外放热，压缩机让循环持续。',
  initial:{power:false,phase:0,cycles:0},
  render:s=>svg(`
    <rect x="45" y="44" width="239" height="265" rx="20" fill="#e8f7ff" stroke="#a3d4f0" stroke-width="3"/>
    <rect x="436" y="44" width="239" height="265" rx="20" fill="#fff1d5" stroke="#ebbd80" stroke-width="3"/>
    ${label(165,79,'室内吸热','#298abe')}${label(556,79,'室外放热','#ca7d32')}
    <path d="M170 118 H550 V260 H170 Z" stroke="#9cb4c5" fill="none" stroke-width="19" stroke-linejoin="round"/>
    <path d="M170 118 H550" stroke="#e97940" stroke-width="7" marker-end="url(#cool-arrow)"/>
    <path d="M550 260 H170" stroke="#32a0d7" stroke-width="7"/>
    ${[0,1,2,3].map(i=>`<rect x="${[150,532,532,150][i]}" y="${[98,98,240,240][i]}" width="36" height="36" rx="11" fill="${s.phase===i?'#ffe574':'#fff'}" stroke="#7196ad" stroke-width="2"/>`).join('')}
    <circle cx="${[167,549,549,167][s.phase]}" cy="${[116,116,258,258][s.phase]}" r="13" fill="#f48b40" stroke="white" stroke-width="3"/>
    <rect x="290" y="87" width="140" height="65" rx="18" fill="${s.power?'#d1f4d7':'#e0e5eb'}" stroke="#91aabc" stroke-width="3"/>
    ${label(360,114,'压缩机','#436077',17)}${label(360,137,s.power?'⚡ 运行':'停止','#4d8462',15)}
    ${label(360,204,['室内吸热','室外释放热量','冷却后回流','准备再次吸热'][s.phase],'#506981',19)}
    ${label(360,295,'循环 '+s.cycles+' 圈','#506981',17)}
    ${s.power?`<circle cx="449" cy="118" r="5" fill="#ffe8a1"><animate attributeName="opacity" from="1" to=".2" dur=".7s" repeatCount="indefinite"/></circle>`:''}
  `),
  controls:s=>[{id:'switch',label:s.power?'关掉压缩机':'打开压缩机'},{id:'next',label:'让循环走一步'}],
  act:(s,a)=>{
    const n={...s};let feedback='继续观察管路里的循环。';
    if(a==='switch'){n.power=!n.power;feedback=n.power?'压缩机用电，让管路中的热量运输持续进行。':'压缩机关了，循环慢慢停下来。'}
    else if(a==='next'){if(n.power){n.phase=(n.phase+1)%4;if(n.phase===0)n.cycles++;feedback=['回到室内，再吸收热量。','吸收的热量在室外释放。','循环工质冷却后回去。','准备继续吸收室内热量。'][n.phase]}else feedback='没有压缩机提供动力，循环不能继续。'}
    return {state:n,feedback,complete:n.cycles>=1}
  }
};
export const lesson = {
  id:'cooling',title:'空调为什么能吹冷风？',icon:'❄️',description:'找出房间变凉的秘密',intro:'天气太热啦！空调一开，房间就凉快了。它是怎么做到的？',
  hypotheses:['空调把冷空气凭空制造出来','空调把房间里的热量搬到室外','空调只靠风扇把热空气吹散'],
  observe,experiments:[heatPackets,circuit],
  summary:'制冷空调像一辆热量运输车：在室内吸收热量，经循环把热量送到室外释放，房间就凉快了。压缩机需要用电。这里只是安全的虚拟模型，不要自行拆开空调。',
  quiz:{question:'制冷时，空调主要把热量搬到哪里？',options:['藏在空调里面','从室外搬到室内','从室内搬到室外'],correct:2,explanation:'制冷时室内机吸热、室外机放热。搬走室内热量，室内温度便会下降。'}
};
