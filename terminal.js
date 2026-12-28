(() => {
  "use strict";
  const terms = [
    // Claude Code 2.1.330
    "Accomplishing", "Actioning", "Actualizing", "Architecting", "Baking",
    "Beaming", "Beboppin'", "Befuddling", "Billowing", "Blanching",
    "Bloviating", "Boogieing", "Boondoggling", "Booping", "Bootstrapping",
    "Brewing", "Bunning", "Burrowing", "Calculating", "Caramelizing",
    "Cascading", "Catapulting", "Cerebrating", "Channeling", "Choreographing",
    "Churning", "Clauding", "Coalescing", "Cogitating", "Combobulating",
    "Composing", "Computing", "Concocting", "Considering", "Contemplating",
    "Cooking", "Crafting", "Creating", "Crunching", "Crystallizing",
    "Cultivating", "Deciphering", "Deliberating", "Determining", "Dilly-dallying",
    "Discombobulating", "Doing", "Doodling", "Drizzling", "Ebbing",
    "Effecting", "Elucidating", "Embellishing", "Enchanting", "Envisioning",
    "Fermenting", "Fiddle-faddling", "Finagling", "Flambéing", "Flibbertigibbeting",
    "Flowing", "Flummoxing", "Fluttering", "Forging", "Forming",
    "Frolicking", "Frosting", "Gallivanting", "Galloping", "Garnishing",
    "Generating", "Gesticulating", "Germinating", "Gitifying", "Grooving",
    "Gusting", "Harmonizing", "Hashing", "Hatching", "Herding",
    "Honking", "Hullaballooing", "Hyperspacing", "Ideating", "Imagining",
    "Improvising", "Incubating", "Inferring", "Infusing", "Ionizing",
    "Jitterbugging", "Julienning", "Kerfuffling", "Kneading", "Leavening",
    "Levitating", "Lollygagging", "Manifesting", "Marinating", "Meandering",
    "Metamorphosing", "Misting", "Moonwalking", "Moseying", "Mulling",
    "Mustering", "Nebulizing", "Nesting", "Newspapering", "Noodling",
    "Nucleating", "Onioning", "Orbiting", "Orchestrating", "Osmosing",
    "Perambulating", "Percolating", "Perusing", "Philosophizing", "Photosynthesizing",
    "Polishing", "Pollinating", "Pondering", "Pontificating", "Pouncing",
    "Precipitating", "Prestidigitating", "Processing", "Proofing", "Propagating",
    "Puttering", "Puzzling", "Quantumizing", "Razzle-dazzling", "Razzmatazzing",
    "Recombobulating", "Reticulating", "Roosting", "Ruminating", "Sautéing",
    "Scampering", "Schlepping", "Scurrying", "Seasoning", "Shenaniganing",
    "Shimmying", "Simmering", "Skedaddling", "Sketching", "Slithering",
    "Smooshing", "Sock-hopping", "Spelunking", "Spinning", "Sprouting",
    "Stewing", "Sublimating", "Swirling", "Swooping", "Symbioting",
    "Synthesizing", "Tempering", "Thinking", "Thundering", "Tinkering",
    "Tomfoolering", "Topsy-turvying", "Transfiguring", "Transmogrifying", "Transmuting",
    "Twisting", "Undulating", "Unfurling", "Unraveling", "Vibing",
    "Waddling", "Wandering", "Warping", "Whatchamacalliting", "Whirlpooling",
    "Whirring", "Whisking", "Wibbling", "Working", "Wrangling",
    "Zesting", "Zigzagging",
    // Zusätzliche Einträge aus früheren Versionen
    "Canoodling", "Channelling", "Conjuring", "Divining", "Evaporating",
    "Hustling", "Musing", "Philosophising", "Scheming", "Shucking",
    "Sussing", "Unravelling", "Wizarding",
  ];
  const screen = document.getElementById("screen");
  const center = document.getElementById("center");
  const text = document.getElementById("word");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const star = document.getElementById("star");
  const glyphs = ["·", "✢", "✳", "✶", "✻", "✽"];
  // Gleicher optischer Mittelpunkt für alle sechs Zeichen der eingebetteten Schrift.
  const scale = [1,.54,.67,.78,.94,1.08];
  const shift = [.158,.086,.107,.136,.115,.127];
  function drawStar(i) {
    if (star.textContent===glyphs[i]) return;
    star.textContent=glyphs[i];
    star.style.transform="translateY("+shift[i]+"em) scale("+scale[i]+")";
  }
  let pulse = 0, last = performance.now(), start = 0, lit = -100, letters = [];
  function animate() {
    const now = performance.now();
    const delta = now-last;
    last=now;
    if (paused || document.hidden || !begun) return;
    if (motion.matches) {
      drawStar(4);
      if (lit!==-100) letters.forEach(letter=>letter.classList.remove("shine"));
      lit=-100;
      return;
    }
    pulse+=delta;
    const phase = Math.PI * (pulse%2000) / 1000;
    const i = Math.round((glyphs.length-1) * (1-Math.cos(phase)) / 2);
    drawStar(i);
    if (screen.classList.contains("typing")) return;
    const lead = Math.floor((pulse-start)/50) % (letters.length+20) - 10;
    if (lead===lit) return;
    lit=lead;
    letters.forEach((letter,j)=>letter.classList.toggle("shine",Math.abs(j-lead)<=1));
  }
  setInterval(animate,25);
  const collection = [];
  let pos = 0, speed = 4000, timer, keystroke, paused = false, begun = false;
  function deal(first) {
    const stack = terms.slice();
    for (let i=stack.length-1;i>0;i--) {
      const j = Math.floor(Math.random()*(i+1));
      [stack[i],stack[j]]=[stack[j],stack[i]];
    }
    const pick = first ? stack.indexOf("Discombobulating")
                       : (stack[0]===collection[collection.length-1]?1:0);
    [stack[0],stack[pick]]=[stack[pick],stack[0]];
    collection.push(...stack);
  }
  deal(true);
  function fit() {
    const width=screen.clientWidth, height=screen.clientHeight;
    center.style.fontSize="100px";
    const fitWidth = 100 * width * .855 / center.getBoundingClientRect().width;
    center.style.fontSize=Math.min(height*.237, width*.136, fitWidth)+"px";
  }
  function auto() {
    clearTimeout(timer);
    if (!paused && !document.hidden && begun) timer=setTimeout(()=>move(1,true),speed);
  }
  function finish() {
    clearTimeout(keystroke);
    center.style.removeProperty("width");
    const message = collection[pos]+"…";
    letters=Array.from(message,character=>{
      const el=document.createElement("span");
      el.textContent=character;
      return el;
    });
    text.replaceChildren(...letters);
    text.setAttribute("aria-label",message);
    lit=-100;
    screen.classList.remove("typing");
  }
  function show(typed) {
    start=pulse;
    finish();
    fit();
    const current=collection[pos]+"…";
    if (typed && !paused && !motion.matches) {
      const full = center.getBoundingClientRect().width;
      center.style.width=(full+1)+"px";
      screen.classList.add("typing");
      const type = n => {
        if (n>=current.length) { finish(); return; }
        text.textContent=current.slice(0,n);
        keystroke=setTimeout(()=>type(n+1),Math.min(43,520/current.length));
      };
      type(1);
    }
    auto();
  }
  function move(delta,typed=false) {
    if (pos+delta<0) {
      const last=collection.pop();
      collection.unshift(last);
    } else {
      pos+=delta;
      if (pos===collection.length) deal(false);
    }
    show(typed);
  }
  function pause() {
    paused=!paused;
    screen.classList.toggle("paused",paused);
    finish();auto();
  }
  async function fullscreen() {
    try {
      if (document.fullscreenElement || document.webkitFullscreenElement) {
        if (document.exitFullscreen) await document.exitFullscreen();
        else document.webkitExitFullscreen?.();
      } else {
        const root=document.documentElement;
        if (root.requestFullscreen) await root.requestFullscreen();
        else root.webkitRequestFullscreen?.();
      }
    } catch { /* Auch im Browserfenster bleibt die ganze Fläche nutzbar. */ }
  }
  let hideCursor;
  function showCursor() {
    clearTimeout(hideCursor);
    screen.classList.remove("idle");
    hideCursor=setTimeout(()=>screen.classList.add("idle"),1500);
  }
  showCursor();
  screen.addEventListener("pointermove",showCursor);
  screen.addEventListener("click",fullscreen);
  document.addEventListener("keydown",event=>{
    if(event.ctrlKey||event.metaKey||event.altKey) return;
    const k=event.key.toLowerCase();
    if (event.repeat && ["f"," ","enter"].includes(k)) return;
    switch(k) {
      case "f": case "enter": fullscreen();break;
      case " ": pause();break;
      case "arrowleft": case "pageup": move(-1);break;
      case "arrowright": case "pagedown": move(1);break;
      case "+": case "=": speed=Math.max(1500,speed-500);auto();break;
      case "-": speed=Math.min(30000,speed+500);auto();break;
      case "0": speed=4000;auto();break;
      default:return;
    }
    event.preventDefault();
  });
  document.addEventListener("visibilitychange",()=>{finish();auto()});
  window.addEventListener("resize",()=>{finish();fit()});
  document.fonts.ready.then(()=>{begun=true;last=performance.now();show(false)});
})();
