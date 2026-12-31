<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Mariela</title>
<meta name="theme-color" content="#0B0A0A">
<meta name="mobile-web-app-capable" content="yes">
<link rel="manifest" href="manifest.json">
<link rel="apple-touch-icon" href="rSflykSsICI-YV.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600&family=Inter:wght@400;500&display=swap" rel="stylesheet">
<style>
  :root{
    --bg:#0B0A0A; --surface:#161313; --line:#241E1E;
    --accent:#A31E28; --accent-txt:#C9454E;
    --txt:#EFE6DC; --muted:#8C8078;
  }
  *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
  html,body{height:100%;margin:0}
  body{
    background:var(--bg); color:var(--txt);
    font:16px/1.55 Inter,system-ui,sans-serif;
    display:flex; flex-direction:column;
    padding-bottom:env(safe-area-inset-bottom);
    overscroll-behavior:none;
  }
  #splash{position:fixed;inset:0;background:var(--bg);display:grid;place-items:center;z-index:50}
  #splash .word{font-family:"Playfair Display",Georgia,serif;font-size:34px}
  #splash .word span{color:var(--accent-txt)}

  .flower{position:absolute;pointer-events:none}
  .flower g{fill:none;stroke:var(--accent);stroke-width:1.3}

  #onboarding{flex:1;display:flex;flex-direction:column;justify-content:center;padding:32px 24px;gap:18px;position:relative;overflow:hidden}
  #onboarding .flower{width:130px;height:130px;right:-34px;top:calc(24px + env(safe-area-inset-top));opacity:.18}
  #onboarding h1{font-family:"Playfair Display",Georgia,serif;font-size:30px;margin:0;line-height:1.2;position:relative}
  #onboarding p{color:var(--muted);margin:0;position:relative}

  input,button{font-family:inherit;font-size:16px}
  .field{background:var(--surface);border:1px solid var(--line);color:var(--txt);border-radius:16px;padding:14px 16px;width:100%;outline:none}
  .field:focus{border-color:var(--accent)}
  .btn{background:var(--accent);color:#fff;border:0;border-radius:16px;padding:15px 20px;font-weight:500;width:100%}
  .btn:disabled{opacity:.45}

  header{display:flex;align-items:center;gap:12px;padding:calc(14px + env(safe-area-inset-top)) 20px 14px;border-bottom:1px solid var(--line);position:relative;overflow:hidden}
  header .flower{width:104px;height:104px;right:-18px;top:-16px;opacity:.32}
  header h2{margin:0;font-family:"Playfair Display",Georgia,serif;font-size:22px;font-weight:400;position:relative}
  header small{display:block;color:var(--muted);font-size:12px;font-family:Inter,sans-serif;position:relative}

  #log{flex:1;overflow-y:auto;padding:18px 16px 8px;display:flex;flex-direction:column;gap:10px}
  .row{display:flex}
  .row.me{justify-content:flex-end}
  .bub{max-width:82%;padding:11px 15px;border-radius:20px;white-space:pre-wrap;word-break:break-word}
  .row.ag .bub{background:var(--surface);border-bottom-left-radius:7px}
  .row.me .bub{background:var(--accent);color:#fff;border-bottom-right-radius:7px}

  .dots{display:flex;gap:5px;padding:14px 15px}
  .dots i{width:6px;height:6px;border-radius:50%;background:var(--muted);animation:b 1.1s infinite}
  .dots i:nth-child(2){animation-delay:.15s}
  .dots i:nth-child(3){animation-delay:.3s}
  @keyframes b{0%,60%,100%{opacity:.25}30%{opacity:1}}

  #chips{display:flex;gap:8px;padding:0 16px 10px;flex-wrap:wrap}
  #chips button{background:transparent;border:1px solid var(--line);color:var(--accent-txt);border-radius:999px;padding:8px 14px;font-size:14px}

  footer{display:flex;gap:9px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));border-top:1px solid var(--line);background:var(--bg)}
  footer .field{border-radius:999px;padding:12px 16px}
  footer button{flex:0 0 auto;width:46px;height:46px;border-radius:50%;border:0;background:var(--accent);color:#fff;font-size:17px}
  footer button:disabled{opacity:.4}
  .hidden{display:none!important}
</style>
</head>
<body>

<svg style="display:none">
  <symbol id="flor" viewBox="0 0 100 100">
    <g>
      <ellipse cx="50" cy="33" rx="7" ry="15"/>
      <ellipse cx="50" cy="33" rx="7" ry="15" transform="rotate(45 50 50)"/>
      <ellipse cx="50" cy="33" rx="7" ry="15" transform="rotate(90 50 50)"/>
      <ellipse cx="50" cy="33" rx="7" ry="15" transform="rotate(135 50 50)"/>
      <ellipse cx="50" cy="33" rx="7" ry="15" transform="rotate(180 50 50)"/>
      <ellipse cx="50" cy="33" rx="7" ry="15" transform="rotate(225 50 50)"/>
      <ellipse cx="50" cy="33" rx="7" ry="15" transform="rotate(270 50 50)"/>
      <ellipse cx="50" cy="33" rx="7" ry="15" transform="rotate(315 50 50)"/>
      <circle cx="50" cy="50" r="7"/>
    </g>
  </symbol>
</svg>

<div id="splash"><div class="word">Mariela<span>.</span></div></div>

<section id="onboarding" class="hidden">
  <svg class="flower" aria-hidden="true"><use href="#flor"/></svg>
  <h1>¿Cómo te llamas?</h1>
  <p>Así sé cómo hablarte.</p>
  <input id="nameIn" class="field" placeholder="Tu nombre" autocomplete="given-name">
  <button id="nameGo" class="btn">Empezar</button>
</section>

<section id="app" class="hidden" style="flex:1;display:flex;flex-direction:column;min-height:0">
  <header>
    <div>
      <h2 id="hello">Hola</h2>
      <small>en línea</small>
    </div>
    <svg class="flower" aria-hidden="true"><use href="#flor"/></svg>
  </header>
  <div id="log"></div>
  <div id="chips"></div>
  <footer>
    <input id="inp" class="field" placeholder="Escríbeme" autocomplete="off">
    <button id="send" aria-label="Enviar">&#8593;</button>
  </footer>
</section>

<script>
(function(){
  "use strict";
  var K_NAME="mariela.name", K_LOG="mariela.log", K_FB="mariela.fb";
  var log=document.getElementById("log"), inp=document.getElementById("inp"),
      send=document.getElementById("send"), chips=document.getElementById("chips");
  var busy=false, name=null;

  function store(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  function read(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function norm(s){
    return s.toLowerCase().trim().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\s+/g," ");
  }

  var FALL=[
    ["No te entendí bien, ¿me lo dices de otra forma?",["Hola","Qué haces"]],
    ["Eso todavía no lo sé hacer, voy aprendiendo.",["Qué haces","Cuéntame algo"]],
    ["Me pillaste en blanco.",["Cuéntame algo","Qué haces"]],
    ["¿Y tú qué opinas?",["Qué haces","Cuéntame algo"]],
    ["Todavía ando en pañales, tenme paciencia.",["Hola","Qué haces"]]
  ];
  var PHRASES=[
    "Lo bonito de hoy es que todavía no ha pasado.",
    "Casi todo lo que te da miedo se encoge cuando lo miras de cerca.",
    "No hay prisa. Nadie te está cronometrando.",
    "A veces el plan es no tener plan.",
    "Un día gris también cuenta como día.",
    "Descansa sin pedir permiso.",
    "Lo que hoy te pesa, mañana ni lo recuerdas.",
    "Empieza por lo pequeño y lo grande se acomoda."
  ];

  var RULES=[
    {t:[/\bhola\b/,/\bbuenas\b/,/\bhey\b/,/\bque tal\b/,/\bholi\b/],
     r:function(){return ["Hola"+(name?", "+name:"")+". Aquí estoy.",["Cómo estás","Qué haces"]]}},
    {t:[/^me llamo (.+)$/,/^soy (.+)$/,/^mi nombre es (.+)$/],
     r:function(m){
       var v=(m||"").trim().slice(0,30);
       if(!v) return ["¿Cómo te llamas?",["Mariela"]];
       name=v.charAt(0).toUpperCase()+v.slice(1); store(K_NAME,name); paint();
       return ["Mucho gusto, "+name+". Me voy a acordar.",["Cuéntame algo","Qué haces"]];
     }},
    {t:[/como estas/,/como andas/],
     r:function(){return ["Bien, con ganas de servirte para algo.",["Qué haces","Cuéntame algo"]]}},
    {t:[/que haces/,/para que sirves/,/que sabes hacer/,/ayuda/],
     r:function(){return ["Por ahora converso y te hago compañía. Poco a poco aprendo más.",["Cuéntame algo","Hola"]]}},
    {t:[/que hora es/,/que dia es/,/que fecha/],
     r:function(){
       var d=new Date();
       return ["Son las "+d.toLocaleTimeString("es-MX",{hour:"2-digit",minute:"2-digit"})+
               " del "+d.toLocaleDateString("es-MX",{weekday:"long",day:"numeric",month:"long"})+".",["Cuéntame algo","Qué haces"]];
     }},
    {t:[/cuentame algo/,/dime algo/,/algo bonito/],
     r:function(){return [PHRASES[Math.floor(Math.random()*PHRASES.length)],["Otra","Qué haces"]]}},
    {t:[/gracias/,/te agradezco/], r:function(){return ["Cuando quieras.",["Cuéntame algo","Adiós"]]}},
    {t:[/adios/,/bye/,/hasta luego/,/nos vemos/], r:function(){return ["Aquí sigo cuando vuelvas.",["Hola","Cuéntame algo"]]}},
    {t:[/^(mariela)$/], r:function(){return ["¿Sí? Dime.",["Cuéntame algo","Qué haces"]]}}
  ];

  function fallback(){
    var prev=parseInt(read(K_FB)||"-1",10), i;
    do { i=Math.floor(Math.random()*FALL.length); } while(i===prev && FALL.length>1);
    store(K_FB,String(i));
    return FALL[i];
  }

  function answer(raw){
    var s=norm(raw);
    for(var i=0;i<RULES.length;i++){
      for(var j=0;j<RULES[i].t.length;j++){
        var m=s.match(RULES[i].t[j]);
        if(m) return RULES[i].r(m[1]?m[1]:null);
      }
    }
    return fallback();
  }

  function paint(){
    var hr=new Date().getHours();
    var g=hr<12?"Buenos días":hr<19?"Buenas tardes":"Buenas noches";
    document.getElementById("hello").textContent=name?g+", "+name:g;
  }

  function bubble(role,text){
    var row=document.createElement("div");
    row.className="row "+role;
    var b=document.createElement("div");
    b.className="bub"; b.textContent=text;
    row.appendChild(b); log.appendChild(row); log.scrollTop=log.scrollHeight;
  }

  function typing(){
    var row=document.createElement("div");
    row.className="row ag";
    row.innerHTML='<div class="bub" style="padding:0"><div class="dots"><i></i><i></i><i></i></div></div>';
    log.appendChild(row); log.scrollTop=log.scrollHeight;
    return row;
  }

  function saveLog(){
    try{
      var rows=[].map.call(log.children,function(r){
        return {r:r.classList.contains("me")?"me":"ag", t:r.textContent};
      });
      store(K_LOG,JSON.stringify(rows.slice(-120)));
    }catch(e){}
  }

  function showChips(list){
    chips.innerHTML="";
    (list||[]).forEach(function(c){
      var b=document.createElement("button");
      b.textContent=c;
      b.onclick=function(){ if(!busy) submit(c); };
      chips.appendChild(b);
    });
  }

  function submit(text){
    var v=(text!==undefined?text:inp.value).trim();
    if(!v||busy) return;
    busy=true; send.disabled=true; inp.value="";
    showChips([]);
    bubble("me",v);
    var t=typing();
    var res=answer(v);
    setTimeout(function(){
      t.remove();
      bubble("ag",res[0]);
      showChips(res[1]);
      busy=false; send.disabled=false;
      saveLog();
      log.scrollTop=log.scrollHeight;
    }, 500+Math.random()*400);
  }

  function boot(){
    name=read(K_NAME);
    var saved=[];
    try{ saved=JSON.parse(read(K_LOG)||"[]"); }catch(e){}
    saved.forEach(function(m){ bubble(m.r,m.t); });
    paint();
    if(!name){ document.getElementById("onboarding").classList.remove("hidden"); }
    else { document.getElementById("app").classList.remove("hidden"); }
    document.getElementById("splash").classList.add("hidden");
    if(saved.length) showChips(["Cuéntame algo","Qué haces"]);
  }

  document.getElementById("nameGo").onclick=function(){
    var v=document.getElementById("nameIn").value.trim();
    if(!v) return;
    name=v.charAt(0).toUpperCase()+v.slice(1);
    store(K_NAME,name);
    document.getElementById("onboarding").classList.add("hidden");
    document.getElementById("app").classList.remove("hidden");
    paint();
    submit("hola");
  };

  document.getElementById("nameIn").addEventListener("keydown",function(e){
    if(e.key==="Enter") document.getElementById("nameGo").click();
  });

  send.onclick=function(){ submit(); };
  inp.addEventListener("keydown",function(e){ if(e.key==="Enter") submit(); });

  if("serviceWorker" in navigator){
    navigator.serviceWorker.register("sw.js").catch(function(){});
  }

  setTimeout(boot,700);
})();
</script>
</body>
</html>
