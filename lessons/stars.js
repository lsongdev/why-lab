// A qualitative, exaggerated illustration of atmospheric scintillation.
// Every experiment has deterministic controls; the SVG animations are decorative.

const sky = (content) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 360" role="img" aria-label="星光实验">
  <defs><linearGradient id="stars-sky" x2="0" y2="1"><stop stop-color="#101936"/><stop offset="1" stop-color="#3b4773"/></linearGradient>
  <radialGradient id="stars-glow"><stop stop-color="#fff6bc" stop-opacity=".8"/><stop offset="1" stop-color="#fff6bc" stop-opacity="0"/></radialGradient></defs>
  <rect width="720" height="360" rx="24" fill="url(#stars-sky)"/>
  ${[[45,62],[113,113],[219,51],[283,93],[350,56],[439,86],[518,45],[660,95],[689,38],[580,130],[80,180],[190,199],[620,192]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%3===0?2.1:1.2}" fill="#d8dff7" opacity=".58"/>`).join('')}
  ${content}
</svg>`;
const text = (x,y,value,extra='') => `<text x="${x}" y="${y}" text-anchor="middle" fill="#f0f4ff" font-size="18" font-weight="600" ${extra}>${value}</text>`;
const sparkle = (x,y,twinkle=false) => `<g transform="translate(${x} ${y})">
  <circle r="30" fill="url(#stars-glow)" opacity=".5"/>
  <path d="M0 -19 Q2 -3 19 0 Q2 3 0 19 Q-2 3 -19 0 Q-2 -3 0 -19" fill="#fff5b5">
  ${twinkle?'<animate attributeName="opacity" values="1;.25;.9;.4;1" dur="1.45s" repeatCount="indefinite"/>':''}</path>
  <circle r="3.5" fill="#fff">
  ${twinkle?'<animate attributeName="opacity" values="1;.3;1" dur=".8s" repeatCount="indefinite"/>':''}</circle></g>`;
const atmosphere = () => `<g>
  <path d="M0 310 Q360 190 720 310 L720 360 L0 360Z" fill="#1a4260"/>
  <path d="M0 310 Q360 190 720 310" stroke="#76cdeb" stroke-width="7" fill="none" opacity=".8"/>
  <path d="M0 288 Q360 168 720 288" stroke="#80b8ec" stroke-width="22" fill="none" opacity=".12"/>
</g>`;
const seenBoth = (state,key,one,two) => Boolean(state[key]?.includes(one)&&state[key]?.includes(two));
const record = (state,key,value) => [...new Set([...(state[key]||[]),value])];

const observe = {
  title:'在哪里看星星？',
  instruction:'试试在地球上看星星，再到大气层外看看。',
  initial:{mode:'ground',seen:[]},
  render(state){
    const ground=state.mode==='ground';
    return sky(`${ground?atmosphere():''}
      ${sparkle(360,128,ground)}
      ${text(360,34,ground?'地球上仰望星空':'大气层外看星星')}
      ${ground?'<path d="M360 160 Q345 190 365 216 Q380 237 360 267" fill="none" stroke="#fff5b5" stroke-width="3" stroke-dasharray="6 9" opacity=".8"/>':'<path d="M360 160 V267" stroke="#fff5b5" stroke-width="3" stroke-dasharray="6 9" opacity=".8"/>'}
      <g transform="translate(360 273)"><rect x="-49" y="-14" width="98" height="28" rx="14" fill="#eff3ff"/><circle r="9" fill="#405b8d"/><circle r="4" fill="#101936"/></g>
      ${text(360,337,ground?'星光经过大气层':'星光没有经过大气层')}
    `);
  },
  controls:()=>[{id:'ground',label:'站在地球上'},{id:'space',label:'飞到大气层外'}],
  act(state,action){
    if(!['ground','space'].includes(action))return{state,feedback:'选一个观察地点吧！',complete:seenBoth(state,'seen','ground','space')};
    const next={mode:action,seen:record(state,'seen',action)};
    return{state:next,feedback:action==='ground'?'从地面看，星星的亮度好像忽明忽暗。':'在大气层外，星星的亮度通常稳定得多。星星本身并没有在这么快地开关！',complete:seenBoth(next,'seen','ground','space')};
  }
};

const turbulence = {
  title:'给星光设置一道空气关卡',
  instruction:'让空气稳定下来，再让空气流动。看看光经过它时有什么变化。',
  initial:{mode:'still',seen:[]},
  render(state){
    const wobble=state.mode==='rough';
    return sky(`
      ${text(360,35,'光经过不同温度的空气')}
      ${sparkle(128,95,false)}
      <rect x="237" y="67" width="250" height="204" rx="20" fill="#627ca5" opacity=".3" stroke="#99c9e9" stroke-width="2"/>
      ${(wobble?['M255 81 Q320 114 297 170 T300 250','M346 81 Q407 116 365 168 T368 250','M430 81 Q385 125 440 165 T428 250']:['M295 81 V250','M362 81 V250','M430 81 V250']).map((d,i)=>`<path d="${d}" stroke="${i%2?'#a9ddf7':'#ffc896'}" stroke-width="28" opacity=".24" fill="none"/>`).join('')}
      <path d="${wobble?'M148 95 L257 122 L318 152 L385 135 L478 199 L580 218':'M148 95 L580 218'}" stroke="#fff5b5" stroke-width="4" stroke-linecap="round" fill="none">
        ${wobble?'<animate attributeName="d" values="M148 95 L257 122 L318 152 L385 135 L478 199 L580 218;M148 95 L257 122 L318 92 L385 167 L478 151 L580 180;M148 95 L257 122 L318 152 L385 135 L478 199 L580 218" dur="2.3s" repeatCount="indefinite"/>':''}
      </path>
      <path d="M551 218 Q580 189 609 218 Q580 247 551 218Z" fill="#eff3ff"/><circle cx="580" cy="218" r="10" fill="#4b6290"/><circle cx="580" cy="218" r="5" fill="#131c37"/>
      ${text(362,292,wobble?'冷热空气流动，光线轻微改变方向':'空气稳定，光线比较稳定')}
      ${text(360,326,'示意图：变化被放大了','font-size="13" opacity=".7"')}
    `);
  },
  controls:()=>[{id:'still',label:'平静空气'},{id:'rough',label:'扰动空气'}],
  act(state,action){
    if(!['still','rough'].includes(action))return{state,feedback:'试试让空气变得平静或扰动。',complete:seenBoth(state,'seen','still','rough')};
    const next={mode:action,seen:record(state,'seen',action)};
    return{state:next,feedback:action==='still'?'空气的温度和密度比较稳定，光线也比较稳定。':'冷热空气不断混合，光的折射方向跟着改变，到眼睛里的光量也会变化。',complete:seenBoth(next,'seen','still','rough')};
  },
  clue:'线索一：流动的空气改变星光的传播方向。'
};

const comparison = {
  title:'星星和行星，谁更爱眨眼？',
  instruction:'切换观测目标，比较遥远的恒星和较近的行星。',
  initial:{mode:'star',seen:[]},
  render(state){
    const point=state.mode==='star';
    const rays=point?'<path d="M360 131 Q341 177 363 220 Q372 255 360 269" stroke="#fff2b2" stroke-width="4" fill="none"><animate attributeName="opacity" values="1;.3;1" dur="1.5s" repeatCount="indefinite"/></path>':[-29,-14,0,14,29].map((n,i)=>`<path d="M${360+n} 131 Q${340+n} 177 ${360+n} 219 L360 269" stroke="#fff2b2" stroke-width="2.7" fill="none"><animate attributeName="opacity" values=".3;1;.3" dur="1.7s" begin="${i*.31}s" repeatCount="indefinite"/></path>`).join('');
    return sky(`${text(360,35,point?'恒星：看起来几乎是一个光点':'行星：看起来有一个小圆面')}
      ${point?sparkle(360,99,true):'<circle cx="360" cy="99" r="33" fill="#e9c779"/><path d="M330 90 Q360 82 390 90 M329 104 Q360 112 391 104" fill="none" stroke="#d4a854" stroke-width="8" opacity=".7"/>'}
      <rect x="125" y="153" width="470" height="73" rx="18" fill="#7189bd" opacity=".28"/>
      <path d="M140 181 Q200 160 260 181 T380 181 T500 181 T580 181" stroke="#8cdbec" stroke-width="3" opacity=".8" fill="none"/>
      <path d="M140 200 Q200 221 260 200 T380 200 T500 200 T580 200" stroke="#8cdbec" stroke-width="3" opacity=".6" fill="none"/>
      ${rays}
      <path d="M322 271 Q360 239 398 271 Q360 303 322 271Z" fill="#eff3ff"/><circle cx="360" cy="271" r="10" fill="#416194"/>
      ${text(360,325,point?'单个光点的变化很明显':'多个光点的变化互相平均')}
      ${text(360,346,'大小比例为示意','font-size="13" opacity=".65"')}
    `);
  },
  controls:()=>[{id:'star',label:'观察恒星 ⭐'},{id:'planet',label:'观察行星 🪐'}],
  act(state,action){
    if(!['star','planet'].includes(action))return{state,feedback:'选一种天体看一看。',complete:seenBoth(state,'seen','star','planet')};
    const next={mode:action,seen:record(state,'seen',action)};
    return{state:next,feedback:action==='star'?'恒星特别远，在我们的眼里几乎只是一个光点，所以光线的变化更容易看出来。':'行星较近，看上去有小小的圆面。圆面不同位置的光量变化会互相平均，所以通常比恒星闪得少。',complete:seenBoth(next,'seen','star','planet')};
  },
  clue:'线索二：遥远的恒星近似光点，更容易出现明显闪烁。'
};

export const lesson = {
  id:'stars', title:'星星为什么一闪一闪？', icon:'🌟',
  description:'走出大气层，看见星光的秘密。',
  intro:'夜空里的星星好像在眨眼。它们真的在变亮、变暗吗？我们来做三个观察，把答案找出来！',
  hypotheses:['星星自己在不停开关','星光经过流动的大气层','星星太远，眼睛眨动了'],
  observe, experiments:[turbulence,comparison],
  summary:'星星发出的光，经过地球上不断流动、温度和密度不同的空气时，会发生细小的折射变化。到达眼睛的光量不断变化，我们就看见星星一闪一闪。行星看起来是小圆面，很多光点的变化能互相平均，所以通常没有恒星闪得明显。太空里没有地球大气层，星光通常稳定得多。',
  quiz:{question:'假如我们飞到地球大气层外，星星通常会怎样？',options:['闪得更厉害','亮度稳定得多','会全部消失'],correct:1,explanation:'答对了！大气层是造成星光快速闪烁的主要原因。'}
};
