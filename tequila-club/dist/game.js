(() => {
  const main=document.querySelector('main'), dialog=document.querySelector('dialog');
  const home=main.innerHTML, key='tequila-club.session.1';
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const people='<span class="people" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="7" cy="6" r="2.5"/><path d="M1.5 15v-1a5.5 5.5 0 0 1 11 0v1z M13 4a2.5 2.5 0 0 1 0 5m1 2a4.5 4.5 0 0 1 4 4h-3"/></svg></span>';
  let mode=null,players=[],game=null;
  const icon=id=>'<canvas class="deck-icon" data-art="'+id+'" aria-hidden="true"></canvas>';
  const accent=()=> 'style="--accent:'+decks[mode].color+'"';
  function store(){try{if(game)sessionStorage.setItem(key,JSON.stringify(game));else sessionStorage.removeItem(key)}catch{}}
  function focusView(){main.focus({preventScroll:true});window.scrollTo(0,0)}
  function lobby(){
    mode=null;game=null;store();main.innerHTML=home;
    document.querySelector('#modes').innerHTML=Object.entries(decks).map(([id,d])=>'<button class="deck" style="--accent:'+d.color+'" data-mode="'+id+'"><span class="deck-top">'+icon(id)+'<span class="pill">'+people+d.players.toUpperCase()+'</span></span><h3>'+d.title+'</h3><p>'+d.blurb+'</p><span class="action-label"><i class="play"></i> PLAY DECK</span></button>').join('');
    Art.refresh()
  }
  function setup(id){
    mode=id;players=Array(id==='duo'?2:3).fill('');main.innerHTML='<section class="panel" '+accent()+'><div class="panel-head">'+icon(mode)+'<button class="back" data-action="lobby">Back to modes</button></div><div class="kicker">'+decks[mode].players.toUpperCase()+'</div><h1>'+decks[mode].title+'</h1><p>Add names or use the player numbers. Pass one phone around the table.</p><form id="player-form"><div class="fieldlist"></div><div id="roster"></div><div class="form-actions"><span class="kicker" id="count"></span><button class="primary" type="submit">Start game</button></div></form></section>';
    fields();Art.refresh();focusView()
  }
  function fields(){
    main.querySelector('.fieldlist').innerHTML=players.map((name,i)=>'<label>Player '+(i+1)+'<input name="player'+i+'" placeholder="Player '+(i+1)+'" maxlength="32" autocomplete="off" value="'+esc(name)+'"></label>').join('');
    main.querySelector('#roster').innerHTML=mode==='duo'?'':(players.length<12?'<button class="quiet" type="button" data-action="add">+ Add player</button> ':'')+(players.length>3?'<button class="back" type="button" data-action="remove">Remove last</button>':'');
    main.querySelector('#count').textContent=(Math.ceil(12/players.length)*players.length)+' CARDS'
  }
  function syncInputs(){players=Array.from(main.querySelectorAll('input'),i=>i.value)}
  function start(){
    const order=decks[mode].cards.map((_,i)=>i);
    for(let i=order.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
    game={mode,players:[...players],order:order.slice(0,Math.ceil(12/players.length)*players.length),index:0,passed:0};store();turn()
  }
  function turn(){
    if(game.index>=game.order.length){finish();return}
    const i=game.index,n=players.length,[type,raw]=decks[mode].cards[game.order[i]];
    const prompt=raw.replaceAll('{other}',()=>players[(i+1)%n]);
    main.innerHTML='<section class="panel" '+accent()+'><div class="turn-info"><span class="kicker">'+decks[mode].title.toUpperCase()+'</span><button class="back" data-action="exit">End game</button></div><p class="turn">'+esc(players[i%n])+'’s turn</p><div class="card-face"><span class="kicker">'+type.toUpperCase()+'</span><p>'+esc(prompt)+'</p><div class="card-brand">TEQUILA CLUB ✳</div></div><div class="kicker">CARD '+(i+1)+' / '+game.order.length+'</div><div class="form-actions actions"><button class="quiet" data-action="pass">Pass card</button><button class="primary" data-action="next">'+(i+1===game.order.length?'Finish game':'Next card')+'</button></div></section>';focusView()
  }
  function finish(){
    main.innerHTML='<section class="panel finish" '+accent()+'>'+icon(mode)+'<div class="kicker">'+decks[mode].title.toUpperCase()+'</div><h1>That’s a wrap.</h1><p>You played '+(game.index-game.passed)+' of '+game.order.length+' cards together.</p><button class="primary" data-action="replay">Play again</button><br><button class="back" data-action="lobby">Choose another mode</button></section>';
    Art.refresh();focusView()
  }
  function modal(type){
    const help=type==='help';dialog.querySelector('div').innerHTML='<div class="modal-head"><h2 class="modal-title" id="modal-title">'+(help?'How to play':'End this game?')+'</h2><button class="close" data-action="close" aria-label="Close">×</button></div>'+(help?'<ol class="help-list"><li>Pick a deck. Double Trouble is built for two. The other decks seat 3–12.</li><li>Enter your names and share one phone. Read your card aloud and follow the prompt.</li><li>Tap Next card and pass the phone to the next player. You can pass any card.</li></ol><p>For a drinking-game twist, toast with any drink when a card makes the table laugh. Passing is always free.</p><button class="primary" data-action="close">Got it</button>':'<p>Your current round will end.</p><div class="actions"><button class="primary" data-action="close">Keep playing</button> <button class="quiet" data-action="lobby">End game</button></div>');
    dialog.setAttribute('aria-labelledby','modal-title');dialog.showModal()
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;if(b.dataset.mode){setup(b.dataset.mode);return}
    switch(b.dataset.action){
      case 'lobby':if(dialog.open)dialog.close();lobby();focusView();break;
      case 'help':case 'exit':modal(b.dataset.action);break;
      case 'close':dialog.close();break;
      case 'add':syncInputs();if(players.length<12)players.push('');fields();main.querySelector('.fieldlist label:last-child input').focus();break;
      case 'remove':syncInputs();if(players.length>3)players.pop();fields();main.querySelector('[data-action="add"]')?.focus();break;
      case 'next':case 'pass':if(b.dataset.action==='pass')game.passed++;game.index++;store();turn();break;
      case 'replay':start();break;
    }
  });
  main.addEventListener('submit',e=>{if(e.target.id!=='player-form')return;e.preventDefault();syncInputs();players=players.map((p,i)=>p.trim()||'Player '+(i+1));start()});
  try{
    const saved=JSON.parse(sessionStorage.getItem(key));
    if(saved&&Object.hasOwn(decks,saved.mode)&&Array.isArray(saved.players)&&saved.players.length>1&&saved.players.every(p=>typeof p==='string')&&Array.isArray(saved.order)&&saved.order.length&&saved.order.every(i=>Number.isInteger(i)&&decks[saved.mode].cards[i])&&Number.isInteger(saved.index)&&saved.index>=0&&saved.index<=saved.order.length){
      game=saved;mode=game.mode;players=game.players;turn()
    }else lobby()
  }catch{lobby()}
})();
