const standings=[
{conference:'AFC',division:'East',leader:'Buffalo Bills',record:'10–1',chaser:'New England',chaserRecord:'6–5'},
{conference:'AFC',division:'North',leader:'Cincinnati Bengals',record:'8–3',chaser:'Pittsburgh',chaserRecord:'7–4'},
{conference:'AFC',division:'South',leader:'Jacksonville Jaguars',record:'8–3',chaser:'Houston',chaserRecord:'5–6'},
{conference:'AFC',division:'West',leader:'Denver Broncos',record:'8–3',chaser:'Kansas City',chaserRecord:'8–3'},
{conference:'NFC',division:'East',leader:'New York Giants',record:'7–3–1',chaser:'Washington',chaserRecord:'5–5–1'},
{conference:'NFC',division:'North',leader:'Chicago Bears',record:'9–2',chaser:'Detroit',chaserRecord:'8–3'},
{conference:'NFC',division:'South',leader:'Carolina Panthers',record:'6–5',chaser:'Tampa Bay',chaserRecord:'3–8'},
{conference:'NFC',division:'West',leader:'San Francisco 49ers',record:'10–1',chaser:'Los Angeles Rams',chaserRecord:'7–4'}];
const grid=document.querySelector('#standingsGrid');
function renderStandings(filter='ALL'){const visible=standings.filter(x=>filter==='ALL'||x.conference===filter);grid.innerHTML=visible.map(x=>`<article class="standing-card ${x.conference.toLowerCase()}"><div class="card-head"><span>${x.conference} ${x.division}</span><span>LEADER</span></div><div class="leader"><b>${x.leader}</b><strong>${x.record}</strong></div><div class="chaser"><span>${x.chaser}</span><b>${x.chaserRecord}</b></div></article>`).join('')}
renderStandings();
document.querySelectorAll('.tab').forEach(tab=>tab.addEventListener('click',()=>{document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));tab.classList.add('active');renderStandings(tab.dataset.conference)}));

const scores=[
['WEEK 12','SF','San Francisco','13','5','BUF','Buffalo','Defensive battle'],['WEEK 12','DET','Detroit','39','35','CHI','Chicago','North showdown'],['WEEK 12','DAL','Dallas','38','10','PHI','Philadelphia','Division statement'],['WEEK 12','PIT','Pittsburgh','27','9','NO','New Orleans','Playoff push'],['WEEK 12','CIN','Cincinnati','19','16','WAS','Washington','Down to the wire']];
function renderScores(items=scores){document.querySelector('#scoreboard').innerHTML=items.map(s=>`<div class="score-row"><span class="day">${s[0]}</span><span class="score-team"><i>${s[1]}</i>${s[2]}</span><strong class="score">${s[3]} <span>—</span> ${s[4]}</strong><span class="score-team"><i>${s[5]}</i>${s[6]}</span><span class="result-type">${s[7]}</span></div>`).join('')}
renderScores();
document.querySelector('#shuffleBtn').addEventListener('click',()=>{const shuffled=[...scores].sort(()=>Math.random()-.5);renderScores(shuffled)});

[['AFC','afcField',['BUF','CIN','JAX','DEN','KC','PIT','NE']],['NFC','nfcField',['SF','CHI','NYG','CAR','DET','MIN','LAR']]].forEach(([conference,id,teams])=>document.querySelector('#'+id).innerHTML=teams.map(t=>`<span class="field-team" title="${conference}">${t}</span>`).join(''));

function animateNumber(id,end,duration=900){const el=document.querySelector('#'+id),start=performance.now();function tick(now){const p=Math.min((now-start)/duration,1);el.textContent=Math.round(end*(1-Math.pow(1-p,3))).toLocaleString();if(p<1)requestAnimationFrame(tick)}requestAnimationFrame(tick)}
const leaders=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){animateNumber('passCount',4382);animateNumber('rushCount',1214);animateNumber('recCount',1338);leaders.disconnect()}},{threshold:.35});leaders.observe(document.querySelector('.leaders-grid')); 

const dialog=document.querySelector('#playoffDialog');document.querySelector('#playoffBtn').addEventListener('click',()=>dialog.showModal());document.querySelector('#closeDialog').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
document.querySelector('#themeBtn').addEventListener('click',()=>document.body.classList.toggle('contrast'));

const navLinks=[...document.querySelectorAll('.nav nav a')];const sections=navLinks.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){navLinks.forEach(a=>a.classList.toggle('active',a.getAttribute('href')===`#${entry.target.id}`))}})},{rootMargin:'-35% 0px -55%'}).observe;
