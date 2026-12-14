const DAYS = [
 {id:"mon",short:"LUN",title:"Forza gambe",duration:"40–50 min",name:"Lunedì – Forza gambe",items:[
  ["Squat verso sedia","3 × 10","6","90″","Discesa controllata; scegli una profondità confortevole.","squat"],
  ["Split squat assistito","2 × 8 per gamba","6","90″","Usa un appoggio stabile; controlla l'allineamento del ginocchio.","split"],
  ["Glute bridge bipodalico","3 × 12","6","60″","Spingi attraverso i piedi; non inarcare la schiena in alto.","bridge"],
  ["Wall sit","3 × 20–25″","6","90″","Flessione moderata; interrompi prima di perdere postura o controllo.","wall"],
  ["Calf raises","3 × 15","6","45″","Sali e scendi con controllo; usa un appoggio se serve.","calf"],
  ["Pallof press","2 × 10 per lato","5–6","60″","Resisti alla rotazione; mantieni busto e bacino stabili.","core"]
 ]},
 {id:"wed",short:"MER",title:"Equilibrio e parte superiore",duration:"40–45 min",name:"Mercoledì – Equilibrio e parte superiore",items:[
  ["Equilibrio su tavoletta, bipodalico","3 × 30″","5","45″","Vicino a un supporto stabile; non cercare instabilità estrema.","balance"],
  ["Equilibrio monopodalico a terra","2 × 25″ per gamba","5","45″","Esegui a terra, vicino a un appoggio; bacino controllato.","single"],
  ["Camminata laterale con elastico","2 × 10 passi per lato","6","60″","Passi piccoli; evita che le ginocchia collassino verso l'interno.","band"],
  ["Rematore con elastico","3 × 12","6","60″","Spalle rilassate; evita di incurvare la schiena.","row"],
  ["Chest press con elastico","2 × 12","5","60″","Resistenza leggera e arco di movimento indolore per la spalla.","press"],
  ["Dead bug semplificato","2 × 8 per lato","5","45″","Muovi un arto alla volta; mantieni il bacino stabile. Se dà fastidio, ometti.","deadbug"]
 ]},
 {id:"fri",short:"VEN",title:"Resistenza per lo sci",duration:"40–45 min",name:"Venerdì – Resistenza per lo sci",items:[
  ["Squat con discesa lenta di 3″","2 × 10","6","90″","Discesa controllata; risalita fluida, senza forzare la profondità.","squat"],
  ["Step-back tap","2 × 10 per gamba","5–6","60″","Porta un piede indietro per un tocco leggero; non perdere equilibrio.","tap"],
  ["Wall sit","2 × 25″","6","90″","Mantieni una flessione moderata; interrompi se la tecnica peggiora.","wall"],
  ["Glute bridge bipodalico","2 × 12","6","60″","Bacino stabile; evita l'iperestensione lombare.","bridge"],
  ["Calf raises","2 × 15","6","45″","Usa un appoggio se necessario; movimento regolare.","calf"],
  ["Rematore con elastico","2 × 12","6","60″","Movimento fluido, senza compensi del busto.","row"]
 ]}
];
const PROGRESSION = [
 ["Settimana 1","Adattamento","RPE 5–6; verifica tecnica e tolleranza degli esercizi."],
 ["Settimana 2","Consolidamento","Avvicinati al volume indicato nelle schede, se la risposta è buona."],
 ["Settimana 3","Piccolo incremento","Aggiungi 1–2 ripetizioni solo agli esercizi ben tollerati."],
 ["Settimana 4","Resistenza elastici","Solo se tutto è stabile, aumenta leggermente la tensione dell'elastico."],
 ["Settimana 5","Tenute isometriche","Eventuale aumento delle tenute di 5 secondi, senza superare RPE 7."],
 ["Settimana 6","Scarico","Riduci il volume del 30–40%; mantieni movimenti comodi."]
];
const WEEK_HINTS = ["Adattamento · RPE 5–6","Consolidamento · RPE 6","Piccolo incremento · RPE 6–7","Elastici solo se ben tollerati","Tenute +5″ se ben tollerate","Scarico · volume −30–40%"];
const $ = s => document.querySelector(s);
let currentWeek = 1, selectedDay = "mon", timerInterval = null, timerRemaining = 0, timerPaused = false;
const storage = {
 get(k, fallback){try{return JSON.parse(localStorage.getItem(k)) ?? fallback}catch{return fallback}},
 set(k,v){localStorage.setItem(k,JSON.stringify(v))}
};
const completionKey = () => `mst_done_w${currentWeek}_${selectedDay}`;
function setTab(tab){
 document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab));
 document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id===tab+"View"));
}
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>setTab(b.dataset.tab)));
function renderWeek(){
 $("#weekChip").textContent=`Settimana ${currentWeek} / 6`;
 $("#weekLabel").textContent=`Settimana ${currentWeek}`;
 $("#weekHint").textContent=WEEK_HINTS[currentWeek-1];
 $("#prevWeek").disabled=currentWeek===1; $("#nextWeek").disabled=currentWeek===6;
 $("#prevWeek").style.opacity=currentWeek===1?".35":"1"; $("#nextWeek").style.opacity=currentWeek===6?".35":"1";
 $("#dayCards").innerHTML="";
 DAYS.forEach(day=>{
  const done=storage.get(`mst_done_w${currentWeek}_${day.id}`,[]);
  const card=document.createElement("button"); card.type="button"; card.className="day-card"+(day.id===selectedDay?" selected":"");
  card.innerHTML=`<span class="day">${day.short}</span><strong>${day.title}</strong><small>${done.length}/${day.items.length} esercizi segnati</small>`;
  card.addEventListener("click",()=>{selectedDay=day.id;renderWeek()});
  $("#dayCards").append(card);
 });
 renderWorkout();
}
function renderWorkout(){
 const day=DAYS.find(d=>d.id===selectedDay), panel=$("#workoutPanel");
 panel.classList.remove("hidden");
 panel.innerHTML=`<div class="panel-heading"><h3>${day.name}</h3><span>${day.duration}</span></div>`;
 const completed=storage.get(completionKey(),[]);
 day.items.forEach((item,i)=>{
  const [name,dose,rpe,rest,cue,kind]=item;
  const node=$("#exerciseTemplate").content.firstElementChild.cloneNode(true);
  node.querySelector(".exercise-number").textContent=`ESERCIZIO ${String(i+1).padStart(2,"0")}`;
  node.querySelector(".exercise-name").textContent=name;
  node.querySelector(".exercise-dose").textContent=dose;
  node.querySelector(".exercise-rpe").textContent=rpe;
  node.querySelector(".exercise-rest").textContent=rest;
  node.querySelector(".exercise-cue").textContent=cue;
  node.querySelector(".exercise-illustration").innerHTML=illustration(kind);
  const doneBtn=node.querySelector(".done-toggle");
  doneBtn.classList.toggle("done",completed.includes(i));
  doneBtn.setAttribute("aria-pressed",completed.includes(i)?"true":"false");
  doneBtn.addEventListener("click",()=>{
   let arr=storage.get(completionKey(),[]);
   arr=arr.includes(i)?arr.filter(x=>x!==i):[...arr,i];
   storage.set(completionKey(),arr);renderWeek();
  });
  const count=(dose.match(/^(\d+)/)||[])[1]||"1";
  const setArea=node.querySelector(".sets-area");
  const setKey=`mst_sets_w${currentWeek}_${selectedDay}_${i}`;
  const savedSets=storage.get(setKey,[]);
  for(let n=1;n<=Math.min(Number(count),5);n++){
   const lab=document.createElement("label");lab.className="set-check";
   const cb=document.createElement("input");cb.type="checkbox";cb.checked=savedSets.includes(n);
   cb.addEventListener("change",()=>{
    let arr=storage.get(setKey,[]);
    arr=cb.checked?[...arr,n]:arr.filter(x=>x!==n);
    storage.set(setKey,arr);
   });
   lab.append(cb,document.createTextNode(` Serie ${n}`));setArea.append(lab);
  }
  node.querySelector(".rest-btn").addEventListener("click",()=>startTimer(parseRest(rest)));
  panel.append(node);
 });
}
function illustration(kind){
 const map={squat:"↕",split:"↙",bridge:"⌒",wall:"▥",calf:"↑",core:"◎",balance:"◉",single:"⚖",band:"⇆",row:"⇤",press:"⇥",deadbug:"✣",tap:"↶"};
 return `<span>${map[kind]||"↗"}</span>`;
}
function parseRest(s){const m=s.match(/(\d+)/);return m?Number(m[1]):60}
$("#prevWeek").addEventListener("click",()=>{if(currentWeek>1){currentWeek--;renderWeek()}});
$("#nextWeek").addEventListener("click",()=>{if(currentWeek<6){currentWeek++;renderWeek()}});
function startTimer(seconds){
 clearInterval(timerInterval);timerRemaining=seconds;timerPaused=false;
 $("#timerToast").classList.remove("hidden");$("#timerPause").textContent="Pausa";updateTimer();
 timerInterval=setInterval(()=>{if(!timerPaused){timerRemaining--;updateTimer();if(timerRemaining<=0){clearInterval(timerInterval);$("#timerValue").textContent="Fatto!";$("#timerPause").textContent="OK"}}},1000);
}
function updateTimer(){const m=Math.floor(Math.max(0,timerRemaining)/60),s=Math.max(0,timerRemaining)%60;$("#timerValue").textContent=`${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`}
$("#timerPause").addEventListener("click",()=>{if(timerRemaining<=0){$("#timerToast").classList.add("hidden");return}timerPaused=!timerPaused;$("#timerPause").textContent=timerPaused?"Riprendi":"Pausa"});
$("#timerStop").addEventListener("click",()=>{clearInterval(timerInterval);$("#timerToast").classList.add("hidden")});
function renderProgress(){
 $("#progressList").innerHTML=PROGRESSION.map((p,i)=>`<div class="progress-item"><div class="progress-num">${i+1}</div><div><strong>${p[0]} · ${p[1]}</strong><p>${p[2]}</p></div></div>`).join("");
}
function updatePainOutputs(){
 [["painPre","preOut"],["painPost","postOut"],["painNext","nextOut"]].forEach(([a,b])=>{$("#"+b).textContent=$("#"+a).value+"/10"});
}
["painPre","painPost","painNext"].forEach(id=>$("#"+id).addEventListener("input",updatePainOutputs));
$("#diaryDate").value=new Date().toISOString().slice(0,10);
function getDiary(){return storage.get("mst_diary",[])}
function renderDiary(){
 const entries=getDiary().slice().reverse();
 $("#diaryHistory").innerHTML=entries.length?entries.map(e=>`<div class="history-entry"><strong>${escapeHtml(e.date)} · ${escapeHtml(e.session)}</strong><p>Prima ${e.pre}/10 · Dopo ${e.post}/10 · Mattina successiva ${e.next}/10${e.notes?`<br>${escapeHtml(e.notes)}`:""}</p></div>`).join(""):`<div class="empty-state">Non hai ancora registrazioni. Dopo una seduta, annota come ti senti.</div>`;
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
$("#diaryForm").addEventListener("submit",e=>{
 e.preventDefault();const entries=getDiary();
 entries.push({date:$("#diaryDate").value,session:$("#diarySession").value,pre:+$("#painPre").value,post:+$("#painPost").value,next:+$("#painNext").value,notes:$("#diaryNotes").value.trim()});
 storage.set("mst_diary",entries);$("#diaryNotes").value="";renderDiary();alert("Registrazione salvata su questo dispositivo.");
});
$("#exportDiary").addEventListener("click",()=>{
 const entries=getDiary();if(!entries.length){alert("Il diario è vuoto.");return}
 const rows=[["Data","Sessione","Prima","Dopo","Mattina successiva","Note"],...entries.map(e=>[e.date,e.session,e.pre,e.post,e.next,e.notes])];
 const csv=rows.map(r=>r.map(v=>`"${String(v??"").replace(/"/g,'""')}"`).join(";")).join("\n");
 const blob=new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");
 a.href=url;a.download="my-ski-training-diario.csv";a.click();URL.revokeObjectURL(url);
});
$("#safetyBtn").addEventListener("click",()=>$("#safetyDialog").showModal());
$("#closeSafety").addEventListener("click",()=>$("#safetyDialog").close());
let deferredPrompt=null;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;$("#installBtn").classList.remove("hidden")});
$("#installBtn").addEventListener("click",async()=>{if(!deferredPrompt){alert("Apri il menu di Chrome e scegli 'Installa app' oppure 'Aggiungi a schermata Home'.");return}deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;$("#installBtn").classList.add("hidden")});
if("serviceWorker" in navigator && (location.protocol==="https:"||location.hostname==="localhost")){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}))}
renderWeek();renderProgress();renderDiary();updatePainOutputs();
