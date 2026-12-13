(() => {
  'use strict';
  const { t, name: displayName, translateTree } = window.AlpsLanguage;
  const $ = id => document.getElementById(id);
  const key = 'alps-world-challenges-v1';
  const paths = {
    compass:'<circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5z"/>',
    mountain:'<path d="m2 20 8-15 4 7 3-5 5 13H2Z"/>',
    globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
    trophy:'<path d="M8 3h8v8a4 4 0 0 1-8 0V3ZM8 5H4v3a4 4 0 0 0 4 4m8-7h4v3a4 4 0 0 1-4 4M12 15v5m-5 1h10"/>',
    flame:'<path d="M12 22c-4 0-7-3-7-7 0-3 2-5 3-6 0 3 2 4 3 4-1-5 2-8 4-11 0 4 3 6 4 9 3 6-1 11-7 11Z"/>',
    target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    zap:'<path d="m13 2-9 12h7l-1 8 10-12h-7z"/>',
    lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    check:'<path d="m5 12 4 4L19 6"/>',
    review:'<path d="M3 12a9 9 0 1 1 3 7M3 5v7h7"/>',
  };
  const icon = name => `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
  const escape = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const duration = seconds => `${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`;
  function shuffled(names, previous = []) {
    const result = [...new Set(names)];
    for (let i = result.length-1; i>0; i--) {
      const j = Math.floor(Math.random()*(i+1));
      [result[i],result[j]] = [result[j],result[i]];
    }
    // Ensure a different opening question on every retry of the same level.
    if (result.length>1 && result[0]===previous[0]) [result[0],result[1]]=[result[1],result[0]];
    return result;
  }
  function create(api) {
    const names = [...new Set(api.names)];
    const levels = [
      {id:'20',count:20,title:'Explorer',icon:'compass',color:'green',difficulty:'Beginner'},
      {id:'40',count:40,title:'Adventurer',icon:'mountain',color:'blue',difficulty:'Intermediate'},
      {id:'100',count:100,title:'Geographer',icon:'globe',color:'violet',difficulty:'Advanced'},
      {id:'world',count:names.length,title:'World Master',icon:'trophy',color:'gold',difficulty:'Expert'},
    ];
    const continents = [...new Set(names.map(api.continent))].filter(Boolean).sort();
    const badges = [
      ...levels.map(l=>({...l,description:t("Complete the {0}-country challenge.",l.count)})),
      {id:'fire',title:'On Fire',icon:'flame',color:'orange',description:'Get 10 correct in a row in one challenge.'},
      {id:'perfect',title:'Perfectionist',icon:'target',color:'blue',description:'Finish a challenge without mistakes.'},
      {id:'continent',title:'Continental Master',icon:'globe',color:'violet',description:'Answer every country in any continent correctly at least once.'},
      {id:'speed',title:'Speed Geographer',icon:'zap',color:'gold',description:'Complete 20 countries within 60 seconds.'},
    ];
    const defaults = {attempts:0,correct:0,bestStreak:0,runs:0,completed:0,known:{},mistakes:{},badges:{},records:{},previous:{},sound:true};
    let data = {...defaults};
    try { data = {...defaults,...JSON.parse(localStorage.getItem(key)||'{}')}; } catch { /* storage optional */ }
    let run = null, summary = null, timer = null, audio = null, previousContinent = 'all';
    const hub = $('challengeHub');
    function save() { try { localStorage.setItem(key,JSON.stringify(data)); } catch { /* storage optional */ } }
    function syncSound() {
      document.querySelectorAll('[data-sound-toggle]').forEach(b=>{b.textContent=t(data.sound?'Sound on':'Sound off');b.setAttribute('aria-pressed',String(data.sound));});
    }
    function play(kind) {
      if (!data.sound) return;
      try {
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (!Audio) return;
        audio ||= new Audio();
        if (audio.state==='suspended') audio.resume().catch(()=>{});
        const tones = {correct:[523.25,783.99],wrong:[329.63,261.63],streak:[523.25,659.25,783.99],victory:[523.25,659.25,783.99,1046.5],badge:[659.25,783.99,1046.5]}[kind];
        tones.forEach((frequency,i)=>{
          const start=audio.currentTime+i*.085, osc=audio.createOscillator(), gain=audio.createGain();
          osc.type='sine';osc.frequency.value=frequency;
          gain.gain.setValueAtTime(.001,start);gain.gain.exponentialRampToValueAtTime(.12,start+.02);gain.gain.exponentialRampToValueAtTime(.001,start+.16);
          osc.connect(gain);gain.connect(audio.destination);osc.start(start);osc.stop(start+.17);
        });
      } catch { /* sound optional */ }
    }
    function award(id) { if(data.badges[id]) return false;data.badges[id]=new Date().toISOString();return true; }
    function record(name,correct,streak) {
      if(!names.includes(name)) return false;
      data.attempts++;
      if(correct){data.correct++;data.known[name]=true;delete data.mistakes[name];}
      else data.mistakes[name]=(data.mistakes[name]||0)+1;
      data.bestStreak=Math.max(data.bestStreak,streak);
      const earned=continents.some(c=>names.filter(n=>api.continent(n)===c).every(n=>data.known[n]))&&award('continent');
      save();return earned;
    }
    function recordPractice(name,correct,streak){const earned=record(name,correct,streak);play(earned?'badge':correct?(streak>0&&streak%5===0?'streak':'correct'):'wrong');}
    const badgeArtwork = {
      '20':'explorer', '40':'adventurer', '100':'geographer', world:'world-master',
      fire:'on-fire', perfect:'perfectionist', continent:'continental-master', speed:'speed-geographer',
    };
    const mark=b=>{
      const artwork=badgeArtwork[b.id];
      return artwork
        ? `<span class="achievement-mark has-artwork"><img src="assets/badges/${artwork}.png" alt="" width="320" height="320" draggable="false"></span>`
        : `<span class="achievement-mark tone-${b.color}">${icon(b.icon)}</span>`;
    };
    const heading=(title,description,extra='')=>`<div class="feature-heading"><div><h1>${title}</h1><p>${description}</p></div>${extra}</div>`;
    const soundButton='<button type="button" class="secondary-button sound-toggle" data-sound-toggle aria-pressed="true">Sound on</button>';
    function render(mode){
      if(mode==='challenges'){
        if(summary){renderSummary();return;}
        hub.innerHTML=heading('Country challenges','Find randomly selected countries. Three mistakes end a challenge. Complete each level to earn its badge.',soundButton)+
          `<div class="challenge-grid">${levels.map(l=>`<article class="feature-card level-card">${mark(l)}<span class="difficulty">${l.difficulty}</span><h2>${l.title}</h2><strong class="level-count">${t("{0} countries",l.count)}</strong><p>${data.badges[l.id]?'Badge earned · Play again anytime':'Complete the challenge to unlock this badge.'}</p><button class="primary-button" data-start="${l.id}" type="button">${data.badges[l.id]?'Play again':'Start challenge'}</button></article>`).join('')}</div>`+
          `<article class="feature-card review-card">${mark({icon:'review',color:'orange'})}<div><h2>Review mistakes</h2><p>${t("{0} countries to review. No lives limit.",Object.keys(data.mistakes).length)}</p></div><button class="secondary-button" data-start="review" type="button" ${Object.keys(data.mistakes).length?'':'disabled'}>Review now</button></article>`;
      }else if(mode==='badges'){
        hub.innerHTML=heading('Your badges',t("{0} / {1} achievements earned.",Object.keys(data.badges).length,badges.length))+`<div class="challenge-grid">${badges.map(b=>`<article class="feature-card badge-card ${data.badges[b.id]?'earned':'locked'}">${mark(b)}<h2>${b.title}</h2><p>${b.description}</p><span class="badge-status">${icon(data.badges[b.id]?'check':'lock')}${data.badges[b.id]?'Unlocked':'Locked'}</span></article>`).join('')}</div>`;
      }else if(mode==='statistics'){
        const practice=api.practiceStats(), known=names.filter(n=>data.known[n]).length;
        const stats=[['Countries answered correctly',`${known} / ${names.length}`],['Accuracy (new sessions)',data.attempts?`${Math.round(data.correct/data.attempts*100)}%`:'—'],['Longest streak',Math.max(data.bestStreak,practice.bestStreak)],['Badges earned',`${Object.keys(data.badges).length} / ${badges.length}`],['Challenges completed',`${data.completed} / ${data.runs}`],['Countries to review',Object.keys(data.mistakes).length]];
        hub.innerHTML=heading('Your statistics','Progress is saved on this browser. Country-level tracking starts with this version.')+`<div class="stats-grid">${stats.map(([l,v])=>`<article class="feature-card stat-card"><span>${l}</span><strong>${v}</strong></article>`).join('')}</div><div class="feature-card continent-progress"><h2>Continent progress</h2>${continents.map(c=>{const pool=names.filter(n=>api.continent(n)===c),count=pool.filter(n=>data.known[n]).length;return `<div class="continent-stat"><span>${escape(c)}</span><span>${count} / ${pool.length}</span><progress value="${count}" max="${pool.length}" aria-label="${escape(t("{0} progress",t(c)))}"></progress></div>`;}).join('')}</div><div class="feature-card records-card"><h2>Personal bests</h2>${levels.map(l=>{const r=data.records[l.id];return `<div class="record-row"><span>${l.title}</span><strong>${r?`${t("{0} / {1} correct",r.bestCorrect,l.count)}${r.bestTime==null?'':` · ${t("{0} best completion",duration(r.bestTime))}`}`:'Not played yet'}</strong></div>`;}).join('')}</div>`;
      }
      translateTree(hub);
      syncSound();
    }
    function start(id){
      const level=levels.find(l=>l.id===id),review=id==='review';
      if(!level&&!review)return;
      const pool=review?names.filter(n=>data.mistakes[n]):names;
      if(!pool.length)return;
      const queue=shuffled(pool,data.previous[id]).slice(0,review?pool.length:level.count);
      data.previous[id]=queue;if(!review)data.runs++;save();summary=null;
      previousContinent=api.currentContinent();
      run={id,title:review?'Review mistakes':level.title,review,queue,index:0,correct:0,streak:0,bestStreak:0,lives:3,mistakes:[],started:Date.now(),locked:false,finished:false,earned:[]};
      api.enter();$('modeKicker').textContent=t(run.title);
      $('panelDescription').textContent=t(review?'Review countries you missed. No lives limit.':'Find each country on the map. Three mistakes end the challenge.');
      timer=setInterval(updateTimer,1000);showQuestion();
    }
    function updateTimer(){if(run&&!run.finished)$('challengeTimer').textContent=duration(Math.floor((Date.now()-run.started)/1000));}
    function updateRun(){
      const answered=run.index+Number(run.locked);
      $('challengeProgress').max=run.queue.length;$('challengeProgress').value=answered;
      $('challengeProgressText').textContent=`${answered} / ${run.queue.length}`;
      $('challengeCorrect').textContent=run.correct;$('challengeStreak').textContent=run.streak;
      $('challengeLives').textContent=run.review?'∞':`${'♥'.repeat(run.lives)}${'♡'.repeat(3-run.lives)}`;
      $('challengeLives').setAttribute('aria-label',run.review?t('Unlimited lives'):t('{0} lives left',run.lives));updateTimer();
    }
    function showQuestion(){api.clear();run.locked=false;$('challengeTarget').textContent=displayName(run.queue[run.index]);$('challengeFeedback').textContent=t('Select its location on the map.');$('challengeFeedback').className='';$('challengeNext').hidden=true;updateRun();syncSound();}
    function answer(name){
      if(!run||run.locked||run.finished)return;
      const target=run.queue[run.index],correct=name===target;run.locked=true;
      if(correct){run.correct++;run.streak++;run.bestStreak=Math.max(run.bestStreak,run.streak);api.mark(target,'is-correct');}
      else{run.streak=0;if(!run.review)run.lives--;run.mistakes.push(target);api.mark(name,'is-incorrect');api.mark(target,'is-selected');}
      const continent=record(target,correct,run.streak);if(continent)run.earned.push('continent');
      const fire=!run.review&&run.streak>=10&&award('fire');if(fire)run.earned.push('fire');
      $('challengeFeedback').textContent=correct?t('Correct! This is {0}.',displayName(target)):t('That was {0}. {1} is highlighted. {2}',displayName(name),displayName(target),run.review?t('Keep practicing.'):t(run.lives===1?'{0} life left':'{0} lives left',run.lives));
      $('challengeFeedback').className=correct?'feedback-correct':'feedback-wrong';api.facts(target);updateRun();
      const finished=run.index+1===run.queue.length||(!run.review&&run.lives===0);if(finished)finish();
      play(finished&&run.success&&!run.review?'victory':fire||continent?'badge':correct?(run.streak%5===0?'streak':'correct'):'wrong');
      $('challengeNext').textContent=t(finished?'See results':'Next country');$('challengeNext').hidden=false;save();
    }
    function finish(){
      clearInterval(timer);timer=null;run.finished=true;run.seconds=Math.floor((Date.now()-run.started)/1000);
      run.success=run.index+1===run.queue.length&&(run.review||run.lives>0);
      if(!run.review){const r=data.records[run.id]||={bestCorrect:0,bestTime:null};r.bestCorrect=Math.max(r.bestCorrect,run.correct);
        if(run.success){data.completed++;r.bestTime=r.bestTime==null?run.seconds:Math.min(r.bestTime,run.seconds);if(award(run.id))run.earned.push(run.id);if(!run.mistakes.length&&award('perfect'))run.earned.push('perfect');if(run.id==='20'&&Date.now()-run.started<=60000&&award('speed'))run.earned.push('speed');}}
      save();
    }
    function next(){if(!run?.locked)return;if(run.finished){summary=run;run=null;api.exit();return;}run.index++;showQuestion();}
    function renderSummary(){
      const r=summary,answered=r.index+1,title=r.review?'Review complete':r.success?'Challenge completed!':'Challenge ended';
      hub.innerHTML=heading(title,escape(t("{0} · {1} / {2} countries answered",t(r.title),answered,r.queue.length)))+`<article class="feature-card summary-card">${mark({icon:r.success?'trophy':'review',color:r.success?'gold':'orange'})}<div class="stats-grid summary-stats">${[['Correct',`${r.correct} / ${answered}`],['Accuracy',`${Math.round(r.correct/answered*100)}%`],['Best streak',r.bestStreak],['Time',duration(r.seconds)]].map(([l,v])=>`<div><span>${l}</span><strong>${v}</strong></div>`).join('')}</div>${r.earned.length?`<h2>New badges unlocked</h2><div class="earned-row">${r.earned.map(id=>{const b=badges.find(b=>b.id===id);return `<span>${mark(b)}${t(b.title)}</span>`;}).join('')}</div>`:''}${r.mistakes.length?`<h2>Countries to remember</h2><p>${r.mistakes.map(n=>escape(displayName(n))).join(' · ')}</p>`:''}<div class="summary-actions"><button class="primary-button" data-start="${r.id}" type="button" ${r.review&&!Object.keys(data.mistakes).length?'disabled':''}>Try again</button><button class="secondary-button" data-back type="button">All challenges</button>${Object.keys(data.mistakes).length?'<button class="secondary-button" data-start="review" type="button">Review mistakes</button>':''}</div></article>`;
      translateTree(hub);
    }
    function leave(){
      if(!run)return true;
      if(!run.finished&&!window.confirm(t('Leave this challenge? The attempt will end, but answers and earned badges are saved.')))return false;
      clearInterval(timer);timer=null;
      if(run.finished)summary=run;
      else if(!run.review){const r=data.records[run.id]||={bestCorrect:0,bestTime:null};r.bestCorrect=Math.max(r.bestCorrect,run.correct);save();}
      run=null;api.restoreContinent(previousContinent);return true;
    }
    hub.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if(b.dataset.start)start(b.dataset.start);if(b.hasAttribute('data-back')){summary=null;render('challenges');}});
    document.addEventListener('click',e=>{if(!e.target.closest('[data-sound-toggle]'))return;data.sound=!data.sound;save();syncSound();});
    $('challengeNext').addEventListener('click',next);$('challengeExit').addEventListener('click',()=>{if(leave())api.exit();});
    return {render,answer,leave,recordPractice,get previousContinent(){return previousContinent;}};
  }
  window.AlpsChallenges={create};
})();
