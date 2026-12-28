// Original stereo mix for the browser. No context, decoder or source is
// created until an actual click or key. Each venue loads only its own room.
window.stadium=(()=>{
  let ctx,master,limiter,liveGain,fx,delay,echo,config=[0,0,.18,.04,.7,0],speaker,loadingKit;
  const samples=new Map(), pending=new Map(), active=new Set(), loops={};
  const scores=['menuA','menuB','match','drive','rush','pursuit'];
  let fading;
  const inPlay=id=>id==='rush'||id==='pursuit'||id==='drive';
  const audioFiles = Object.freeze({
    "burst1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/burst1.ogg",
    "cheer1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/cheer1.ogg",
    "compact1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/compact1.ogg",
    "compact2": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/compact2.ogg",
    "cover1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/cover1.ogg",
    "cover2": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/cover2.ogg",
    "cover3": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/cover3.ogg",
    "double1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/double1.ogg",
    "double2": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/double2.ogg",
    "double3": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/double3.ogg",
    "drive": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/drive.ogg",
    "elite1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/elite1.ogg",
    "elite2": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/elite2.ogg",
    "fabric1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/fabric1.ogg",
    "fabric2": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/fabric2.ogg",
    "fabric3": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/fabric3.ogg",
    "field0": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/field0.ogg",
    "field1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/field1.ogg",
    "field2": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/field2.ogg",
    "field3": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/field3.ogg",
    "field4": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/field4.ogg",
    "final1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/final1.ogg",
    "final2": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/final2.ogg",
    "great1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/great1.ogg",
    "great2": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/great2.ogg",
    "great3": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/great3.ogg",
    "half1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/half1.ogg",
    "half2": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/half2.ogg",
    "impact1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/impact1.ogg",
    "impact2": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/impact2.ogg",
    "impact3": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/impact3.ogg",
    "last1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/last1.ogg",
    "left1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/left1.ogg",
    "left2": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/left2.ogg",
    "left3": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/left3.ogg",
    "left4": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/left4.ogg",
    "left5": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/left5.ogg",
    "loading1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/loading1.ogg",
    "loading2": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/loading2.ogg",
    "loading3": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/loading3.ogg",
    "match": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/match.ogg",
    "menuA": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/menuA.ogg",
    "menuB": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/menuB.ogg",
    "metal1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/metal1.ogg",
    "metal2": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/metal2.ogg",
    "middle1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/middle1.ogg",
    "middle2": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/middle2.ogg",
    "middle3": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/middle3.ogg",
    "middle4": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/middle4.ogg",
    "middle5": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/middle5.ogg",
    "moving1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/moving1.ogg",
    "moving2": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/moving2.ogg",
    "moving3": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/moving3.ogg",
    "moving4": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/moving4.ogg",
    "moving5": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/moving5.ogg",
    "nice1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/nice1.ogg",
    "nice2": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/nice2.ogg",
    "nice3": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/nice3.ogg",
    "nice4": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/nice4.ogg",
    "nice5": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/nice5.ogg",
    "out1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/out1.ogg",
    "out2": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/out2.ogg",
    "out3": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/out3.ogg",
    "pour1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/pour1.ogg",
    "precision1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/precision1.ogg",
    "precision2": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/precision2.ogg",
    "pursuit": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/pursuit.ogg",
    "push1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/push1.ogg",
    "push2": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/push2.ogg",
    "push3": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/push3.ogg",
    "push4": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/push4.ogg",
    "push5": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/push5.ogg",
    "rapid1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/rapid1.ogg",
    "rapid2": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/rapid2.ogg",
    "right1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/right1.ogg",
    "right2": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/right2.ogg",
    "right3": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/right3.ogg",
    "right4": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/right4.ogg",
    "right5": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/right5.ogg",
    "rubber1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/rubber1.ogg",
    "rush": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/rush.ogg",
    "shot1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/shot1.ogg",
    "shot2": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/shot2.ogg",
    "slide1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/slide1.ogg",
    "snap1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/snap1.ogg",
    "snap2": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/snap2.ogg",
    "step1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/step1.ogg",
    "step2": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/step2.ogg",
    "step3": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/step3.ogg",
    "stone1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/stone1.ogg",
    "stone2": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/stone2.ogg",
    "stone3": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/stone3.ogg",
    "streak1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/streak1.ogg",
    "streak2": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/streak2.ogg",
    "streak3": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/streak3.ogg",
    "touch1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/touch1.ogg",
    "touch2": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/touch2.ogg",
    "touch3": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/touch3.ogg",
    "touch4": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/touch4.ogg",
    "triple1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/triple1.ogg",
    "triple2": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/triple2.ogg",
    "triple3": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/triple3.ogg",
    "two1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/two1.ogg",
    "two2": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/two2.ogg",
    "whistle1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/whistle1.ogg",
    "whizz1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/whizz1.ogg",
    "whizz2": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/whizz2.ogg",
    "whizz3": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/whizz3.ogg",
    "wood1": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/wood1.ogg",
    "wood2": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/wood2.ogg",
    "wood3": "https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/wood3.ogg"
});
  function obtain(id){
    if(samples.has(id))return Promise.resolve(samples.get(id));
    if(pending.has(id))return pending.get(id);
    if(!Object.prototype.hasOwnProperty.call(audioFiles,id)){
      console.error('Unknown audio file',id);return Promise.resolve(null);
    }
    const work=fetch(audioFiles[id]).then(r=>{
      if(!r.ok)throw Error('Missing sound '+id);
      return r.arrayBuffer();
    }).then(bytes=>ctx.decodeAudioData(bytes)).then(clip=>{
      if((!id.startsWith('field')||id==='field'+config[0]) && (!inPlay(id)||loops.score?.id===id))samples.set(id,clip);
      return clip;
    }).catch(e=>{console.error('Audio decode',id,e);return null}).finally(()=>pending.delete(id));
    pending.set(id,work);return work;
  }
  async function unlock(e){
    if(!e.isTrusted)return;
    if(ctx){if(ctx.state==='suspended')await ctx.resume();return}
    ctx=new AudioContext({latencyHint:'interactive'});
    master=ctx.createGain();limiter=ctx.createDynamicsCompressor();
    limiter.threshold.value=-9;limiter.knee.value=6;limiter.ratio.value=6;
    limiter.attack.value=.003;limiter.release.value=.17;
    fx=ctx.createGain();fx.connect(limiter);limiter.connect(master);master.connect(ctx.destination);
    liveGain=ctx.createGain();liveGain.connect(limiter);
    delay=ctx.createDelay(.3);delay.delayTime.value=.086;
    echo=ctx.createGain();echo.gain.value=0;
    fx.connect(delay);delay.connect(echo);echo.connect(limiter);
    await ctx.resume();scene(...config);
    // Navigation never fetches a gameplay sample, including Snap1.
    await Promise.all(['touch1','touch2','touch3','touch4'].map(obtain));
    console.log('PB UI READY',ctx.state);
    if(config[5])loadKit();
  }
  function loadKit(){
    if(!loadingKit)loadingKit=(async()=>{
      try{
        const ids=await (await fetch("https://cdn.jsdelivr.net/gh/typeschool66464646213/1@main/StreamingAssets/Audio/clips.json")).json();
        let cursor=0;
        await Promise.all(Array.from({length:5},async()=>{while(cursor<ids.length)await obtain(ids[cursor++])}));
        console.log('PB MIX READY',ctx.state,ids.filter(id=>samples.has(id)).length);
      }catch(e){loadingKit=null;console.error('Audio library',e)}
    })();
  }
  document.addEventListener('pointerdown',unlock,true);
  document.addEventListener('keydown',unlock,true);
  const level=(node,v,t=.035)=>node.gain.setTargetAtTime(v,ctx.currentTime,t);
  function hold(node){
    const p=node.gain,now=ctx.currentTime;
    if(p.cancelAndHoldAtTime)p.cancelAndHoldAtTime(now);
    else {const v=p.value;p.cancelScheduledValues(now);p.setValueAtTime(v,now)}
  }
  function stopLoop(slot,fade){
    if(!slot?.node||slot.stopped)return;
    slot.stopped=true;
    if(fade){
      const current=slot.gain.gain.value;
      slot.gain.gain.cancelScheduledValues(ctx.currentTime);
      slot.gain.gain.setValueAtTime(current,ctx.currentTime);
      slot.gain.gain.linearRampToValueAtTime(0,ctx.currentTime+1.85);
      slot.node.stop(ctx.currentTime+1.9);
    }else{
      hold(slot.gain);
      level(slot.gain,0,.071);
      slot.node.stop(ctx.currentTime+.49);
    }
  }
  async function loop(bus,id,volume,offset=0){
    const previous=loops[bus];
    if(previous&&previous.id===id && !previous.failed){
      if(previous.volume!==volume&&previous.gain){
        hold(previous.gain);
        level(previous.gain,volume,.09);
      }
      previous.volume=volume;return
    }
    // A pause, mute or rematch can interrupt an in-progress music transition.
    if(bus==='score' && fading){
      hold(fading.gain);
      level(fading.gain,0,.042);
      fading=null;
    }
    const old=previous?.node?previous:previous?.outgoing;
    const cross=bus==='score'&&inPlay(old?.id)&&inPlay(id);
    if(!cross)stopLoop(old,false);
    const slot=loops[bus]={id,volume,outgoing:cross?old:null};
    if(!id)return;
    const data=await obtain(id);
    if(loops[bus]!==slot)return;
    if(!data){slot.failed=true;return}
    const node=slot.node=ctx.createBufferSource(),gain=slot.gain=ctx.createGain();
    node.buffer=data;node.loop=true;
    if(cross){stopLoop(old,true);fading=old}
    slot.outgoing=null;
    gain.gain.value=0;// Soften the guitar edge on small speakers while keeping percussion present.
    // Match music and field recordings bypass the menu EQ.
    if(bus==='score'&&id.startsWith('menu')){
      const warmth=ctx.createBiquadFilter(),edge=ctx.createBiquadFilter();
      warmth.type='lowshelf';warmth.frequency.value=165;warmth.gain.value=id==='menuA'?1.6:.7;
      edge.type='peaking';edge.frequency.value=3370;edge.Q.value=.81;edge.gain.value=id==='menuA'?-1.8:-1.25;
      node.connect(warmth).connect(edge).connect(gain);
      node.onended=()=>{node.disconnect();warmth.disconnect();edge.disconnect();gain.disconnect()};
    }else{
      node.connect(gain);
      node.onended=()=>{if(fading===slot)fading=null;node.disconnect();gain.disconnect()};
    }
    gain.connect(inPlay(id)?liveGain:limiter);
    node.start(0,inPlay(id)?Math.max(0,offset)%data.duration:0);
    if(cross){
      gain.gain.setValueAtTime(0,ctx.currentTime);
      gain.gain.linearRampToValueAtTime(slot.volume,ctx.currentTime+1.85);
    }else level(gain,slot.volume,bus==="score"?.126:.085);
  }
  function scene(field,track,music,room,volume,live=0,offset=0){
    config=[field,track,music,room,volume,live,offset];
    if(!ctx)return;
    level(master,volume);
    if(live){loadKit();level(echo,field===2?.16:field===3?.045:0)}
    else {echo.gain.cancelScheduledValues(ctx.currentTime);echo.gain.value=0}
    for(const id of samples.keys())if(id.startsWith('field')&&id!=='field'+field)samples.delete(id);
    loop('venue','field'+field,room);
    const score=music>0&&(!live||volume>0)?(live?(inPlay(scores[track])?scores[track]:'drive'):scores[track]):null;
    for(const key of samples.keys())if(inPlay(key)&&key!==score)samples.delete(key);
    loop('score',score,music,offset);
    if(!live){
      for(const a of active)if(a.bus!==3)a.node.stop();
    }
  }
  function play(id,volume,pan,speed,bus){
    if(!ctx||ctx.state!=='running'||!samples.has(id))return;
    if(bus===3 ? (config[5]||!/^touch[1-4]$/.test(id)) : !config[5])return;
    if(bus===2&&speaker)return;
    if(bus===0&&active.size>=20)return;
    const node=ctx.createBufferSource(),gain=ctx.createGain(),balance=ctx.createStereoPanner();
    const entry={node,bus};
    if(bus===2){
      speaker=node;
      liveGain.gain.cancelScheduledValues(ctx.currentTime);
      level(liveGain,.55,.028);
    }
    node.buffer=samples.get(id);node.playbackRate.value=speed;
    gain.gain.value=volume;
    balance.pan.value=pan;
    if(id.startsWith('whizz')){
      const end=pan<0?-1:1;
      balance.pan.setValueAtTime(-end*.87,ctx.currentTime);
      balance.pan.linearRampToValueAtTime(end*.87,ctx.currentTime+.26);
    }
    node.connect(gain);gain.connect(balance);balance.connect(bus>=2?limiter:fx);
    node.onended=()=>{active.delete(entry);if(speaker===node){speaker=null;level(liveGain,1,.18)}node.disconnect();balance.disconnect();gain.disconnect()};
    active.add(entry);node.start();
  }
  return {scene,play};
})();
