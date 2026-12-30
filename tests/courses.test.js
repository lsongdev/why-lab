import test from 'node:test';
import assert from 'node:assert/strict';
import {createCourse} from '../scripts/course.js';
import {createNarrator} from '../scripts/narrator.js';
import {lesson as fan} from '../lessons/fan.js';
import {lesson as bike} from '../lessons/bike.js';
import {lesson as earth} from '../lessons/earth.js';
import {lesson as cooling} from '../lessons/cooling.js';
import {lesson as heating} from '../lessons/heating.js';
import {lesson as stars} from '../lessons/stars.js';

function pathToComplete(scene,initial){
 const queue=[{state:initial,path:[]}],seen=new Set();
 while(queue.length&&seen.size<8000){
  const {state,path}=queue.shift(),key=JSON.stringify(state);
  if(seen.has(key))continue;seen.add(key);
  const html=scene.render(state);assert.match(html,/<svg/);
  for(const action of scene.controls(state)){
   assert.equal(typeof action.id,'string');assert.equal(typeof action.label,'string');
   const result=scene.act(structuredClone(state),action.id);
   assert.equal(typeof result.complete,'boolean');assert.equal(typeof result.feedback,'string');
   const next=[...path,action.id];
   if(result.complete)return next;
   if(path.length<16)queue.push({state:result.state,path:next});
  }
 }
 throw Error('No completion path for '+scene.title);
}
for(const lesson of [fan,bike,earth,cooling,heating,stars]){
 test(lesson.title+'完整课程及线索路径',()=>{
  const course=createCourse(lesson);
  assert.equal(course.snapshot().index,0);assert.equal(course.next().index,0);
  for(let step=0;step<5;step++){
   const v=course.snapshot();assert.equal(v.index,step);
   if(v.kind==='experiment'){
    const path=pathToComplete(v.scene,v.state);
    for(const action of path)course.select(action);
    assert.ok(course.snapshot().ready);
   }else if(v.kind==='guess'){
    course.select('0');assert.equal(course.snapshot().guess,0);
   }else if(v.kind==='quiz'){
    course.select(String((lesson.quiz.correct+1)%lesson.quiz.options.length));assert.equal(course.snapshot().ready,false);
    course.select(String(lesson.quiz.correct));assert.ok(course.snapshot().ready);
   }
   course.next();
  }
  assert.equal(course.snapshot().kind,'summary');assert.equal(course.snapshot().clues.length,2);
  assert.equal(course.next().kind,'summary');
 });
}
test('local speech only and explicit opt in',()=>{
 let spoken=0,stopped=0;
 class Utterance{constructor(text){this.text=text}}
 const speech={getVoices:()=>[{lang:'zh-CN',localService:false},{lang:'zh-CN',localService:true}],speak:u=>{spoken++;assert.ok(u.voice.localService)},cancel:()=>stopped++};
 const narrator=createNarrator({speech,Utterance});assert.equal(narrator.speak('你好'),false);
 narrator.enabled=true;assert.equal(narrator.speak('你好'),true);narrator.enabled=false;assert.equal(spoken,1);assert.ok(stopped>=2);
});

test('fan and motor rotate at their explicit mechanical shaft, not artwork bounds',()=>{
 const observe=fan.observe.render({power:true,seenOn:true,seenOff:false});
 assert.match(observe,/transform="translate\(220 152\)"><g data-rotor="on"><animateTransform[^>]*from="0 0 0" to="360 0 0"/);
 const stage=fan.experiments[1];
 assert.match(stage.render({power:true,direction:-1}),/transform="translate\(360 168\)"><g data-rotor="on"><animateTransform[^>]*from="0 0 0" to="-360 0 0"/);
 assert.doesNotMatch(fan.observe.render({power:false}),/animateTransform/);
});
