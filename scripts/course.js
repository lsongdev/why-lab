// A tiny cursor for the common sequence, not a general-purpose game engine.
// Each experiment owns its state, drawing, and transition function.
export function createCourse(lesson) {
 const steps=[{kind:'experiment',label:'观察',scene:lesson.observe},{kind:'guess',label:'猜想'},
  ...lesson.experiments.map((scene,i)=>({kind:'experiment',label:'线索 '+(i+1),scene})),
  {kind:'quiz',label:'小挑战'},{kind:'summary',label:'发现'}];
 let index=0,state=structuredClone(steps[0].scene.initial),ready=false,feedback='',guess=-1,answer=-1,clues=[];
 const current=()=>steps[index];
 const snapshot=()=>({lesson,steps,index,kind:current().kind,scene:current().scene,state,ready,feedback,guess,answer,clues:[...clues]});
 function select(action){
  const step=current();
  if(step.kind==='experiment'){
   if(!step.scene.controls(state).some(c=>c.id===action))return snapshot();
   const result=step.scene.act(state,action);
   state=result.state;feedback=result.feedback;ready=ready||Boolean(result.complete);
  }else if(step.kind==='guess'){
   const i=Number(action);
   if(!Number.isInteger(i)||i<0||i>=lesson.hypotheses.length)return snapshot();
   guess=i;ready=true;feedback='好猜想！不必急着判断对错，我们用实验找线索。';
  }else if(step.kind==='quiz'){
   const i=Number(action);
   if(!Number.isInteger(i)||i<0||i>=lesson.quiz.options.length)return snapshot();
   answer=i;ready=i===lesson.quiz.correct;
   feedback=ready?'太棒了！'+lesson.quiz.explanation:'这个想法值得再看看。回想刚才的实验，再试一次吧。';
  }return snapshot();
 }
 function next(){
  if(!ready||index===steps.length-1)return snapshot();
  const step=current();if(step.scene?.clue)clues.push(step.scene.clue);
  index++;state=current().scene?structuredClone(current().scene.initial):null;ready=false;feedback='';answer=-1;return snapshot();
 }
 return {snapshot,select,next};
}
