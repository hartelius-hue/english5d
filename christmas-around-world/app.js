(function ChristmasWorld(){
'use strict';
const data=window.CHRISTMAS_WORLD_DATA;
const main=document.getElementById('main'),toast=document.getElementById('toast');
if(!data||!Array.isArray(data.countries)||data.countries.length!==5){if(main)main.textContent='The Christmas readings could not be loaded. Please reload the page.';return;}
const h=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key='english5d-christmas-world-v1';
let progress={completed:{},compare:false};
try{const p=JSON.parse(localStorage.getItem(key)||'{}');if(p&&typeof p==='object'){progress.completed=p.completed&&typeof p.completed==='object'?p.completed:{};progress.compare=p.compare===true;}}catch(e){}
const names=['Starter','Explorer','Challenge'],wordMinimum=[25,35,45];
let route='home',country=null,level=1,state=null,compareState=null,toastTimer=null,voiceReading=false;
const get=id=>data.countries.find(x=>x.id===id)||null;
const completed=(id,l)=>!!progress.completed[id+'-'+l];
const totalDone=()=>data.countries.reduce((n,c)=>n+[1,2,3].filter(l=>completed(c.id,l)).length,0);
function save(){try{localStorage.setItem(key,JSON.stringify(progress));}catch(e){announce('Progress could not be saved in this browser. You can still practise.');}}
function announce(msg){if(!toast)return;toast.hidden=false;toast.textContent=String(msg);clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.hidden=true,3200);}
function button(label,action,cl='btn',attrs=''){return '<button type="button" class="'+cl+'" data-action="'+action+'" '+attrs+'>'+label+'</button>';}
function niceName(id){return get(id)?.name||'';}
function escapeVoice(){try{window.speechSynthesis?.cancel();}catch(e){}voiceReading=false;}
function voices(){try{return window.speechSynthesis?.getVoices?.()||[];}catch(e){return[];}}
function narrate(text,lang='en-GB',slow=false){if(!window.speechSynthesis||typeof window.SpeechSynthesisUtterance!=='function'){announce('Audio reading is not available in this browser. Read aloud with a partner instead.');return;}
 escapeVoice();
 const speech=new window.SpeechSynthesisUtterance(String(text));speech.lang=lang;speech.rate=slow?.73:.89;speech.pitch=1.02;
 const list=voices();speech.voice=list.find(x=>x.lang.toLowerCase()===lang.toLowerCase())||list.find(x=>x.lang.toLowerCase().startsWith('en-'))||null;
 speech.onstart=()=>{voiceReading=true;setAudioStatus('🔊 The story is playing…');};
 speech.onend=()=>{voiceReading=false;setAudioStatus('✅ Story narration finished.');};
 speech.onerror=()=>{voiceReading=false;setAudioStatus('🔇 The browser could not finish reading. You can read the story aloud yourself.');};
 try{window.speechSynthesis.speak(speech);}catch(e){announce('This browser could not play the reading.');}}
function setAudioStatus(s){const el=document.getElementById('audio-status');if(el)el.textContent=s;}
function currentText(){if(!country)return'';return level===1?country.short:level===2?country.long:country.long+'\n\n'+country.extension;}
function saveRoute(hash){if(location.hash==='#'+hash)routeFromHash();else location.hash='#'+hash;}
function newCountryState(){return{stage:'read',question:0,correct:false,answer:null,feedback:'',response:'',checks:[false,false],wasPlayed:false};}
function newCompareState(){return{index:0,feedback:'',correct:false,selected:[],draft:'',checks:[false,false],stage:'match'};}
function routeFromHash(){
 const parts=decodeURIComponent((location.hash||'#home').replace(/^#/,'')).split('/');
 const prevKey=route+'/'+(country?.id||'')+'/'+level;
 escapeVoice();
 const next=parts[0]||'home';
 if(next==='country'){
  const c=get(parts[1]);if(!c){route='home';country=null;state=null;}else{
    const lv=Number(parts[2]);const nextLevel=[1,2,3].includes(lv)?lv:1;
    const nextKey='country/'+c.id+'/'+nextLevel;
    if(prevKey!==nextKey||!state)state=newCountryState();
    route='country';country=c;level=nextLevel;
  }
 }else if(['home','compare','passport','help'].includes(next)){
  if(route!==next&&next==='compare')compareState=newCompareState();
  route=next;country=null;state=null;
 }else{route='home';country=null;state=null;}
 render();window.scrollTo?.({top:0,left:0,behavior:'instant'});main?.focus?.({preventScroll:true});
}
function card(c){const n=[1,2,3].filter(l=>completed(c.id,l)).length;
return '<button type="button" class="country-card" data-action="country" data-id="'+c.id+'" aria-label="Explore '+h(c.name)+': three levels of reading and listening" style="--tone:'+c.tone+';--light:'+c.soft+'">'+
'<span class="country-art"><span class="flag" aria-label="'+h(c.flagText)+'">'+c.flag+'</span><span class="big">'+c.emoji+'</span></span>'+
'<span class="country-body"><strong>'+h(c.name)+'</strong><small>'+h(c.blurb)+'</small><span class="country-footer"><span>'+h(c.season)+'</span><b>'+n+'/3 ⭐</b></span></span></button>';
}
function landing(){
return '<section class="world-hero"><div class="hero-copy"><span class="label light">🎄 READ · LISTEN · THINK · CREATE</span><h1>Christmas <em>Around the World</em></h1><p>Travel to five English-speaking countries. Discover traditions, listen to original stories and earn stamps for your Christmas passport.</p><div class="actions">'+button('🌍 Choose a country','countries','btn gold')+button('🛂 My passport','passport','btn light')+'</div><span class="pill">5 countries · 3 reading levels · 45 questions</span></div><div class="hero-art" aria-hidden="true"><div class="hero-globe">🌍</div><span class="hero-decoration d1">🎄</span><span class="hero-decoration d2">✈️</span><span class="hero-decoration d3">🎁</span></div></section>'+
'<div class="progress-strip"><b>'+totalDone()+'/15</b><span>passport stamps earned</span><b>5</b><span>countries to explore</span><p>England · Scotland · USA · Australia · New Zealand</p></div>'+
'<section id="countries" aria-labelledby="countries-title"><div class="section-heading"><div><span class="label">YOUR CHRISTMAS JOURNEY</span><h2 id="countries-title">Choose your destination</h2><p>Start anywhere. Each country has its own story, listening tools, reading questions, writing and speaking.</p></div><span class="pill">Three levels per country</span></div>'+
'<div class="country-grid">'+data.countries.map(card).join('')+'</div></section>'+
'<section style="margin-top:32px"><a class="comparison-banner" href="#compare"><span><span class="label light">🌎 FINAL WORLD EXPLORER MISSION</span><strong>What is the same – and what is different?</strong><p>Sort ten traditions into the correct reading chapters. Then compare two countries in English.</p><b>Try the comparison challenge →</b></span><span class="symbol" aria-hidden="true">🧭</span></a></section>'+
'<div class="culture-note"><strong>Remember:</strong> These are examples of traditions, not rules for everyone. England and Scotland are two countries within the UK. Some people celebrate Christmas in religious or secular ways, and some do not celebrate at all.</div>';
}
function detailHeader(){return '<div class="detail-head"><div><span class="label">CHRISTMAS PASSPORT · DESTINATION '+(data.countries.findIndex(x=>x.id===country.id)+1)+'/5</span><h1>'+h(country.name)+'</h1><p>'+h(country.blurb)+'</p></div>'+button('← All countries','home','crumb')+'</div>'+
'<section class="country-banner" style="--tone:'+country.tone+'"><div><span class="label light">CHRISTMAS IN '+h(country.name).toUpperCase()+' · '+h(country.season).toUpperCase()+'</span><h2>'+h(country.name)+' Christmas</h2><p>Read the story, hear it in English, answer three questions and create your own short text.</p><div class="actions"><span class="pill">'+(completed(country.id,level)?'🏅 Completed':'📖 Learn and explore')+'</span></div></div><span class="banner-icon" aria-hidden="true">'+country.emoji+'</span></section>'+
'<div class="level-chooser" role="group" aria-label="Choose reading level"><strong>Reading level:</strong>'+[1,2,3].map(l=>'<button type="button" class="'+(l===level?'active ':'')+(completed(country.id,l)?'done':'')+'" data-action="level" data-level="'+l+'" aria-pressed="'+(l===level)+'">'+['','🌱 Starter','🧭 Explorer','⭐ Challenge'][l]+(completed(country.id,l)?' ✓':'')+'</button>').join('')+'</div>';
}
function helper(){return '<aside class="helper-card"><span class="owl">🦉</span><div><h3>Professor Pip</h3><p><strong>Before:</strong> Find out what is special about Christmas in '+h(country.name)+'. Notice when the writer says some, may or often.</p><p><strong>After:</strong> Explain a tradition, support an answer with evidence and try writing it in your own words.</p></div><p class="tiny">Read-aloud uses an English voice available in your browser. The voice may not be a genuine local accent. You can read with a partner without audio.</p></aside>';}
function steps(){const stages=['read','quiz','write'];let stage=state.stage==='read'?0:state.stage==='quiz'?1:2;return '<div class="steps">'+stages.map((name,i)=>'<span class="'+(i<stage?'done':i===stage?'current':'')+'">'+(i<stage?'✓':i+1)+'</span>').join('')+'</div>';}
function wordbank(){return '<div class="wordbank">'+country.words.map(w=>'<span>'+h(w[0])+'</span>').join('')+'</div>';}
function reading(){
return '<div class="task-header"><span class="stage-title">STEP 1 · READ & LISTEN</span><span class="pill">Level '+level+' · '+names[level-1]+'</span></div>'+steps()+
'<h3>📖 Read about Christmas in '+h(country.name)+'</h3><p>Listen if you can. Follow the words as they are read aloud. Then read one interesting sentence aloud yourself.</p>'+
'<div class="read-text" lang="en">'+currentText().split('\n\n').map(t=>'<p>'+h(t)+'</p>').join('')+'</div>'+
'<div class="actions">'+button('🔊 Listen to the story','listen','btn blue')+button('🐢 Read slowly','listen-slow','btn light')+button('⏹ Stop voice','stop','btn light')+'</div>'+
'<p id="audio-status" aria-live="polite" class="tiny">Reading is always available, even if your browser has no English speech voice.</p>'+
'<h3 style="margin-top:23px">Useful new words</h3>'+country.words.map(pair=>'<div class="notice"><strong>'+h(pair[0])+':</strong> '+h(pair[1])+'</div>').join('')+
'<div class="actions">'+button('I have read the story · Answer questions →','start-quiz','btn green')+'</div><p class="tiny">If audio is unavailable, you may read the passage aloud to a partner or adult instead.</p>';
}
function quiz(){
const qs=country.questions[level-1],q=qs[state.question];
if(!q){return '<div class="notice">The reading questions could not be found.</div>';}
return '<div class="task-header"><span class="stage-title">STEP 2 · READING COMPREHENSION</span><span class="pill">'+(state.question+1)+' / 3 questions</span></div>'+steps()+
'<h3>🔎 Find the answer in the story</h3><p>Think about the text. Level 1 checks key details; levels 2 and 3 include inference, evidence and cultural comparisons.</p>'+
'<div class="steps">'+qs.map((_,i)=>'<span class="'+(i<state.question?'done':i===state.question?'current':'')+'">'+(i<state.question?'✓':i+1)+'</span>').join('')+'</div>'+
'<div class="question">'+h(q.question)+'</div><div class="choices">'+q.options.map((x,i)=>'<button type="button" class="choice" data-action="answer" data-index="'+i+'" '+(state.correct?'disabled':'')+'><span>'+'ABC'[i]+'</span><span>'+h(x)+'</span></button>').join('')+'</div>'+
(state.feedback?'<div role="status" class="notice '+(state.correct?'good':'')+'">'+h(state.feedback)+'</div>':'')+
'<div class="actions">'+(state.correct?button(state.question===2?'Next: Write in English →':'Next question →','next-question','btn green'):'')+button('📖 Read the story again','back-read','btn light')+'</div>';
}
function writing(){
const min=wordMinimum[level-1],n=wordCount(state.response);
return '<div class="task-header"><span class="stage-title">STEP 3 · WRITE & SPEAK</span><span class="pill">Create your own English</span></div>'+steps()+
'<h3>✍️ Write your own Christmas postcard</h3><p><strong>'+h(country.write.prompt)+'</strong></p><div class="notice"><strong>Sentence starters:</strong><pre style="font:600 .91rem/1.7 DM Sans,system-ui,sans-serif;white-space:pre-wrap;margin:8px 0">'+h(country.write.starter)+'</pre></div>'+
'<label for="writing-text" class="tiny"><strong>My English text:</strong></label><textarea id="writing-text" class="field area" spellcheck="true" maxlength="4000" placeholder="Write your own English sentences here...">'+h(state.response)+'</textarea><p class="word-count" id="word-count">'+n+' words · Goal: '+min+'+ words</p>'+
wordbank()+'<h3>🗣️ Speak English too</h3><p>'+h(country.speak)+'</p><div class="actions">'+button('🔊 Hear the speaking challenge','speak-task','btn blue')+'</div>'+
'<div class="checklist">'+[
'I described a tradition accurately, using information from the text.',
'I reread my English and checked my sentences. I tried saying at least one idea aloud.'
].map((x,i)=>'<label class="checkline"><input type="checkbox" data-action="check" data-index="'+i+'" '+(state.checks[i]?'checked':'')+'><span>'+h(x)+'</span></label>').join('')+'</div>'+
'<details class="notice"><summary style="cursor:pointer;font-weight:900">⭐ Extra challenge</summary><p>'+h(country.write.stretch)+'</p></details>'+
(state.feedback?'<div class="notice" role="status">'+h(state.feedback)+'</div>':'')+
'<div class="actions">'+button('📋 Copy my text','copy','btn light')+button('💾 Save my writing','download','btn blue')+button('🏅 Collect my passport stamp','finish','btn green')+'</div>'+
'<p class="tiny">Writing and speaking are self-reviewed. The website checks length and checklist completion, not the quality of your English. Your text is not stored in your badges; copy or save it before leaving.</p>';
}
function result(){
return '<section class="completed"><div style="display:flex;justify-content:center"><div class="passport-stamp"><span>'+country.emoji+'</span><strong>'+h(country.name).toUpperCase()+'</strong><small>CHRISTMAS EXPLORER</small></div></div><h2>Brilliant! A passport stamp earned.</h2><p>You read a Christmas story, worked with three comprehension questions and wrote about the traditions in English.</p><p><strong>Before you leave:</strong> Can you tell a partner one interesting fact and one difference between this place and another country?</p>'+
(state.response?'<div class="notice" style="max-width:680px;margin:17px auto;text-align:left"><strong>Your writing:</strong><p style="white-space:pre-wrap">'+h(state.response)+'</p></div><div class="actions">'+button('📋 Copy writing','copy','btn light')+button('💾 Save writing','download','btn blue')+'</div>':'')+
'<div class="actions">'+button('🌍 Choose another country','home','btn green')+button('🛂 My passport','passport','btn gold')+button('🔁 Try another level','next-level','btn light')+'</div></section>';
}
function countryPage(){return detailHeader()+'<div class="learning-layout"><section class="learning-paper">'+(state.stage==='read'?reading():state.stage==='quiz'?quiz():state.stage==='write'?writing():result())+'</section>'+helper()+'</div><div class="reference-links"><span class="label">Read more about these traditions</span><a href="'+h(country.source)+'" target="_blank" rel="noopener noreferrer">Cultural background source for '+h(country.name)+' ↗</a></div>';}
function passportPage(){
return '<div class="detail-head"><div><span class="label">YOUR CHRISTMAS JOURNEY</span><h1>🛂 My Christmas passport</h1><p>Your completed reading levels, collected on this browser.</p></div>'+button('← Back to countries','home','crumb')+'</div>'+
'<div class="progress-strip"><b>'+totalDone()+'/15</b><span>country-level stamps collected</span><b>'+(progress.compare?'✓':'–')+'</b><span>comparison challenge</span></div>'+
'<div class="passport-grid">'+data.countries.map(c=>'<div class="passport-card '+([1,2,3].some(l=>completed(c.id,l))?'':'locked')+'"><div class="passport-stamp"><span>'+c.emoji+'</span><strong>'+h(c.name).toUpperCase()+'</strong><small>CHRISTMAS</small></div><h3>'+h(c.name)+'</h3><p>'+[1,2,3].map(l=>completed(c.id,l)?'⭐':'☆').join(' ')+' · '+[1,2,3].filter(l=>completed(c.id,l)).length+'/3 levels</p>'+button('Practise this country','country','btn light small','data-id="'+c.id+'"')+'</div>').join('')+'</div>'+
'<div class="actions">'+button('🌎 Compare the countries','compare','btn green')+button('🏠 Back to start','home','btn light')+'</div>';
}
function comparePage(){
const cs=compareState||newCompareState();if(!compareState)compareState=cs;const n=cs.index,task=data.compare[n];
const head='<div class="detail-head"><div><span class="label">FINAL WORLD EXPLORER CHALLENGE</span><h1>🌎 Christmas traditions: Compare</h1><p>Find the country chapter where you met each clue. Some traditions are shared by several countries; the question is which <em>reading chapter</em> introduced this example.</p></div>'+button('← Back to countries','home','crumb')+'</div>';
if(cs.stage==='done')return head+'<div class="completed"><span style="font-size:64px">🌍🎄</span><h2>World Explorer completed!</h2><p>You compared ten country clues and wrote about similarities and differences in English.</p>'+(cs.draft?'<div class="notice" style="max-width:740px;margin:17px auto;text-align:left"><strong>Your English comparison:</strong><p style="white-space:pre-wrap">'+h(cs.draft)+'</p></div><div class="actions">'+button('📋 Copy comparison','compare-copy','btn light')+button('💾 Save comparison','compare-download','btn blue')+'</div>':'')+'<div class="actions">'+button('🛂 My passport','passport','btn gold')+button('🌍 Choose countries','home','btn green')+'</div></div>';
if(cs.stage==='write')return head+'<div class="learning-layout"><section class="learning-paper"><span class="label">YOUR FINAL WRITING TASK</span><h3>✍️ Compare two countries</h3><p>Choose two of the countries and write <strong>at least 45 words</strong>. Include one similarity, one difference and a detail from a reading passage.</p><div class="notice"><strong>Useful sentence starters:</strong><p>In ... some families ... However, in ... people may ... Both countries ... The text says ...</p></div><label for="compare-text" class="tiny">My comparison:</label><textarea id="compare-text" class="field area" spellcheck="true" placeholder="Compare two countries in English...">'+h(cs.draft)+'</textarea><p id="compare-word-count" class="word-count">'+wordCount(cs.draft)+' words · Goal: 45+</p><div class="checklist">'+['I compared two countries and explained both a similarity and a difference.','I used a detail from the texts and checked my English.'].map((x,i)=>'<label class="checkline"><input type="checkbox" data-action="compare-check" data-index="'+i+'" '+(cs.checks[i]?'checked':'')+'><span>'+x+'</span></label>').join('')+'</div>'+ (cs.feedback?'<div class="notice" role="status">'+h(cs.feedback)+'</div>':'')+'<div class="actions">'+button('📋 Copy my comparison','compare-copy','btn light')+button('🏅 Finish the World Explorer challenge','compare-finish','btn green')+'</div></section><aside class="helper-card"><span class="owl">🦉</span><h3>Professor Pip</h3><p>Use whereas, however, both and because. Avoid saying everyone does exactly the same thing.</p></aside></div>';
return head+'<div class="learning-layout"><section class="learning-paper"><span class="label">10 TRADITION CARDS</span><h3>🧭 Where did you read about this?</h3><div class="progress-strip"><strong>'+n+'/10 clues matched</strong><span>Remember: match the clue to its reading chapter, not to an exclusive national rule.</span></div><div class="task-progress"><span style="width:'+(n*10)+'%"></span></div><blockquote class="quote">'+h(task.statement)+'</blockquote>'+
'<div class="compare-choices">'+data.countries.map((c,i)=>'<button type="button" class="compare-choice" data-action="compare-choice" data-id="'+c.id+'" '+(cs.correct?'disabled':'')+'><span>'+c.emoji+'</span><strong>'+h(c.name)+'</strong></button>').join('')+'</div>'+
(cs.feedback?'<div class="notice '+(cs.correct?'good':'')+'" role="status">'+h(cs.feedback)+'</div>':'')+
(cs.correct?'<div class="actions">'+button(n===9?'✍️ Write your comparison →':'Next tradition →','compare-next','btn green')+'</div>':'')+
'</section><aside class="helper-card"><span class="owl">🦉</span><h3>Think carefully</h3><p>Where in the reading journey did you see this particular example? Several countries may share similar customs.</p><p class="tiny">Finish these ten cards to unlock your final comparison paragraph.</p></aside></div>';
}
function helpPage(){
return '<div class="detail-head"><div><span class="label">STUDENT AND TEACHER GUIDE</span><h1>🦉 Help and learning goals</h1><p>What to do before, during and after each Christmas reading journey.</p></div>'+button('← Back to countries','home','crumb')+'</div><div class="learning-layout"><section class="learning-paper"><h3>For pupils · Three steps</h3><ol><li><strong>Read and listen.</strong> Follow the country story. Choose British/other available English voices, normal or slow pace. If audio is unavailable, read with a partner.</li><li><strong>Understand and explain.</strong> Complete three questions. Try again if your first answer is not supported by the text. Feedback helps you improve.</li><li><strong>Write and speak.</strong> Write a postcard or short description. Use the new words and explain a tradition aloud, then check your own work.</li></ol><h3>🌎 Three reading levels</h3><p>Starter: a shorter text and mainly direct information. Explorer: longer text with context and inference. Challenge: added analysis of how cultures are described, with evidence and careful comparison.</p><h3>For the teacher</h3><p>Faglige mål: autentisk-lignende tekstforståelse, lytning til oplæst engelsk, ordforråd, afkodning af kulturelle beskrivelser, inferens, tekstbelæg samt skriftlig og mundtlig sammenligning. Kulturbeskrivelserne er eksempler; de må ikke gøres til generelle påstande om alle mennesker i et land.</p><p>Skotland og England er lande inden for Storbritannien/UK, men behandles særskilt for at forstå forskellige traditioner. Hogmanay og first-footing er knyttet til skotsk nytår og er ikke juletraditioner på selve juledag.</p><h3>How is progress saved?</h3><p>Only completed country-level stamps and the final comparison badge are stored locally in the current browser profile. Writing is not uploaded or saved in badges. On shared Chromebooks, different pupils can share the same local stamps.</p><h3>Audio and speaking</h3><p>Read-aloud relies on speech synthesis and whichever English voices are installed. Selecting a country does not guarantee a genuine local accent. There is no speech recording or automated pronunciation assessment in this workshop. Pupils can read or present aloud to a partner.</p><div class="actions">'+button('🌍 Go to countries','home','btn green')+button('Reset local stamps','reset','btn light')+'</div></section><aside class="helper-card"><span class="owl">🦉</span><h3>Professor Pip</h3><p>“Sometimes” and “some families” are useful expressions because cultures are not the same for everyone.</p></aside></div>';
}
function render(){if(!main)return;main.innerHTML=route==='country'?countryPage():route==='passport'?passportPage():route==='compare'?comparePage():route==='help'?helpPage():landing();}
function wordCount(s){return(String(s||'').match(/[a-zA-Z]+(?:['’][a-zA-Z]+)?/g)||[]).length;}
function answer(i){if(!state||state.stage!=='quiz'||state.correct)return;const q=country.questions[level-1][state.question];if(i===q.correct){state.correct=true;state.feedback='✅ '+q.why+' This is supported by the reading.';}else{state.feedback='Not quite. Read the story and look for the evidence. Think about why the other answers may not fit.';}render();}
function nextQuestion(){if(!state.correct)return;if(state.question===2){state.stage='write';state.feedback='';render();return;}state.question++;state.correct=false;state.feedback='';render();}
function writeFinish(){const el=document.getElementById('writing-text');if(el)state.response=el.value;const n=wordCount(state.response),min=wordMinimum[level-1];if(n<min){state.feedback='You have '+n+' words. Try adding an explanation or comparison. Your goal is at least '+min+' words.';render();return;}if(!state.checks.every(Boolean)){state.feedback='Read your text again and tick both self-checks before collecting the stamp.';render();return;}progress.completed[country.id+'-'+level]=true;save();state.stage='done';state.feedback='';render();}
function compareAnswer(id){if(!compareState||compareState.correct||compareState.stage!=='match')return;const task=data.compare[compareState.index];if(task.country===id){compareState.correct=true;compareState.feedback='✅ '+task.why;}else{compareState.feedback='Not this chapter. Think about which country text introduced the clue. Some customs are shared.';}render();}
function compareNext(){if(!compareState?.correct)return;if(compareState.index===9){compareState.stage='write';compareState.correct=false;compareState.feedback='';}else{compareState.index++;compareState.correct=false;compareState.feedback='';}render();}
function compareFinish(){const el=document.getElementById('compare-text');if(el)compareState.draft=el.value;const n=wordCount(compareState.draft);if(n<45){compareState.feedback='Write at least 45 words. You have '+n+'. Add a detail from a country reading.';render();return;}if(!compareState.checks.every(Boolean)){compareState.feedback='Check your two self-review statements first.';render();return;}progress.compare=true;save();compareState.stage='done';render();}
async function copyText(str){if(!str.trim()){announce('Write something first.');return;}try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(str);announce('Copied. You can now paste your work into a school document.');}else{announce('Select the text and press Ctrl+C to copy.');}}catch(e){announce('Use Ctrl+C to copy the text instead.');}}
function downloadText(txt,filename){if(!txt.trim()){announce('Write something first.');return;}try{const blob=new Blob([txt],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);announce('Text saved as a file.');}catch(e){announce('Could not save your file. Use Copy text instead.');}}
function click(ev){const b=ev.target.closest?.('button[data-action]');if(!b)return;const a=b.dataset.action,id=b.dataset.id,i=Number(b.dataset.index||0);
if(a==='home')return saveRoute('home');
if(a==='countries'){document.getElementById('countries')?.scrollIntoView?.({behavior:'smooth'});return;}
if(a==='country'){const chosen=get(id);if(chosen)saveRoute('country/'+chosen.id+'/1');return;}
if(a==='level'&&country)return saveRoute('country/'+country.id+'/'+b.dataset.level);
if(a==='passport')return saveRoute('passport');
if(a==='compare')return saveRoute('compare');
if(a==='help')return saveRoute('help');
if(a==='reset'){if(window.confirm?.('Delete all local Christmas World passport stamps on this browser?')){progress={completed:{},compare:false};save();saveRoute('home');announce('Local passport stamps reset.');}return;}
if(route==='country'&&state){
 if(a==='listen')return narrate(currentText(),country.accent,false);
 if(a==='listen-slow')return narrate(currentText(),country.accent,true);
 if(a==='stop'){escapeVoice();setAudioStatus('⏹ Reading stopped.');return;}
 if(a==='start-quiz'){escapeVoice();state.stage='quiz';state.feedback='';render();return;}
 if(a==='answer')return answer(i);
 if(a==='back-read'){state.stage='read';state.feedback='';render();return;}
 if(a==='next-question')return nextQuestion();
 if(a==='speak-task')return narrate(country.speak,country.accent);
 if(a==='finish')return writeFinish();
 if(a==='next-level')return saveRoute('country/'+country.id+'/'+(level===3?1:level+1));
 if(a==='copy')return copyText(document.getElementById('writing-text')?.value||state.response);
 if(a==='download')return downloadText(document.getElementById('writing-text')?.value||state.response,'Christmas-'+country.id+'-level-'+level+'.txt');
}
if(route==='compare'){
 if(a==='compare-choice')return compareAnswer(id);
 if(a==='compare-next')return compareNext();
 if(a==='compare-finish')return compareFinish();
 if(a==='compare-copy')return copyText(document.getElementById('compare-text')?.value||compareState?.draft||'');
 if(a==='compare-download')return downloadText(compareState?.draft||'','Christmas-world-comparison.txt');
}}
document.addEventListener('click',click);
document.addEventListener('input',ev=>{if(ev.target.id==='writing-text'&&route==='country'&&state){state.response=ev.target.value;const counter=document.getElementById('word-count');if(counter)counter.textContent=wordCount(state.response)+' words · Goal: '+wordMinimum[level-1]+'+ words';}if(ev.target.id==='compare-text'&&compareState){compareState.draft=ev.target.value;const counter=document.getElementById('compare-word-count');if(counter)counter.textContent=wordCount(compareState.draft)+' words · Goal: 45+';}});
document.addEventListener('change',ev=>{const action=ev.target.dataset.action,i=Number(ev.target.dataset.index||0);if(action==='check'&&state&&route==='country')state.checks[i]=!!ev.target.checked;if(action==='compare-check'&&compareState&&route==='compare')compareState.checks[i]=!!ev.target.checked;});
window.addEventListener('hashchange',routeFromHash);
window.addEventListener('pagehide',escapeVoice);
routeFromHash();
})();
