/*
 * Student Names: Батырханұлы Бекжан, Байсалбаев Нұртолған, Қырғызбай Зарина
 * Student IDs: [to be completed by the group]
 * Course: PED 379 — Web Programming
 * Section: [to be completed by the group]
 * Assignment: Midterm 2 Project
 */
const $ = id => document.getElementById(id);
function element(tag, value, className) {
  const node = document.createElement(tag);
  if (value) node.textContent = value;
  if (className) node.className = className;
  return node;
}
function button(text, fn) {
  const node = element('button',text);
  node.type = 'button';
  node.addEventListener('click',fn);
  return node;
}
let mode = 'year';
let searchVersion = 0;


const archive = window.ARCHIVE;
function link(text,url) {
  const a = element('a',text);
  a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
  return a;
}
function setMode(value) {
  mode = value; searchVersion++;
  for (const tab of document.querySelectorAll('[data-mode]')) tab.setAttribute('aria-pressed',String(tab.dataset.mode === value));
  const year = value === 'year';
  $('queryLabel').textContent = year ? 'Enter a year' : 'Enter a historical figure';
  $('query').placeholder = year ? 'For example, 1789' : 'For example, Ibn Battuta';
  $('query').inputMode = year ? 'numeric' : 'text';
  $('query').value = ''; $('msg').textContent = ''; $('results').replaceChildren();
  $('examples').replaceChildren(element('span','Try'),...(year ? ['1789','1945','1969'] : ['Shokan Walikhanov','Ibn Battuta','Johannes Gutenberg']).map(q => button(q,() => searchFor(value,q))));
}
function searchFor(type,q) {
  location.hash = 'home'; setMode(type); $('query').value = q; $('searchForm').requestSubmit();
  $('searchTitle').scrollIntoView({block:'start'});
}
function cards(records, target) {
  target.replaceChildren(...records.map(record => {
    const node = button('',() => searchFor(record.kind,record.key)); node.className = 'card';
    node.append(element('span',record.kind === 'year' ? record.key : '✥','date'),element('strong',record.title),element('small',record.era)); return node;
  }));
}
function route() {
  const page = location.hash.slice(1);
  const collection = ['timeline','people'].includes(page);
  $('home').hidden = collection || page === 'ai'; $('collection').hidden = !collection; $('aiPage').hidden = page !== 'ai';
  for (const a of document.querySelectorAll('.bar a')) {
    if (a.hash === '#' + (page || 'home')) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current');
  }
  if (collection) {
    const year = page === 'timeline';
    $('collectionTitle').textContent = year ? 'Timeline' : 'Historical figures';
    $('collectionIntro').textContent = year ? 'Choose a year to discover what happened and why it mattered.' : 'Meet people whose journeys, discoveries and ideas shaped world history.';
    cards(archive.filter(r => r.kind === (year ? 'year' : 'person')), $('collectionCards'));
  }
}
function panel(target,title) {
  const box = element('article','','result'); box.append(element('h3',title)); target.replaceChildren(box); return box;
}
function showRecord(record) {
  const box = panel($('results'),record.title);
  const ul = element('ul');
  record.facts.forEach(f => ul.append(element('li',f)));
  box.append(ul,element('strong','Why it matters'),element('p',record.meaning),link(record.sourceName,record.source),element('br'));
  box.append(button('Discuss with the AI historian',() => {
    $('question').value = 'What was the historical significance of '+record.title+'?';
    location.hash = 'ai';
  }));
}
async function jsonFetch(url,options={}) {
  const response = await fetch(url,{...options,signal:AbortSignal.timeout(12000)});
  if (!response.ok) throw new Error(String(response.status));
  return response.json();
}
async function wikiSearch(q,kind) {
  const query = kind === 'year' ? '"'+q+'" history' : q;
  const params = new URLSearchParams({action:'query',list:'search',srsearch:query,srlimit:'5',format:'json',origin:'*',utf8:'1'});
  const data = await jsonFetch('https://en.wikipedia.org/w/api.php?'+params);
  return data.query.search.map(item => ({
    title:item.title,
    snippet:new DOMParser().parseFromString(item.snippet,'text/html').body.textContent,
    url:'https://en.wikipedia.org/wiki/'+encodeURIComponent(item.title)
  })).filter(item => kind !== 'year' || new RegExp('(^|[^0-9])'+q+'([^0-9]|$)').test(item.title+' '+item.snippet));
}
async function extra(record,box,version) {
  const title = record.wiki || (record.kind === 'person' ? record.key : record.title);
  const state = element('p','Looking up the encyclopedia…'); box.append(state);
  try {
    const data = await jsonFetch('https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(title));
    if (version !== searchVersion) return;
    if (!data.extract || data.type === 'disambiguation') {state.textContent='No additional entry was found.';return;}
    state.textContent = ''; state.append(element('strong','From Wikipedia'),element('p',data.extract),link('Read the article','https://en.wikipedia.org/wiki/'+encodeURIComponent(title)));
  } catch (error) {
    if(version === searchVersion) state.textContent = error.message === '404' ? 'No additional entry was found.' : 'The encyclopedia could not be reached. The atlas entry is available above.';
  }
}
$('searchForm').addEventListener('submit', async event => {
  event.preventDefault(); const q = $('query').value.trim(); const version = ++searchVersion;
  const year = mode === 'year';
  const valid = year ? /^\d{1,4}$/.test(q) && Number(q)>0 && Number(q)<=new Date().getFullYear() : /^[\p{L}][\p{L} .’'\-]{1,79}$/u.test(q);
  $('results').replaceChildren(); $('query').setAttribute('aria-invalid',String(!valid));
  if (!valid) {$('msg').textContent = year ? 'Enter a year from 1 to '+new Date().getFullYear()+'.' : 'Enter a name with at least two letters.'; $('query').focus();return;}
  const record = matchRecord(year ? String(Number(q)) : q, archive.filter(r=>r.kind===mode));
  if(record) {
    $('msg').textContent='Found in the atlas.'; showRecord(record); await extra(record,$('results').firstChild,version); return;
  }
  $('msg').textContent='Searching Wikipedia…';
  try {
    const items=await wikiSearch(q,mode); if(version!==searchVersion)return;
    $('msg').textContent=items.length ? 'Search complete.' : 'No matching articles. Try another year or the full name.';
    if(!items.length)return;
    const box=panel($('results'),'Related articles');
    items.forEach(item=>box.append(link(item.title,item.url),element('p',item.snippet)));
  } catch {if(version===searchVersion)$('msg').textContent='Wikipedia is unavailable. Try again or choose an atlas example.';}
});
for(const btn of document.querySelectorAll('[data-mode]'))btn.addEventListener('click',()=>setMode(btn.dataset.mode));
$('aiExamples').append(...['How did Shokan Walikhanov die?','How did printing change Europe?','Compare independence in Ghana and India.'].map(q=>button(q,()=>{$('question').value=q;$('aiForm').requestSubmit();})));
cards(['1789','1945','1969'].map(k=>archive.find(r=>r.key===k)).filter(Boolean),$('featuredCards'));
setMode('year');window.addEventListener('hashchange',route);route();

const relics = [
  {name:'National flag',key:'1992',kind:'year'},
  {name:'Poet’s quill',key:'Abai',kind:'person'},
  {name:'Traveller’s compass',key:'Ibn Battuta',kind:'person'},
  {name:'Space rocket',key:'1961',kind:'year'},
  {name:'Tenge coins',key:'1993',kind:'year'},
  {name:'Printed book',key:'Johannes Gutenberg',kind:'person'}
];
let selectedRelic = 0;
function selectRelic(index) {
  selectedRelic = index;
  const relic = relics[index];
  $('selectedKey').textContent = relic.key;
  $('selectedName').textContent = relic.name;
  for (const control of document.querySelectorAll('[data-relic]')) {
    control.setAttribute('aria-pressed',String(Number(control.dataset.relic) === index));
  }
}
for (let start = 0; start < relics.length; start += 3) {
  const shelf = element('div','','shelf');
  relics.slice(start,start+3).forEach((relic,offset) => {
    const index = start + offset;
    const jar = button('',() => selectRelic(index));
    jar.className = 'jar';
    jar.dataset.relic = index;
    const img = element('img');
    img.src = 'assets/images/relic-'+(index+1)+'.png';
    img.alt = '';
    jar.append(img,element('span',relic.name));
    shelf.append(jar);
    const slot = button('',() => selectRelic(index));
    slot.className = 'slot';
    slot.dataset.relic = index;
    slot.setAttribute('aria-label',(index+1)+' — '+relic.name);
    const miniature = img.cloneNode();
    slot.append(miniature,element('span',String(index+1).padStart(2,'0')));
    $('slots').append(slot);
  });
  $('shelves').append(shelf);
}
selectRelic(0);
$('launch').addEventListener('click',() => {
  const relic = relics[selectedRelic];
  searchFor(relic.kind,relic.key);
  const result = $('results');
  if (result.firstChild) {
    result.tabIndex = -1;
    result.focus({preventScroll:true});
    result.scrollIntoView({block:'start'});
  }
});

// Keep only this tab's conversation; both providers receive the same recent turns.
const turns = [];
let pendingChat = null;
let busy = false;
let sdkRequest;
function loadChatProvider() {
  if(window.puter?.ai) return Promise.resolve(window.puter);
  if(!sdkRequest) sdkRequest = new Promise((resolve,reject)=>{
    const script = document.createElement('script');
    const timer=setTimeout(()=>fail(),15000);
    function fail() {
      clearTimeout(timer); script.remove(); sdkRequest=null;
      reject(new Error('Puter could not load. Check your connection and try again.'));
    }
    script.src='https://js.puter.com/v2/';
    script.onload=()=>{clearTimeout(timer);window.puter?.ai ? resolve(window.puter) : fail();};
    script.onerror=fail; document.head.append(script);
  });
  return sdkRequest;
}
function setBusy(value) {
  busy=value; $('send').disabled=value; $('clearChat').disabled=value;
  $('question').readOnly=value;
  for(const item of $('aiExamples').children)item.disabled=value;
  $('connectButton').disabled=value;
}
function displayReply(question,answer,provider,topic) {
  const pair=element('article','','result chatPair');
  pair.append(element('strong','You'),element('p',question),element('strong','Historian · '+provider),element('p',answer));
  if(topic) for(const source of topic.sources || [{name:topic.sourceName,url:topic.source}]) {
    pair.append(element('br'),link('Background reading: '+source.name,source.url));
  }
  $('answer').append(pair);
  turns.push({role:'user',content:question},{role:'assistant',content:answer.slice(0,6000)});
  pendingChat=null; $('connect').hidden=true;
  $('question').value=''; $('aiStatus').textContent='Reply received. You can ask a follow-up.';
}
async function generateWithPuter(client,job) {
  const response=await client.ai.chat(job.messages,false,{model:'gpt-5.4-nano'});
  const content=response?.message?.content;
  const answer=typeof content==='string' ? content : Array.isArray(content) ? content.map(part=>part.text || '').join('\n') : '';
  if(!answer.trim())throw new Error('No reply received.');
  displayReply(job.question,answer,'Puter',job.topic);
}
$('connectButton').addEventListener('click',async()=>{
  if(busy || !pendingChat)return;
  const job=pendingChat;
  setBusy(true);
  try {
    const client=window.puter;
    if(!client.auth.isSignedIn()) await client.auth.signIn();
    $('aiStatus').textContent='The historian is writing…';
    await generateWithPuter(client,job);
  } catch {
    $('aiStatus').textContent='No answer was received. Check Puter sign-in, account allowance and connection, then try again.';
  } finally {setBusy(false);}
});
$('question').addEventListener('input',()=>{pendingChat=null;$('connect').hidden=true;});
$('clearChat').addEventListener('click',()=>{
  if(busy)return;
  turns.length=0;pendingChat=null;$('connect').hidden=true;
  $('answer').replaceChildren();$('question').value='';$('aiStatus').textContent='';$('question').focus();
});
$('aiForm').addEventListener('submit',async event=>{
  event.preventDefault();if(busy)return;
  const question=$('question').value.trim();
  if(question.length<2 || !/[\p{L}\d]/u.test(question)){$('aiStatus').textContent='Enter a question before sending.';return;}
  const topic=matchRecord(question,archive) || null;
  pendingChat=null;$('connect').hidden=true;setBusy(true);$('aiStatus').textContent='Preparing your conversation…';
  try {
    const response=await fetch('/api/ask',{method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(30000),
      body:JSON.stringify({question,history:turns.slice(-12),recordKey:topic?.key})});
    if(!response.ok)throw new Error('Request failed');
    const data=await response.json();
    if(data.answer){displayReply(question,data.answer,'Groq',topic);return;}
    if(data.provider!=='puter')throw new Error('Unknown provider');
    const client=await loadChatProvider();
    const job={question,topic,messages:data.messages};
    if(client.auth.isSignedIn()) {await generateWithPuter(client,job);return;}
    pendingChat=job;$('connect').hidden=false;$('aiStatus').textContent='Sign in to Puter to send this question.';
  } catch {$('aiStatus').textContent='The AI service could not complete this request. Check your connection and try again.';}
  finally {setBusy(false);}
});
