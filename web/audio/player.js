import {stationSound} from './station.js';
import {mark} from '../marks.js';
import {saveProgress} from '../progress.js';

// Only construct or resume a real output device from a user gesture.
// Manual simulations stay silent unless explicitly requested by a sound test.
export function soundPlayer(enabled){
 const Context=window.AudioContext||window.webkitAudioContext;
 const key='presort3-muted';
 const button=document.getElementById('audioBtn'),toggle=document.getElementById('pauseAudio');
 let ctx,engine,muted=false,paused=false,speed=0,sink=null;
 try{muted=localStorage.getItem(key)==='1'}catch{}
 function updateButtons(){
  for(const b of [button,toggle]){
   b.innerHTML=mark(muted?'muted':'sound')+(b===toggle?'Sound '+(muted?'off':'on'):'');
   b.title=muted?'Turn sound on':'Mute sound';
   b.setAttribute('aria-label',b.title);
   b.setAttribute('aria-pressed',String(!muted));
   b.disabled=!Context;
  }
 }
 function volume(){
  engine?.volume(!muted&&!paused?1:0);
 }
 function unlock(){
  if(!enabled||muted||!Context)return;
  try{
   if(!ctx){
    ctx=window.presortOpening?.ctx||new Context({latencyHint:'interactive'});
    engine=stationSound(ctx);volume();engine.belt(speed);
   }
   if(ctx.state!=='running')ctx.resume().catch(()=>{});
  }catch{
   muted=true;updateButtons();
  }
 }
 function play(name,data={}){
  if(sink)sink(name,data);
  if(!muted&&!paused)engine?.play(name,data);
 }
 function motion(v){
  if(Math.abs(speed-v)<.016&&(!speed===!v))return;
  speed=v;
  if(sink)sink('belt',{speed:v});
  engine?.belt(v);
 }
 function suspend(on){paused=on;volume()}
 function flip(){
  muted=!muted;
  saveProgress(key,muted?1:0);
  unlock();volume();updateButtons();
  if(!muted)play('on');
 }
 button.onclick=toggle.onclick=flip;
 for(const b of document.querySelectorAll('.openBook,#closeBook,#resFinds')){
  b.addEventListener('click',()=>{unlock();play('page')});
 }
 document.getElementById('index').addEventListener('click',()=>play('pick'));
 document.addEventListener('keydown',e=>{
  if(e.key.toLowerCase()==='m'&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.repeat)flip();
 });
 updateButtons();
 return {play,motion,suspend,unlock,trace:fn=>{sink=fn},state:()=>({muted,paused,speed,device:ctx?.state||'idle'})};
}
