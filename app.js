'use strict';

const $ = id => document.getElementById(id);
const fmt = n => n.toFixed(2).replace('.', ',');
const date = i => (20 + i) + ' августа';
const icon = id => '<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const descriptions = [
  ['Верхний Баксан — озеро Сылтран-Кёль', 'Из посёлка поднимаемся по долине Сылтран-Су. Ближе к озеру тропа выходит на каменистые склоны и осыпи. В первый день предстоит самый большой набор высоты за поход с полной загрузкой рюкзаков. До выхода нужна акклиматизация.'],
  ['Сылтран-Кёль — перевал Сылтран Восточный', 'От озера идём на северо-запад к перевалу Сылтран Восточный (1А). За седловиной спускаемся в бассейн Кыртыка примерно до 2 440 м. Последние 470 м высоты до лагеря предстоит набрать заново.'],
  ['Кыртык Верхний — долина Исламчат', 'Поднимаемся к перевалу Кыртык Верхний (1Б, 3 421 м) и спускаемся к долине Исламчат. Ближайшая точка планового трека проходит примерно в 200 м от каталожной седловины. Линию прохождения предстоит проверить.'],
  ['Каракайский Северный — Джилы-Су — поляна Эммануэля', 'Через некатегорийный перевал Каракайский Северный (2 880 м) выходим к долине Малки. Проходим урочище Джилы-Су и снова набираем высоту. На поляне Эммануэля ставим лагерь на две ночи.'],
  ['Немецкий аэродром — Каменные грибы', 'Радиальный выход налегке от поляны Эммануэля. Поднимаемся на плато Немецкий аэродром, затем идём к вулканическим останцам и возвращаемся в лагерь. Подход к Каменным грибам нужно уточнить — трек проходит примерно в 200 м от них.'],
  ['Поляна Эммануэля — перевал Бересун', 'Самый длинный переход кольца. Через район Джилы-Су выходим к перевалу Бересун (2 450 м), между бассейнами Малки и Шаукола. После спуска вновь набираем высоту по направлению к хребту Шаукамнысырт.'],
  ['Шаукам — лагерь под Вольфрамом', 'Идём на восток к перевалу Шаукам (Джаурген Малый, 2 926 м). Спускаемся в сторону долины Ташорун и поворачиваем на юг. Под Вольфрамом разбиваем базовый лагерь на две ночи.'],
  ['Радиальный выход на Вольфрам', 'С облегчёнными рюкзаками выходим к перевалу Вольфрам (1Б, 3 409 м). На треке отмечена дополнительная точка западнее седловины на высоте 3 476 м. Этот участок и техническую линию выхода ещё предстоит согласовать. Возвращаемся в базовый лагерь.'],
  ['Долина Ташорун — подход к Суарыку', 'После радиального выхода покидаем базовый лагерь. По долине Ташорун спускаемся примерно до 2 315 м, затем постепенно поднимаемся к долине Суарык. Ночуем перед перевалом, чтобы выйти к нему утром.'],
  ['Перевал Суарык — водопад Джугуртау', 'От лагеря до перевального участка около 2,2 км. За седловиной Суарыка (3 227 м) начинается длинный спуск по осыпному кулуару к долине Джугуртау. В плане — выход к водопаду. Категорию перевала и линию спуска нужно уточнить.'],
  ['Долина Джугуртау — Верхний Баксан', 'После небольшого набора на обходе склонов спускаемся к Баксанскому ущелью. Долинные тропы сменяются грунтовыми дорогами. Кольцо замыкается в Верхнем Баксане, рядом с местом старта.']
];

const times = ['06:00 · 16:00–18:00','06:00 · 15:00–17:00','06:00 · 14:00–16:00','07:00 · 15:00–17:00','08:00 · 13:00–15:00','06:00 · 16:00–18:00','07:00 · 15:00–16:00','05:00 · 15:00–18:00','08:00 · 14:00–16:00','06:00 · 14:00–16:00','08:00 · 12:00–13:00'];
const distance = [0];
for(let i=1;i<track.length;i++){
  distance.push(distance[i-1]+L.latLng(track[i]).distanceTo(track[i-1]));
}
const whole = distance.at(-1);
$('itinerary').innerHTML = days.map((d,i)=>`
  <details>
    <summary>
      <span class="day">День ${String(i+1).padStart(2,'0')}<span>${date(i)}</span></span>
      <strong>${descriptions[i][0]}</strong>
      <span class="metrics"><span>${d.km} км</span><span>↑ ${d.up} м</span><span>↓ ${d.down} м</span><span>${d.hours} ч</span></span>
    </summary>
    <div class="desc">
      <p>${descriptions[i][1]}</p>
      <p><b>${i===10?'Финиш':'Ночёвка'}</b> · ${d.camp}, ${d.alt} м<br>
      Выход в ${times[i].replace(' · ','. Ожидаемое прибытие в ')} МСК.</p>
      <a href="#track" data-day="${i+1}">Показать день ${i+1} на карте ↓</a>
    </div>
  </details>`).join('');
const cards = [...document.querySelectorAll('details')];
function updateToggle(){
  $('toggle').textContent = cards.every(c=>c.open)?'Свернуть все':'Раскрыть все';
}
cards.forEach(c=>c.ontoggle=updateToggle);
$('toggle').onclick=()=>{
  const expand=!cards.every(c=>c.open);
  cards.forEach(c=>c.open=expand);
  updateToggle();
};

const map = L.map('map',{scrollWheelZoom:false, zoomSnap:.25, minZoom:8, maxZoom:16, zoomAnimation:false, fadeAnimation:false, attributionControl:false});
L.control.attribution({prefix:'<a href="https://leafletjs.com">Leaflet</a>'}).addTo(map);
// Relief is rendered in Web Mercator from Mapzen Terrarium tiles, zoom 12.
const bounds = L.latLngBounds(map.unproject([2529*256,1496*256],12),map.unproject([2537*256,1502*256],12));
const relief = L.imageOverlay('terrain.webp',bounds,{attribution:'Рельеф © <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md">Mapzen / SRTM</a>'}).addTo(map);
const osm = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'});
function changeLayer(){
  const online=$('layer').value==='osm';
  $('offline').hidden=true;
  map.removeLayer(online?relief:osm);
  map.addLayer(online?osm:relief);
  constrain();
  if(!online)fit();
}
$('layer').onchange=changeLayer;
let attempts=0;
osm.on('tileload',()=>attempts=0);
osm.on('tileerror',()=>{
  if(map.hasLayer(osm)&&++attempts>=3){
    $('layer').value='terrain';
    changeLayer();
    $('offline').hidden=false;
    attempts=0;
  }
});
function constrain(){
  if(map.hasLayer(relief)){
    map.setMaxBounds(bounds);
    map.setMinZoom(Math.min(map.getBoundsZoom(bounds,true),map.getBoundsZoom(L.latLngBounds(track),false,[62,62])));
  } else {
    map.setMaxBounds(null); map.setMinZoom(8);
  }
}

const markers=L.layerGroup().addTo(map);
const outline=L.polyline([],{weight:7,color:'#132533',opacity:.87,interactive:false}).addTo(map);
const line=L.polyline([],{weight:4,color:'#ffbf52',smoothFactor:.35,interactive:false}).addTo(map);
const walker=L.marker(track[0],{interactive:false,keyboard:false,zIndexOffset:1000,icon:L.divIcon({className:'cursor',iconSize:[16,16]})}).addTo(map);
const camps=days.slice(0,-1).reduce((list,d,i)=>{
  const last=list.at(-1);
  if(last && last.coord.join()===d.coord.join()) last.nights.push(i+1);
  else list.push({...d,nights:[i+1]});
  return list;
},[]);
function pin(coord, label, name, extra='',start=false){
  const m=L.marker(coord,{title:name,alt:name,icon:L.divIcon({className:'pin'+(start?' start':''),html:label,iconSize:[label.length>2?44:28,28]})});
  return m.bindPopup('<strong>'+name+'</strong><br>'+extra+coord.map(n=>n.toFixed(5)).join(', ')).addTo(markers);
}
function showMarkers(){
  markers.clearLayers();
  for(const c of camps){
    const visible=c.nights.filter(n=>!selected||n===selected||n===selected-1);
    if(!visible.length)continue;
    c.marker=pin(c.coord,visible.join('·'),c.camp,(visible.length>1?'Ночи ':'Ночь ')+visible.join(' и ')+' · '+c.alt+' м<br>');
  }
  if(!selected||selected===1||selected===11)pin(track[0].slice(0,2),'⚑','Верхний Баксан','Старт и финиш<br>',true);
}
$('campList').innerHTML=camps.map(c=>`
  <button>${icon('tent')}<span>${c.nights.length>1?'Ночи':'Ночь'} ${c.nights.join(' и ')}</span>
  <b>${c.camp}</b><em>${c.alt} м</em><em>${fmt(distance[c.end]/1000)} км</em></button>`).join('');
for(const [i,el] of [...$('campList').children].entries()){
  const c=camps[i];
  if(c.nights.length===2) el.lastElementChild.textContent=c.nights.map(n=>fmt(distance[days[n-1].end]/1000)).join(' / ')+' км';
  el.onclick=()=>{
    choose(0); setDistance(distance[c.end]);
    map.setView(c.coord,13,{animate:false}); c.marker.openPopup();
    $('map').scrollIntoView({block:'center'});
  };
}
const range=$('position'), canvas=document.querySelector('canvas'), ctx=canvas.getContext('2d');
let selected=0, start=0,end=track.length-1,span=whole,progress=0,frame=0;
let width,height,curve,low,high;
const px=i=>(distance[i]-distance[start])/span*width;
const py=alt=>height-5-(alt-low)/(high-low)*(height-20);
function buildProfile(){
  width=canvas.clientWidth; height=canvas.clientHeight;
  const ratio=window.devicePixelRatio||1;
  canvas.width=width*ratio;canvas.height=height*ratio;ctx.scale(ratio,ratio);
  const alt=track.slice(start,end+1).map(p=>p[2]);
  low=Math.floor(Math.min(...alt)/100)*100;
  high=Math.ceil(Math.max(...alt)/100)*100;
  curve=new Path2D();
  for(let i=start;i<=end;i++)curve.lineTo(px(i),py(track[i][2]));
}
function draw(alt){
  const style=getComputedStyle(document.documentElement);
  const color=key=>style.getPropertyValue('--'+key).trim();
  ctx.clearRect(0,0,width,height);
  ctx.strokeStyle=color('line');ctx.fillStyle=color('muted');ctx.font='10px monospace';ctx.lineWidth=1;
  const interval=high-low>1400?500:250;
  for(let a=high;a>low;a-=interval){
    const y=py(a);
    ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(width,y);ctx.stroke();
    ctx.fillText(a+' м',5,y-4);
  }
  if(!selected){
    ctx.setLineDash([3,5]);
    for(const d of days.slice(0,-1)){
      const x=px(d.end);
      ctx.beginPath();ctx.moveTo(x,10);ctx.lineTo(x,height);ctx.stroke();
    }
    ctx.setLineDash([]);
  }
  const area=new Path2D(curve);
  area.lineTo(width,height);area.lineTo(0,height);area.closePath();
  const grad=ctx.createLinearGradient(0,0,0,height);
  grad.addColorStop(0,color('accent')+'70');grad.addColorStop(1,color('accent')+'08');
  ctx.fillStyle=grad;ctx.fill(area);
  ctx.strokeStyle=color('accent');ctx.lineWidth=2;ctx.stroke(curve);
  const x=progress/span*width;
  ctx.strokeStyle=color('text');ctx.lineWidth=1.5;
  ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,height);ctx.stroke();
  ctx.beginPath();ctx.arc(Math.max(5,Math.min(width-5,x)),py(alt),4,0,2*Math.PI);
  ctx.fillStyle='#008f9d';ctx.fill();ctx.stroke();
}
// Interpolate by distance so unevenly spaced GPX points play at a steady speed.
function setDistance(m){
  progress=Math.max(0,Math.min(m,span));
  const abs=progress+distance[start];
  let lo=start,hi=end;
  while(hi-lo>1){
    const mid=Math.floor((lo+hi)/2);
    if(distance[mid]<abs)lo=mid;else hi=mid;
  }
  const fraction=(abs-distance[lo])/(distance[hi]-distance[lo]||1);
  const pos=track[lo].map((n,j)=>n+fraction*(track[hi][j]-n));
  const day=selected||1+days.findIndex(d=>d.end>=hi);
  walker.setLatLng(pos);
  if(!map.getBounds().pad(-.025).contains(pos))map.panTo(pos,{animate:false});
  range.value=Math.round(progress);
  $('dayLabel').textContent='День '+day;
  $('date').textContent=date(day-1);
  $('km').textContent=fmt(progress/1000)+' км';
  $('height').textContent=Math.round(pos[2])+' м';
  range.setAttribute('aria-valuetext',`День ${day}, ${$('km').textContent}, высота ${$('height').textContent}`);
  draw(pos[2]);
}
function stop(){
  cancelAnimationFrame(frame);frame=0;
  $('play').setAttribute('aria-label','Запустить анимацию');
  $('play').querySelector('path').setAttribute('d','M6 3v18l15-9Z');
}
$('play').onclick=()=>{
  if(frame){stop();return}
  if(span-progress<1)setDistance(0);
  map.closePopup();
  $('play').setAttribute('aria-label','Пауза');
  $('play').querySelector('path').setAttribute('d','M5 4h5v16H5zM14 4h5v16h-5z');
  let last=performance.now();
  function tick(now){
    setDistance(progress+Math.max(0,Math.min(100,now-last))*span/(selected?18000:75000));
    last=now;
    if(progress>=span)stop();else frame=requestAnimationFrame(tick);
  }
  frame=requestAnimationFrame(tick);
};
range.oninput=()=>{stop();setDistance(+range.value===+range.max?span:+range.value)};
function scrub(e){
  stop();
  setDistance((e.clientX-canvas.getBoundingClientRect().left)/width*span);
}
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);scrub(e)};
canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId))scrub(e)};
function fit(){map.fitBounds(line.getBounds(),{paddingTopLeft:[32,selected?94:48],paddingBottomRight:[32,42],animate:false})}
$('fit').onclick=fit;
$('filters').innerHTML=['Весь трек',...days.map((d,i)=>i+1)].map((t,i)=>`<button data-day="${i}" aria-label="${i?'День '+i:t}">${t}</button>`).join('');
function choose(n){
  stop();map.closePopup();selected=n;
  start=n>1?days[n-2].end:0;
  end=n?days[n-1].end:track.length-1;
  span=distance[end]-distance[start];
  range.max=Math.round(span);
  $('length').textContent=fmt(span/1000)+' км';
  $('segment').textContent=n?date(n-1)+' · '+descriptions[n-1][0]:'Верхний Баксан · Старт и финиш';
  [...$('filters').children].forEach((el,i)=>el.setAttribute('aria-pressed',String(i===n)));
  const points=track.slice(start,end+1);
  line.setLatLngs(points);outline.setLatLngs(points);
  fit();showMarkers();buildProfile();setDistance(0);
}
document.querySelectorAll('[data-day]').forEach(el=>el.onclick=()=>choose(+el.dataset.day));
function theme(){
  const light=document.documentElement.dataset.theme==='light';
  $('theme').innerHTML=icon(light?'moon':'sun')+'<span>'+(light?'Тёмная':'Светлая')+'</span>';
  document.querySelector('meta[name=theme-color]').content=light?'#ebf0f3':'#0d1923';
}
$('theme').onclick=()=>{
  const root=document.documentElement;
  root.dataset.theme=root.dataset.theme==='light'?'dark':'light';
  try{localStorage.setItem('ring-theme',root.dataset.theme)}catch{}
  theme();setDistance(progress);
};
theme();choose(0);constrain();
new ResizeObserver(()=>{
  map.invalidateSize();constrain();fit();buildProfile();setDistance(progress);
}).observe($('profile'));
