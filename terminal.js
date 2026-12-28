(() => {
  "use strict";
  const wordList = document.getElementById("terms");
  const terms = wordList.content.textContent.trim().split(/\s*\n\s*/);
  const screen = document.getElementById("screen");
  const center = document.getElementById("center");
  const line = document.getElementById("line");
  const pattern = document.getElementById("word-template");
  let pos = 0, speed = 4000, timer, paused = false;
  const collection = [];

  function deal() {
    const stack = terms.slice();
    for (let i=stack.length-1;i>0;i--) {
      const j = Math.floor(Math.random()*(i+1));
      [stack[i],stack[j]]=[stack[j],stack[i]];
    }
    // Nur die Originalfassung gibt ein Startwort vor.
    if (!collection.length) {
      const first = stack.indexOf(wordList.dataset.first);
      if (first > 0) [stack[0],stack[first]] = [stack[first],stack[0]];
    } else if (stack.length > 1 && stack[0] === collection[collection.length-1]) {
      const next = 1 + Math.floor(Math.random()*(stack.length-1));
      [stack[0],stack[next]] = [stack[next],stack[0]];
    }
    // Im Dauerbetrieb höchstens zwei Runden für die Zurück-Taste behalten.
    if (collection.length >= 2*terms.length) {
      collection.splice(0,terms.length);
      pos-=terms.length;
    }
    collection.push(...stack);
  }

  function schedule() {
    clearTimeout(timer);
    if (!paused && !document.hidden) timer=setTimeout(()=>move(1,true),speed);
  }
  function show(typed=false) {
    const message = collection[pos]+"…";
    const n = message.length;
    // VT323 hat eine Zeichenbreite von 0,4 em. Stern und Cursor belegen 3,01 Zeichen.
    center.style.setProperty("--fit", (85.5 / ((n+3.01)*.4)) + "vw");
    line.style.setProperty("--length", n+"ch");
    line.style.setProperty("--chars", n);
    line.style.setProperty("--typing", Math.min(43*n,520)+"ms");
    line.style.setProperty("--steps", n+20);
    line.style.setProperty("--period", (n+20)*50+"ms");
    line.classList.toggle("type",typed && !paused);
    const item = pattern.content.cloneNode(true);
    item.querySelector(".word").prepend(message);
    item.querySelector(".beam").dataset.text=message;
    line.replaceChildren(item);
    schedule();
  }
  function move(delta,typed=false) {
    if (pos+delta<0) {
      collection.unshift(collection.pop());
    } else {
      pos+=delta;
      if (pos===collection.length) deal();
    }
    show(typed);
  }
  function sync() {
    screen.classList.toggle("paused",paused || document.hidden);
    schedule();
  }
  function pause() {
    paused=!paused;
    sync();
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
  // Bei anderer Beamerposition in Schritten von 1 % der Bildhöhe nachjustieren.
  const offsets = {word:0, footer:0};
  function nudge(row, step) {
    offsets[row]=Math.max(-5,Math.min(5,offsets[row]+step));
    screen.style.setProperty("--"+row+"-offset",offsets[row]+"%");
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
      case "arrowup": case "arrowdown":
        nudge(event.shiftKey?"footer":"word",k==="arrowup"?-1:1);
        break;
      case "arrowleft": case "pageup": move(-1);break;
      case "arrowright": case "pagedown": move(1);break;
      case "+": case "=": speed=Math.max(1500,speed-500);schedule();break;
      case "-": speed=Math.min(30000,speed+500);schedule();break;
      case "0": speed=4000;schedule();break;
      default:return;
    }
    event.preventDefault();
  });
  document.addEventListener("visibilitychange",sync);
  deal();
  show();
})();
