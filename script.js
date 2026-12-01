const divisions = [
  { conference:'AFC', name:'EAST', leader:'Buffalo Bills', record:'10–1', runner:'New England Patriots', runnerRecord:'6–5' },
  { conference:'AFC', name:'NORTH', leader:'Cincinnati Bengals', record:'8–3', runner:'Pittsburgh Steelers', runnerRecord:'7–4' },
  { conference:'AFC', name:'SOUTH', leader:'Jacksonville Jaguars', record:'8–3', runner:'Houston Texans', runnerRecord:'5–6' },
  { conference:'AFC', name:'WEST', leader:'Denver Broncos', record:'8–3', runner:'Kansas City Chiefs', runnerRecord:'8–3' },
  { conference:'NFC', name:'EAST', leader:'New York Giants', record:'7–3–1', runner:'Washington Commanders', runnerRecord:'5–5–1' },
  { conference:'NFC', name:'NORTH', leader:'Chicago Bears', record:'9–2', runner:'Detroit Lions', runnerRecord:'8–3' },
  { conference:'NFC', name:'SOUTH', leader:'Carolina Panthers', record:'6–5', runner:'Tampa Bay Buccaneers', runnerRecord:'3–8' },
  { conference:'NFC', name:'WEST', leader:'San Francisco 49ers', record:'10–1', runner:'Los Angeles Rams', runnerRecord:'7–4' }
];
const grid=document.querySelector('#divisionGrid');
const filters=document.querySelectorAll('.filter-btn');
function renderDivisions(conference='all') {
  if (!grid) return;
  const visible=divisions.filter(d=>conference==='all'||d.conference===conference);
  grid.replaceChildren(...visible.map(d=>{
    const card=document.createElement('article'); card.className='division-card';
    card.innerHTML=`<div class="division-top"><span>${d.conference} · ${d.name}</span><span class="conference">LEADER</span></div><div class="division-leader"><strong>${d.leader}</strong><b>${d.record}</b></div><div class="division-runner"><span>${d.runner}</span><b>${d.runnerRecord}</b></div>`;
    return card;
  }));
}
filters.forEach(button=>button.addEventListener('click',()=>{
  filters.forEach(filter=>{ const selected=filter===button; filter.classList.toggle('active',selected); filter.setAttribute('aria-pressed',String(selected)); });
  renderDivisions(button.dataset.filter);
}));
renderDivisions();
