const $=id=>document.getElementById(id);
function say(text){addLine(text,"bot"); if("speechSynthesis" in window){speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(text));}}
function addLine(text,cls){const p=document.createElement("p");p.className=cls;p.textContent=text;$("chat").appendChild(p);$("chat").scrollTop=$("chat").scrollHeight;}
function reply(q){const s=q.toLowerCase();let a;
 if(/ciao|buongiorno|buonasera/.test(s))a="Buonasera. JARVIS è operativo.";
 else if(/batteria/.test(s))a=$("battery").textContent;
 else if(/memoria|spazio/.test(s))a="La quota di archiviazione del browser è "+$("storage").textContent+". Non equivale alla memoria totale del telefono.";
 else if(/foto|immagini/.test(s))a="Hai selezionato "+$("photos").textContent+" foto in questa sessione. Non posso contare tutta la galleria da una pagina web.";
 else if(/ora|orario/.test(s))a="Sono le "+new Date().toLocaleTimeString("it-IT",{hour:"2-digit",minute:"2-digit"})+".";
 else a="Ho ricevuto la richiesta. Per risposte AI complete serve collegare in modo sicuro un servizio AI. Questa versione non invia i tuoi dati a un server.";
 say(a);}
$("send").onclick=()=>{const q=$("prompt").value.trim();if(!q)return;addLine(q,"you");$("prompt").value="";reply(q)};
$("prompt").addEventListener("keydown",e=>{if(e.key==="Enter")$("send").click()});
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
$("mic").onclick=()=>{if(!SR){say("Il riconoscimento vocale non è supportato da questo browser. Puoi usare la chat.");return;}const r=new SR();r.lang="it-IT";r.onstart=()=>$("status").textContent="ASCOLTO ATTIVO";r.onresult=e=>{$("prompt").value=e.results[0][0].transcript;$("send").click()};r.onerror=()=>say("Non riesco ad avviare il microfono. Controlla i permessi.");r.onend=()=>$("status").textContent="SISTEMA ONLINE · IN ATTESA";r.start();};
if(navigator.getBattery){navigator.getBattery().then(b=>{const upd=()=>$("battery").textContent=Math.round(b.level*100)+"%"+(b.charging?" · in carica":"");upd();b.addEventListener("levelchange",upd);b.addEventListener("chargingchange",upd)}).catch(()=>{});}
if(navigator.storage?.estimate){navigator.storage.estimate().then(x=>{$("storage").textContent=x.quota?((x.usage||0)/1e6).toFixed(1)+" / "+(x.quota/1e6).toFixed(0)+" MB":"Non disponibile"});}
$("device").textContent=/Android/i.test(navigator.userAgent)?"Android · Browser":"Browser web";
$("photoPicker").onchange=e=>$("photos").textContent=e.target.files.length;
$("addReminder").onclick=async()=>{const t=$("reminderText").value.trim(),d=$("reminderTime").value;if(!t||!d)return;const when=new Date(d);if(when<=new Date()){say("Imposta un orario futuro.");return;}const li=document.createElement("li");li.textContent=t+" · "+when.toLocaleString("it-IT");$("reminders").appendChild(li);if("Notification"in window){let p=Notification.permission;if(p==="default")p=await Notification.requestPermission();if(p==="granted"){const delay=when-Date.now();setTimeout(()=>new Notification("JARVIS",{body:t}),Math.min(delay,2147480000));}}say("Promemoria aggiunto. Tieni aperta questa pagina per ricevere la notifica in questa versione.");$("reminderText").value="";};
function tick(){$("clock").textContent=new Date().toLocaleTimeString("it-IT",{hour:"2-digit",minute:"2-digit",second:"2-digit"});}tick();setInterval(tick,1000);
if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
