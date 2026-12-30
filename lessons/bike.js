// A conceptual balance model. The pictures are intentionally schematic,
// not a numerical bicycle simulation or instructions for riding on the road.
const svg = (content) => `<svg viewBox="0 0 720 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="自行车平衡示意图"><rect width="720" height="360" rx="22" fill="#eaf7ed"/><path d="M0 295H720V360H0Z" fill="#d1debf"/>${content}</svg>`;
const label = (x, y, content, size=20, color='#254b40') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="${size}" fill="${color}">${content}</text>`;
const wheel = (x, y, moving) => `<g stroke="#244456" fill="#f7fbfd" stroke-width="7"><circle cx="${x}" cy="${y}" r="57"/><g transform="translate(${x} ${y})" stroke-width="2" stroke="#8baab2"><path d="M-52 0H52M0-52V52M-37-37L37 37M37-37L-37 37"/>${moving ? '<animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="0.8s" repeatCount="indefinite" additive="sum"/>' : ''}</g><circle cx="${x}" cy="${y}" r="5" fill="#244456"/></g>`;
function side(moving) {
  return svg(`${label(360,39,moving?'骑行中：正在向前滚动':'停车时：几乎没有前进速度')}
    <path d="M50 296H670" stroke="#96ad90" stroke-width="3" stroke-linecap="round"/>
    <g transform="translate(0 -7)">
    ${wheel(221,240,moving)}${wheel(479,240,moving)}
    <path d="M221 240L295 128L354 240L221 240L419 151L354 240L479 240L419 151L410 115" stroke="#20a68b" stroke-width="12" stroke-linejoin="round" stroke-linecap="round" fill="none"/>
    <path d="M295 128L284 104M263 104H307M410 115L447 95H465" stroke="#263f57" stroke-width="9" fill="none" stroke-linecap="round"/>
    <circle cx="354" cy="240" r="15" stroke="#244456" stroke-width="5" fill="#fff0bd"/><path d="M354 240L373 259H393" stroke="#244456" stroke-width="4" fill="none"/></g>
    ${moving ? '<g stroke="#5aa7a0" stroke-width="5" stroke-linecap="round" opacity=".7"><path d="M80 135H142M58 158H125M86 181H142"/><path d="M545 210H624M608 195L624 210L608 225" fill="none"/></g>' : '<path d="M180 304L200 282M244 304L230 282" stroke="#b75b49" stroke-width="5" stroke-linecap="round"/>'}
    ${label(360,332,moving?'前进时，可以用转向让车轮回到身体下方。':'静止时没有及时的前进与转向，平衡更难。',17)}`);
}
const front = (state, text, showArrow=true) => {
  let wheelX=state.wheel??0, tilt=state.tilt??0;
  const floor=360+wheelX;
  return svg(`${label(360,37,text,21)}
    <path d="M120 295H600" stroke="#acbba0" stroke-width="4" stroke-linecap="round"/>
    <path d="M360 65V295" stroke="#a2b8b1" stroke-width="2" stroke-dasharray="5 7"/>
    <path d="M${floor} 294V72" stroke="#5b9eaa" stroke-width="2" stroke-dasharray="8 7"/>
    <g transform="translate(${floor} 285) rotate(${tilt})">
      <ellipse cx="0" cy="-28" rx="11" ry="31" fill="#35566a"/><path d="M0 -56V-132M-44 -132H44" stroke="#199d81" stroke-width="10" stroke-linecap="round"/>
      <path d="M-7 -111L-29 -169M7 -111L29 -169" stroke="#34586b" stroke-width="8" stroke-linecap="round"/>
      <rect x="-25" y="-191" width="50" height="55" rx="17" fill="#fcbd5f"/><circle cx="0" cy="-213" r="23" fill="#e9b38a"/>
      <path d="M-24 -214Q0 -251 24 -214" fill="#5289a6"/><circle cx="-8" cy="-211" r="2.5" fill="#3d4d4c"/><circle cx="8" cy="-211" r="2.5" fill="#3d4d4c"/>
      <path d="M-6 -201Q0 -195 6 -201" stroke="#7d5a4b" stroke-width="2" fill="none"/>
      <circle cx="0" cy="-169" r="6" fill="#e06f4e"/>
    </g>
    ${showArrow&&tilt!==0?`<path d="M${floor+Math.sign(tilt)*20} 264h${Math.sign(tilt)*80}m${Math.sign(tilt)*-15} -12l${Math.sign(tilt)*15} 12l${Math.sign(tilt)*-15} 12" stroke="#d58b35" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`:''}
    ${label(360,333,'虚线是支撑位置；红点表示简化的重心。',17)}`);
};

export const lesson = {
  id:'bike',
  title:'自行车为什么骑起来不倒？',
  icon:'🚲',
  description:'从停车、滚动和小小的转向开始，发现平衡的秘密。',
  intro:'站住不动时，双轮自行车容易倒；骑起来却常常能稳稳地前进。为什么？',
  hypotheses:['车轮一转，车就永远不会倒','只因为两个轮子够大','前进和小小的转向帮助维持平衡'],
  observe:{
    title:'先看看停车和前进',
    instruction:'让自行车前进，再停下来，观察两种状态。',
    initial:{moving:false,seenMove:false,seenStop:false},
    render: (s)=>side(s.moving),
    controls:()=>[{id:'move',label:'向前滚动'},{id:'stop',label:'停下来'}],
    act(s,action){
      if(!['move','stop'].includes(action))return {state:s,feedback:'',complete:s.seenMove&&s.seenStop};
      const moving=action==='move', state={moving,seenMove:s.seenMove||moving,seenStop:s.seenStop||!moving};
      return {state,feedback:moving?'轮子转起来了！车向前移动，骑车人可以及时调整方向。':'车停了。没有脚或其他支撑时，要维持平衡就更难。',complete:state.seenMove&&state.seenStop};
    }
  },
  experiments:[
    {
      title:'实验一：重心和支撑',
      instruction:'试试让小车保持直立，再让它向一边倾斜，注意红点和车轮的位置。',
      clue:'重心偏出支撑位置，就需要调整才能不继续倾倒。',
      initial:{tilt:0,wheel:0,seenTilt:false,seenStraight:false},
      render:s=>front(s,s.tilt?'车身偏向一边':'车身近似直立'),
      controls:()=>[{id:'tilt',label:'向一边倾斜'},{id:'straight',label:'恢复直立'}],
      act(s,action){
        if(!['tilt','straight'].includes(action))return {state:s,feedback:'',complete:s.seenTilt&&s.seenStraight};
        const tilt=action==='tilt'?15:0,state={...s,tilt,seenTilt:s.seenTilt||!!tilt,seenStraight:s.seenStraight||!tilt};
        return {state,feedback:tilt?'重心已经偏出车轮上方。如果什么都不调整，重力会让它更容易倾倒。':'现在支撑位置又对上了重心附近。平衡不是靠轮子大小决定的。',complete:state.seenTilt&&state.seenStraight};
      }
    },
    {
      title:'实验二：让车轮跟上身体',
      instruction:'车正在向右倾斜。试着选择一个微小的转向，观察车轮能不能跟到身体下方。',
      clue:'骑行时向倾斜一侧作合适的小转向，能帮助恢复平衡。',
      initial:{tilt:13,wheel:0,done:false},
      render:s=>front(s,s.done?'车轮回到身体附近，恢复平衡':'前进中的车向右倾斜'),
      controls:()=>[{id:'left',label:'微微向左转'},{id:'right',label:'微微向右转'},{id:'reset',label:'再试一次'}],
      act(s,action){
        if(action==='reset')return {state:{tilt:13,wheel:0,done:false},feedback:'准备好了，再想想车轮应该追向哪边。',complete:false};
        if(action==='left')return {state:{tilt:19,wheel:-35,done:false},feedback:'轮子向另一边跑，离身体更远了。试试另一种转向。',complete:false};
        if(action==='right')return {state:{tilt:0,wheel:40,done:true},feedback:'成功！车轮追到了身体下面附近。实际骑行还会受速度、车身结构和骑行者动作影响。',complete:true};
        return {state:s,feedback:'',complete:s.done};
      }
    }
  ],
  summary:'自行车骑起来更容易平衡，因为前进时可以采取连续的小转向，让轮子的支撑位置跟上重心。车身结构、车轮旋转和骑行者动作也有作用；它并不是一转轮就永远不会倒。',
  quiz:{question:'为什么自行车在骑行时更容易保持平衡？',options:['轮子旋转后就不可能倒','能通过前进和适当的小转向及时调整支撑','因为车轮必然越转越大'],correct:1,explanation:'前进时，小转向和身体调整可以帮助恢复平衡；轮子旋转和车身几何等因素也有影响。'}
};
