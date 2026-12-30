// Simplified top-down view from above Earth's rotation axis. Sizes and
// distances are not to scale; the Sun's light arrives from the left.
const svg = content=>`<svg viewBox="0 0 720 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="地球自转和昼夜示意图"><rect width="720" height="360" rx="22" fill="#10243e"/><g fill="#d5e9ff" opacity=".55"><circle cx="32" cy="41" r="2"/><circle cx="575" cy="36" r="2"/><circle cx="665" cy="137" r="2.5"/><circle cx="576" cy="275" r="2"/><circle cx="128" cy="309" r="2"/><circle cx="687" cy="314" r="1.5"/><circle cx="267" cy="53" r="1.5"/></g>${content}</svg>`;
const txt=(x,y,label,size=18,color='#ecf4ff')=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="${size}" fill="${color}">${label}</text>`;
const light = day=>day?'☀ 白天':'☾ 夜晚';
function earthScene({angle=0,lit=true,city=0,showOrbit=false}){
  const theta=(angle+city)*Math.PI/180;
  const x=466-113*Math.cos(theta), y=178-113*Math.sin(theta), isDay=lit&&Math.cos(theta)>0.001;
  const color=isDay?'#fff1a5':'#bcd1fc';
  return svg(`
  <defs><clipPath id="earth-disc"><circle cx="466" cy="178" r="121"/></clipPath><radialGradient id="sun-glow"><stop stop-color="#fff2a0"/><stop offset=".7" stop-color="#ffd05d"/><stop offset="1" stop-color="#ffab46"/></radialGradient></defs>
  <g opacity="${lit?1:.22}" transform="translate(107 178)"><circle r="68" fill="url(#sun-glow)"/><g stroke="#ffd96a" stroke-width="5" stroke-linecap="round"><path d="M-89 0H-77M77 0H89M0-89V-77M0 77V89M-62-62L-54-54M62-62L54-54M62 62L54 54M-62 62L-54 54"/></g></g>
  ${lit?`<g stroke="#ffe28a" stroke-width="3" opacity=".72" stroke-linecap="round"><path d="M205 110H321L309 102M321 110L309 118M205 178H321L309 170M321 178L309 186M205 246H321L309 238M321 246L309 254" fill="none"/></g>`:''}
  <circle cx="466" cy="178" r="121" fill="#2f86cf"/>
  <g clip-path="url(#earth-disc)"><g transform="rotate(${-angle} 466 178)" fill="#65bf82"><path d="M372 91L409 75L447 101L438 128L403 136L392 172L358 144Z"/><path d="M456 74L511 88L546 122L523 143L486 127L474 158L453 130Z"/><path d="M444 172L486 159L507 182L492 210L490 241L466 266L451 223L421 198Z"/><path d="M540 212L575 224L566 256L529 269L516 241Z"/></g>
  ${lit?'<path d="M466 57A121 121 0 0 1 466 299Z" fill="#07192e" opacity=".65"/>':'<circle cx="466" cy="178" r="121" fill="#07192e" opacity=".7"/>'}
  <path d="M466 57V299" stroke="#d2e0f5" opacity=".6" stroke-width="1.5" stroke-dasharray="6 6"/></g>
  <circle cx="466" cy="178" r="121" stroke="#9bc9ee" stroke-width="3" fill="none"/>
  ${showOrbit?'<path d="M352 65A153 153 0 0 1 578 74L567 72L579 62" stroke="#a9b9fd" stroke-width="4" fill="none" stroke-linejoin="round"/>':''}
  <circle cx="${x}" cy="${y}" r="10" fill="#fb6c72" stroke="#fff" stroke-width="3"/>
  ${txt(107,281,'太阳',18,'#ffe196')}${txt(466,322,`红点城市：${light(isDay)}`,20,color)}
  ${txt(466,31,'地球（从北极上方看）',17,'#c8dcfa')}`);
}
function cloudScene(s){
  const compact=s.compact, radius=compact?66:132, period=compact?'1.4s':'5s';
  const dots=Array.from({length:18},(_,i)=>{
    const a=i*2.39996,r=radius*(.35+.65*((i*7)%17)/17);
    return `<circle cx="${360+r*Math.cos(a)}" cy="${174+r*Math.sin(a)}" r="${compact?5:7}" fill="${i%3===0?'#f3ba65':'#89b8ef'}"/>`;
  }).join('');
  return svg(`<circle cx="360" cy="174" r="${radius+8}" stroke="#adc5ff" stroke-width="2" stroke-dasharray="5 7" fill="none"/><g>${dots}<animateTransform attributeName="transform" type="rotate" from="0 360 174" to="360 360 174" dur="${period}" repeatCount="indefinite"/></g>${compact?'<circle cx="360" cy="174" r="33" fill="#4389c7" stroke="#9dcbed" stroke-width="3"/>':''}${txt(360,30,compact?'物质聚集起来，旋转变得更明显':'原本就缓慢转动的物质',21)}${txt(360,330,compact?'小半径：转得更快':'大半径：转得较慢',18,'#ffe196')}`);
}

export const lesson = {
  id:'earth',
  title:'地球为什么会自转？',
  icon:'🌍',
  description:'转动蓝色星球，再让宇宙尘埃聚集，发现地球自转的秘密。',
  intro:'地球像陀螺一样一直在转。它是从哪里开始转动的？先看看自转会带来什么，再回到地球的形成过程。',
  hypotheses:['太阳每天推动地球转一圈','地球形成时就继承了物质的旋转','空气像吹风车一样吹着地球转'],
  observe:{
    title:'看太阳照到哪边',
    instruction:'打开和关闭示意图中的阳光，观察哪一半地球明亮。',
    initial:{angle:0,lit:true,seenOn:false,seenOff:false},
    render:s=>earthScene(s),
    controls:()=>[{id:'on',label:'打开阳光'},{id:'off',label:'关闭示意光源'}],
    act(s,a){
      if(!['on','off'].includes(a))return {state:s,feedback:'',complete:s.seenOn&&s.seenOff};
      const lit=a==='on',state={...s,lit,seenOn:s.seenOn||lit,seenOff:s.seenOff||!lit};
      return {state,feedback:lit?'光沿近似直线照过来，朝向太阳的一半亮，背向太阳的一半暗。':'这是演示用的开关。真实太阳一直发光；没有照到光的地方就比较暗。',complete:state.seenOn&&state.seenOff};
    }
  },
  experiments:[
    {
      title:'实验一：让城市迎来黑夜',
      instruction:'红点代表城市。转动地球半圈，看看它会跑到哪里，再转半圈。',
      clue:'地球不停自转，城市和阳光的相对位置随之改变。',
      initial:{angle:0,lit:true,seenNight:false,seenDay:false},
      render:s=>earthScene({...s,showOrbit:true}),
      controls:()=>[{id:'turn',label:'转动半圈'},{id:'reset',label:'回到起点'}],
      act(s,a){
        if(!['turn','reset'].includes(a)) return {state:s,feedback:'',complete:s.seenNight&&s.seenDay};
        if(a==='reset') return {state:{angle:0,lit:true,seenDay:false,seenNight:false},feedback:'又回到白天起点。',complete:false};
        const next=(s.angle+180)%360,day=next===0,state={...s,angle:next,seenDay:s.seenDay||day,seenNight:s.seenNight||!day};
        return {state,feedback:day?'城市回到了朝向太阳的一边，天又亮了。':'城市转到了背向太阳的一边，这里进入黑夜。太阳本身没有关闭。',complete:state.seenNight&&state.seenDay};
      }
    },
    {
      title:'实验二：会旋转的尘埃聚集',
      instruction:'这里有一团原本缓慢旋转的物质。比较它散开和向中心聚集时的转动速度。',
      clue:'形成地球的物质已经有旋转，聚集时旋转可以变得更明显。',
      initial:{compact:false,seenLoose:false,seenCompact:false},
      render:cloudScene,
      controls:()=>[{id:'gather',label:'让物质聚集'},{id:'spread',label:'恢复到散开状态'}],
      act(s,a){
        if(!['gather','spread'].includes(a))return {state:s,feedback:'',complete:s.seenLoose&&s.seenCompact};
        const compact=a==='gather',state={compact,seenLoose:s.seenLoose||!compact,seenCompact:s.seenCompact||compact};
        return {state,feedback:compact?'在这个简化模型中，原来就在转动的物质靠近中心，转得更快。地球从聚集的物质中继承了旋转。':'物质很分散时，转动较慢。这里不是太阳或空气在推它，而是它原本就带有转动。',complete:state.seenLoose&&state.seenCompact};
      }
    }
  ],
  summary:'地球形成时，原本就有旋转的物质不断聚集，并通过碰撞等过程形成了行星，因此地球继承了旋转。太空没有像地面摩擦那样强大的持续刹车，地球就一直转动；潮汐等作用会让转速缓慢改变。自转让城市轮流朝向太阳和背向太阳，产生昼夜。',
  quiz:{question:'地球的自转主要从哪里来？',options:['太阳每天把它推一圈','形成行星的物质原本就有旋转','空气不断把地球吹着转'],correct:1,explanation:'地球形成时继承了聚集物质的旋转。由于没有很大的持续刹车，旋转一直延续下来。'}
};
