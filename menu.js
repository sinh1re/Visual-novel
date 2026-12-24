(() => {
  const stage=document.getElementById('novelWindow');
  // Let the engine run its normal UI if a new template lacks a menu dependency.
  if (!stage?.querySelector('.topbar-left') ||
      !['uiFrame','textBox','dialog','choices'].every(id=>document.getElementById(id))) return;
  const graph=['btnStats','btnShowFullGraph','statsPanel'].map(id=>document.getElementById(id));
  const menu=document.createElement('section');
  menu.className='fire-menu';
  menu.setAttribute('aria-label','Главное меню');
  menu.innerHTML=`
    <div class="embers" aria-hidden="true"></div>
    <button class="open-graph" disabled>📊 Граф сюжета</button>
    <div class="fire-brand">
      <div class="ornament"><svg viewBox="0 0 32 40" fill="currentColor" aria-hidden="true"><path d="M13 1C19 14 2 15 3 27a13 13 0 0 0 26-2c-1-6-4-10-6-12 1 4 0 7-2 8C22 10 17 4 13 1Z"/><path fill="#59290f" d="M16 20c1 6-7 8-5 13s10 4 10-2c0-4-2-7-5-11Z"/></svg></div>
      <h1>Искатель<br><span>огня</span></h1>
    </div>
    <div class="fire-actions">
      <button class="begin" disabled>Начать историю</button>
      <button class="about">Об игре</button>
      <div class="fire-notes" hidden><h2>Об игре</h2><p>«Искатель огня» — визуальная новелла о юном сыне кузнеца, живущем в деревне Плесы. Когда священное пламя гаснет во время ежегодного Испытания, Кайрен решает узнать, достоин ли он звания Искателя. На пути в Каменный Брод его ждут встречи со странниками, мастерами, торговцами и хранителями древних знаний. Игрок может искать признание через ремесло, службу, испытания и помощь людям; каждое решение изменяет отношение окружающих и открывает новые возможности. Путешествие ставит героя перед вопросом: важнее получить почётное звание или заслужить уважение своими поступками?</p><p>Нажимайте на текст, чтобы продолжить. Выбирайте действия героя — от них зависят его карма и одна из четырёх концовок.</p><button class="back">Назад</button></div>
    </div>
    <footer>Визуальная новелла &nbsp; ◆ &nbsp; 12+</footer>`;
  menu.hidden=true;
  stage.append(menu);
  const find=s=>menu.querySelector(s);
  for(let i=0;i<24;i++){
    const dot=document.createElement('i');
    dot.style.cssText='left:'+((i*37)%95+2)+'%;animation-delay:-'+i*1.9+'s;animation-duration:'+(5+i%6)+'s';
    find('.embers').append(dot);
  }
  const ui=document.querySelector('#uiFrame');
  const home=document.createElement('button');
  home.className='btn icon-btn fire-home';
  home.type='button';home.title='Главное меню';home.setAttribute('aria-label',home.title);
  home.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>';
  stage.querySelector('.topbar-left').prepend(home);
  const text=document.querySelector('#textBox');
  const choices=document.getElementById('choices');
  const ready=()=>{
    // A restored choice has buttons but no dialogue text.
    const choosing=!choices.classList.contains('hidden') && choices.querySelector('button');
    const line=text.textContent.trim();
    if(!line && !choosing)return;
    if(!Array.isArray(window.STORY?.scenes))return;
    find('.open-graph').hidden=!graph.every(Boolean);
    menu.hidden=false;
    ui.inert=true;
    const opening=window.STORY.scenes.find(s=>s.id==='prologue')?.actions.find(a=>a.type==='text')?.text;
    if(choosing || line!==opening)find('.begin').textContent='Продолжить';
    find('.open-graph').disabled=find('.begin').disabled=false;
    observer.disconnect();
  };
  const observer=new MutationObserver(ready);
  observer.observe(text,{childList:true,subtree:true,characterData:true});
  observer.observe(choices,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
  ready();
  const notes=open=>{
    find('.fire-notes').hidden=!open;
    find('.begin').hidden=find('.about').hidden=open;
    find('.fire-brand').hidden=open; find('.open-graph').hidden=open||!graph.every(Boolean);
    const panel=find('.fire-notes');panel.tabIndex=-1;
    if(open){panel.scrollTop=0;panel.focus({preventScroll:true});}else find('.about').focus();
  };
  home.onclick=e=>{e.stopPropagation();menu.hidden=false;ui.inert=true;find('.begin').textContent='Продолжить';find('.begin').focus()};
  find('.open-graph').onclick=()=>{
    graph[0]?.click();
    graph[1]?.click();
  };
  find('.about').onclick=()=>notes(true);
  find('.back').onclick=()=>notes(false);
  find('.begin').onclick=()=>{
    menu.hidden=true;ui.inert=false;
    const target=stage.querySelector('#choices:not(.hidden) button')||stage.querySelector('#dialog');
    target.focus({preventScroll:true});
  };
  for(const event of ['pointerdown','pointerup','click','touchstart','touchend'])menu.addEventListener(event,e=>e.stopPropagation());
  document.addEventListener('keydown',e=>{
    if(menu.hidden || (graph[2] && !graph[2].classList.contains('hidden')))return;
    if(e.key==='Escape'&&!find('.fire-notes').hidden)notes(false);
    if(e.key==='Enter'&&!menu.contains(document.activeElement))find('.begin').click();
    e.stopImmediatePropagation();
  },true);
})();

// Match the light to the opening narration, including after a restart.
(() => {
  const stage=document.getElementById('novelWindow');
  const box=document.getElementById('textBox');
  if(!stage?.querySelector('#bgLayer') || !box)return;
  const heading=document.createElement('div');
  heading.className='opening-heading';
  heading.textContent='Пролог · Уголёк для соседа';
  stage.append(heading);
  const light=document.createElement('div');
  light.className='scene-light';
  light.setAttribute('aria-hidden','true');
  stage.querySelector('#bgLayer').after(light);
  let cues;
  function lightCues(){
    const map=new Map();
    function add(id,tones){
      const beats=STORY.scenes.find(s=>s.id===id)?.actions.filter(a=>a.type==='text'||a.type==='say')||[];
      beats.forEach((beat,i)=>{
        const tone=typeof tones==='string'?tones:tones[i];
        if(tone)map.set(beat.text.trim(),tone);
      });
    }
    add('prologue',{0:'night',1:'early',7:'home',8:'home'});
    add('quietHome',{0:'home',1:'home',2:'home',3:'home',4:'home'});
    add('quietGuard',{0:'early',1:'early',2:'early',3:'early',4:'sunset'});
    for(const id of ['s51','x51_0','x51_1','s52','x52_0','letterWood','letterBird','letterFood','letterGrates','letterSupport'])add(id,'hearth');
    add('E2',{0:'early',1:'early',2:'early',3:'early'});
    return map;
  }
  function lighting(){
    if(!window.STORY?.scenes)return;
    cues ||= lightCues();
    const line=box.textContent.trim();
    const tone=cues.get(line)||(!line && stage.dataset.dawn==='hearth'?'hearth':'');
    stage.dataset.dawn=tone;
    const blur=document.getElementById('blurBgLayer');
    if(blur)blur.dataset.tone=tone;
  }
  lighting();
  new MutationObserver(lighting).observe(box,{childList:true,subtree:true,characterData:true});
})();
