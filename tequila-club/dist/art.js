const Art = (() => {
  const ink='#23251d',lime='#d6f682',purple='#bcabf3',pink='#f3a9b9',paper='#f7efda';
  function path(c,d,fill,stroke=ink,width=2.6){
    const p=new Path2D(d);c.lineJoin='round';c.lineCap='round';
    if(fill){c.fillStyle=fill;c.fill(p)}if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke(p)}
  }
  function at(c,x,y,r,s,draw){c.save();c.translate(x,y);c.rotate(r*Math.PI/180);c.scale(s,s);draw();c.restore()}
  function star(c,x,y,s,color){at(c,x,y,0,s,()=>path(c,'M0 -12 Q2 -2 10 0 Q2 2 0 12 Q-2 2 -10 0 Q-2 -2 0 -12Z',color,null))}
  function word(c,txt,x,y,size,color=ink,family='Anton',align='center'){c.fillStyle=color;c.textAlign=align;c.font=size+'px '+family;c.fillText(txt,x,y)}
  function citrus(c){
    path(c,'M-45 -9 Q-7 -20 45 -10 C45 14 26 35 0 36 C-25 37 -44 21 -45 -9Z',lime);
    path(c,'M-41 -7 Q-39 24 -8 29 Q26 37 41 -8 Q7 -16 -41 -7Z',paper,ink,1.6);
    const wedges=['M-34 -5 L-7 -7 L-26 7 Q-32 4 -34 -5Z','M-23 12 L-5 -4 L-13 22 Q-20 20 -23 12Z','M-8 24 L0 -3 L8 24 Q2 28 -8 24Z','M13 23 L4 -4 L26 13 Q22 20 13 23Z','M30 9 L7 -7 L35 -5 Q36 1 30 9Z'];
    wedges.forEach(d=>path(c,d,'#94b955',ink,1.2));
    path(c,'M-34 -3l13 -2 M-19 13l7 -8 M-4 18l3 -10 M15 15l-5 -9 M27 3l-9 -4 M-35 15l2 2 M-29 22l3 2 M13 31l2 -1 M22 28l3 -1',null,ink,1.2)
  }
  function glass(c,color=pink){
    path(c,'M-20 -24 Q-2 -32 21 -25 L14 22 Q0 31 -14 23Z',paper);
    path(c,'M-17 -11 Q-2 -7 18 -12 L12 17 Q-1 23 -11 17Z',color,ink,1.6);
    path(c,'M-19 -24 C-9 -18 10 -18 20 -25 M-13 -24 Q2 -27 14 -24 M-13 -14l4 26 M-7 -12l2 11 M13 -14l-3 21 M-12 21q12 5 24 -1',null,ink,1.45)
  }
  function pair(c){
    at(c,-18,3,-18,.85,()=>glass(c,pink));at(c,20,4,17,.85,()=>glass(c,pink));
    path(c,'M-3 -26l-2 -8 M4 -27l4 -8 M-11 -23l-7 -5',null,pink,2.5)
  }
  function fire(c){
    path(c,'M-25 11 C-31 -5 -10 -14 -12 -29 C-5 -26 0 -18 0 -13 C11 -21 8 -34 7 -39 C30 -24 18 -7 25 -5 Q31 -12 30 -17 C43 13 14 40 -10 31 Q-25 29 -25 11Z',purple);
    path(c,'M-12 18 Q-18 7 -4 -4 Q-4 4 1 5 Q12 -1 12 -13 Q23 3 13 14 Q19 11 22 6 Q20 26 3 29 Q-7 29 -12 18Z',ink);
    path(c,'M0 26 Q-5 17 4 11 Q4 18 9 16 Q10 22 4 27Z',purple,null);
    path(c,'M-34 -11l-5 -6 M33 -25l5 -6',null,purple,2.5)
  }
  function agave(c){
    path(c,'M0 10Q-12 0 -16 -7Q-8 -4 -3 2Q-10 -13 -8 -16Q-1 -9 1 0Q0 -19 5 -24Q7 -13 6 -3Q14 -16 18 -16Q16 -7 11 0Q22 -6 24 -6Q19 4 4 10Z',ink,null)
  }
  function bottle(c){
    path(c,'M-13 -84 L10 -84 L11 -49 Q12 -40 25 -33 Q35 -26 35 -14 L34 68 Q33 78 22 80 L-23 80 Q-35 78 -35 68 L-35 -14 Q-35 -27 -24 -34 Q-13 -41 -13 -50Z',paper,ink,3.6);
    path(c,'M-12 -75l22 1 M-12 -70l21 1 M-14 -59l24 0 M-29 -17q0 -10 9 -14q10 -6 12 -14 M-28 -12l-1 18 M28 -18l0 16 M-29 52l0 13q0 7 7 8l43 0 M27 56l-1 11',null,ink,1.6);
    path(c,'M-14 -86 Q-4 -90 11 -86 L12 -74 Q0 -72 -14 -75Z',pink,ink,2.4);
    for(let i=-10;i<10;i+=4)path(c,'M'+i+' -85l0 9',null,ink,1.2);
    path(c,'M-34 -8 Q0 -15 34 -8 L34 45 Q0 54 -34 45Z',lime,ink,2);
    path(c,'M-30 -4 Q0 -10 30 -4 M-29 40Q0 47 29 40',null,ink,1.5);
    at(c,0,8,0,.33,()=>agave(c));word(c,'TEQUILA',0,28,21);word(c,'100% AGAVE',0,38,6,ink,'monospace');
    path(c,'M-23 60q17 5 42 0 M-21 64q5 2 10 2 M16 66l5 -1',null,ink,1.2)
  }
  function rect(c,x,y,w,h,r,fill,stroke,width=3){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke()}}
  function card(c,color,back){
    rect(c,-93,-127,186,254,12,ink);rect(c,-96,-132,186,254,12,color,ink,3);
    rect(c,-88,-124,170,238,8,color,ink,1.4);
    if(back){
      c.save();c.beginPath();c.roundRect(-83,-119,160,228,7);c.clip();for(let i=-380;i<260;i+=7){path(c,'M'+i+' -120 l230 230',null,ink,.85)}c.restore();
      rect(c,-54,-77,104,150,45,color,ink,2);at(c,0,0,0,1.8,()=>agave(c));return;
    }
    word(c,'TC',-70,-99,16);star(c,-70,-87,.45,ink);at(c,65,94,180,1,()=>{word(c,'TC',0,0,16);star(c,0,12,.45,ink)});
    at(c,-8,-5,-13,.87,()=>bottle(c));at(c,31,48,11,.77,()=>glass(c,pink));at(c,-22,66,-12,.64,()=>citrus(c));
    star(c,47,-59,.95,ink);star(c,56,-46,.45,ink);star(c,-61,22,.62,ink);
    path(c,'M-47 -53l-6 -6 M-44 -60l-2 -7 M42 9l7 -4 M43 15l8 -1',null,ink,2);
    word(c,'TEQUILA CLUB',-18,101,9,ink,'monospace');
  }
  function hero(c){
    // A three-card fan with offset ink shadows and printed linework.
    at(c,198,173,-23,.94,()=>card(c,purple,true));at(c,248,164,-7,.97,()=>card(c,pink,true));at(c,300,160,12,1,()=>card(c,lime,false));
    star(c,101,56,1.18,purple);star(c,84,70,.45,purple);star(c,421,213,1.2,pink);star(c,439,201,.5,pink);star(c,394,60,.65,lime);star(c,109,246,.5,lime);
    path(c,'M94 157l-15 -3 M96 167l-18 3 M386 110l14 -6 M391 119l13 -1',null,paper,2.3)
  }
  function draw(canvas){
    const {width:w,height:h}=canvas.getBoundingClientRect();if(w<1||h<1)return;
    const dpr=Math.min(devicePixelRatio||1,3);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    const c=canvas.getContext('2d');c.scale(dpr,dpr);const type=canvas.dataset.art;
    if(type==='hero'){const scale=Math.min(w/485,h/325);c.translate((w-485*scale)/2,(h-325*scale)/2);c.scale(scale,scale);hero(c);return}
    const scale=Math.min(w/102,h/82);c.translate(w/2,h/2);c.scale(scale,scale);
    if(type==='classic'||type==='logo')at(c,0,-3,-24,1,()=>citrus(c));else if(type==='duo')pair(c);else fire(c)
  }
  const observer=new ResizeObserver(entries=>entries.forEach(e=>draw(e.target)));
  function refresh(){document.querySelectorAll('[data-art]').forEach(c=>{observer.observe(c);draw(c)})}
  document.fonts.ready.then(refresh);return {refresh}
})();
