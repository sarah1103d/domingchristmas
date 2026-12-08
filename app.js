
(() => {
const cfg=window.CALENDAR_CONFIG, $=id=>document.getElementById(id);
const calendar=$("calendar"), modal=$("modal"), activity=$("activity");
let active=null, selected=null, drawState=null, memoryState=null;
const storageKey="jungle-xmas-"+cfg.calendarYear;
let completed=JSON.parse(localStorage.getItem(storageKey)||"[]");
const pad=n=>String(n).padStart(2,"0");
const today=new Date();

$("main-title").textContent=cfg.title;
$("intro").textContent=cfg.intro;
$("today-label").textContent=today.toLocaleDateString("fr-FR",{day:"numeric",month:"long"});

function isUnlocked(day){
 return today.getFullYear()>cfg.calendarYear ||
 (today.getFullYear()===cfg.calendarYear && today.getMonth()===11 && today.getDate()>=day);
}

function updateProgress(){
 const n=completed.length;
 $("progress-text").textContent=`${n} / 25 surprises découvertes`;
 $("progress-bar").style.width=(n/25*100)+"%";
}

function render(){
 calendar.innerHTML="";
 cfg.activities.slice().sort((a,b)=>a.day-b.day).forEach(item=>{
  const b=document.createElement("button");
  b.className="door"+(completed.includes(item.day)?" opened":"");
  b.disabled=!isUnlocked(item.day);
  b.innerHTML=`<span class="lock">${!isUnlocked(item.day)?"🔒":completed.includes(item.day)?"✓":"✦"}</span><span class="number">${pad(item.day)}</span><span class="mini">${escapeHtml(item.title)}</span>`;
  b.addEventListener("click",()=>open(item));
  calendar.appendChild(b);
 });
 updateProgress();
}

function escapeHtml(s=""){
 return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}

function open(item){
 active=item;
 selected=null;
 $("modal-kicker").textContent=`CASE ${pad(item.day)} · SURPRISE DU JOUR`;
 $("modal-title").textContent=item.title;
 $("modal-prompt").textContent=item.prompt;
 $("save-status").textContent="";
 activity.innerHTML="";
 modal.classList.remove("hidden");
 build(item);
}

$("close").onclick=()=>modal.classList.add("hidden");
modal.addEventListener("click",e=>{
 if(e.target===modal)modal.classList.add("hidden");
});

function button(label,fn){
 const b=document.createElement("button");
 b.className="action";
 b.textContent=label;
 b.onclick=fn;
 activity.appendChild(b);
 return b;
}

function textArea(placeholder="Ta réponse…"){
 const t=document.createElement("textarea");
 t.placeholder=placeholder;
 t.id="answer";
 activity.appendChild(t);
 return t;
}

function input(placeholder="Ta réponse…"){
 const t=document.createElement("input");
 t.placeholder=placeholder;
 t.id="answer";
 activity.appendChild(t);
 return t;
}

function image(src,alt){
 const im=document.createElement("img");
 im.className="photo";
 im.src=src;
 im.alt=alt||"";
 im.onerror=()=>{
  im.style.display="none";
  const p=document.createElement("p");
  p.className="small-note";
  p.textContent="Ajoute ton image dans le dossier photos/ avec le nom indiqué dans config.js.";
  im.after(p);
 };
 activity.appendChild(im);
}

function saveWithPhoto(data) {
 if (!cfg.googleAppsScriptUrl) {
  alert("La sauvegarde Google Sheets n'est pas encore configurée.");
  return;
 }

 const payload = {
  code: cfg.accessCode,
  year: cfg.calendarYear,
  day: active.day,
  title: active.title,
  kind: active.type,
  answer: data,
  createdAt: new Date().toISOString()
 };

 const frame = document.createElement("iframe");
 frame.name = "photo-upload-frame";
 frame.style.display = "none";
 document.body.appendChild(frame);

 const form = document.createElement("form");
 form.method = "POST";
 form.action = cfg.googleAppsScriptUrl;
 form.target = frame.name;
 form.style.display = "none";

 const field = document.createElement("input");
 field.name = "payload";
 field.value = JSON.stringify(payload);
 form.appendChild(field);

 document.body.appendChild(form);
 form.submit();

 completed = [...new Set([...completed, active.day])];
 localStorage.setItem(storageKey, JSON.stringify(completed));
 render();

 $("save-status").textContent =
  "Envoi lancé ! Vérifie ensuite ta feuille Google Sheets 💚";

 form.remove();
}

function save(data){
 const payload={
  code:cfg.accessCode,
  year:cfg.calendarYear,
  day:active.day,
  title:active.title,
  kind:active.type,
  answer:data,
  createdAt:new Date().toISOString()
 };

 completed=[...new Set([...completed,active.day])];
 localStorage.setItem(storageKey,JSON.stringify(completed));
 render();

 const url=cfg.googleAppsScriptUrl;

 if(url){
  $("save-status").textContent="Enregistrement en ligne…";
  jsonp(url,payload)
   .then(()=>$("save-status").textContent="Réponse enregistrée 💚")
   .catch(()=>$("save-status").textContent="Réponse gardée sur cet appareil, mais l’enregistrement en ligne a échoué.");
 } else {
  $("save-status").textContent="Réponse enregistrée sur cet appareil. Configure Google Sheets pour la recevoir à distance.";
 }
}

function jsonp(url,data){
 return new Promise((resolve,reject)=>{
  const cb="jcb_"+Math.random().toString(36).slice(2);
  const script=document.createElement("script");
  const timer=setTimeout(()=>{cleanup();reject()},12000);

  function cleanup(){
   delete window[cb];
   script.remove();
   clearTimeout(timer);
  }

  window[cb]=r=>{
   cleanup();
   r&&r.ok?resolve(r):reject();
  };

  script.onerror=()=>{
   cleanup();
   reject();
  };

  script.src=url+"?callback="+cb+"&payload="+encodeURIComponent(JSON.stringify(data));
  document.body.appendChild(script);
 });
}

function build(x){
 switch(x.type){

 case "photo":
  image(x.image,x.title);
  const cap=document.createElement("p");
  cap.className="caption";
  cap.textContent=x.caption||"";
  activity.appendChild(cap);
  textArea("Une petite légende / ton commentaire…");
  button("Envoyer ma réponse",()=>save({text:$("answer").value}));
  break;

 case "photo-answer":
  image(x.image,x.title);
  textArea();
  button("Valider ma réponse",()=>save({text:$("answer").value}));
  break;

 case "two-photos":{
  const row=document.createElement("div");
  row.className="photo-row";
  [x.image1,x.image2].forEach((src,i)=>{
   const wrap=document.createElement("div");
   const im=document.createElement("img");
   const p=document.createElement("p");
   im.src=src;
   im.onerror=()=>im.style.display="none";
   p.className="caption";
   p.textContent=i?x.caption2:x.caption1;
   wrap.append(im,p);
   row.append(wrap);
  });
  activity.append(row);
  textArea();
  button("Envoyer ma réponse",()=>save({text:$("answer").value}));
  break;
 }

 case "text":
  textArea();
  button("Envoyer ma réponse",()=>save({text:$("answer").value}));
  break;

 case "text-photo":{
  textArea("Écris ta réponse ici…");

  const label=document.createElement("label");
  label.textContent="Ajoute ta photo 📸";
  label.style.display="block";
  label.style.margin="15px 0 8px";
  activity.appendChild(label);

  const file=document.createElement("input");
  file.type="file";
  file.accept="image/*";
  file.id="user-photo";
  activity.appendChild(file);

  const preview=document.createElement("img");
  preview.className="photo";
  preview.style.display="none";
  activity.appendChild(preview);

  file.onchange=()=>{
   const selectedFile=file.files[0];
   if(!selectedFile)return;

   if(selectedFile.size>3*1024*1024){
    alert("Choisis une photo de moins de 3 Mo.");
    file.value="";
    return;
   }

   preview.src=URL.createObjectURL(selectedFile);
   preview.style.display="block";
  };

  button("Envoyer mon texte et ma photo ❤️",()=>{
   const selectedFile=file.files[0];
   const answer=$("answer").value.trim();

   if(!answer||!selectedFile){
    alert("Il faut ajouter un texte et une photo !");
    return;
   }

   const reader=new FileReader();

   reader.onload=()=>{
    saveWithPhoto({
     text:answer,
     photo:reader.result
    });
   };

   reader.readAsDataURL(selectedFile);
  });

  break;
 }

 case "choice":{
  const wrap=document.createElement("div");
  wrap.className="choice-list";
  x.options.forEach(o=>{
   const b=document.createElement("button");
   b.className="choice";
   b.textContent=o;
   b.onclick=()=>{
    selected=o;
    wrap.querySelectorAll("button").forEach(z=>z.classList.toggle("selected",z===b));
   };
   wrap.append(b);
  });
  activity.append(wrap);
  button("Confirmer mon choix",()=>selected?save({choice:selected}):alert("Choisis une réponse !"));
  break;
 }

 
case "wheel":{
  const w=document.createElement("div");
  w.className="wheel";

  const options=Array.isArray(x.options)?x.options:[];
  const colors=["#a83b35","#e7c879","#236347","#d89b55","#426c8a"];

  const s=document.createElement("span");
  s.className="wheel-center";
  s.textContent="TOURNE !";
  w.append(s);

  if(options.length===0){
    s.textContent="Aucune option";
  }else{
    const slice=360/options.length;

    options.forEach((option,i)=>{
      const label=document.createElement("span");
      label.className="wheel-label";
      label.textContent=option;

      const angle=i*slice+slice/2;
      const radius=72;
      const radians=(angle-90)*Math.PI/180;

     label.style.left=`${145+radius*Math.cos(radians)}px`;
     label.style.top=`${145+radius*Math.sin(radians)}px`;

      w.append(label);
    });

    const gradient=options.map((_,i)=>
      `${colors[i%colors.length]} ${i*slice}deg ${(i+1)*slice}deg`
    ).join(",");

    w.style.background=`conic-gradient(${gradient})`;
  }

  activity.append(w);

  let spun=false;

  button("Faire tourner la roue",()=>{}).onclick=()=>{
    if(spun||options.length===0)return;
    spun=true;

    const winnerIndex=Math.floor(Math.random()*options.length);
    const result=options[winnerIndex];
    const centerAngle=winnerIndex*(360/options.length)+(180/options.length);

    w.style.setProperty("--spin-angle",(1800-centerAngle)+"deg");
    w.classList.add("spin");

    setTimeout(()=>{
      s.textContent=result;
      s.classList.add("winner");
      button("Je prends mon cadeau 🎁",()=>save({result}));
    },2300);
  };

  break;
}


 case "slider":{
  const v=document.createElement("div");
  v.className="range-value";
  v.textContent=(x.min||10)+"%";
  activity.append(v);
  const r=document.createElement("input");
  r.type="range";
  r.className="slider";
  r.min=x.min||10;
  r.max=x.max||100;
  r.step=x.step||10;
  r.value=r.min;
  r.oninput=()=>v.textContent=r.value+"%";
  activity.append(r);
  button("Valider mon pourcentage",()=>save({value:r.value+"%"}));
  break;
 }

 case "draw":{
  const c=document.createElement("canvas");
  c.className="draw";
  c.width=900;
  c.height=500;
  activity.append(c);
  const ctx=c.getContext("2d");
  ctx.lineWidth=5;
  ctx.lineCap="round";
  ctx.strokeStyle="#174b36";
  let down=false;

  function pos(e){
   const r=c.getBoundingClientRect();
   return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height];
  }

  c.onpointerdown=e=>{
   down=true;
   c.setPointerCapture(e.pointerId);
   const p=pos(e);
   ctx.beginPath();
   ctx.moveTo(...p);
  };

  c.onpointermove=e=>{
   if(!down)return;
   ctx.lineTo(...pos(e));
   ctx.stroke();
  };

  c.onpointerup=()=>down=false;

  button("Effacer le dessin",()=>ctx.clearRect(0,0,c.width,c.height));
  button("Envoyer mon chef-d’œuvre",()=>save({drawing:c.toDataURL("image/png")}));
  break;
 }

 case "memory":{
  const vals=[...x.options,...x.options].sort(()=>Math.random()-.5);
  memoryState={first:null,lock:false,matches:0};
  const grid=document.createElement("div");
  grid.className="memory-grid";
  activity.append(grid);

  vals.forEach((v,i)=>{
   const b=document.createElement("button");
   b.className="memory-card";
   b.textContent="?";
   b.dataset.v=v;

   b.onclick=()=>{
    if(memoryState.lock||b.classList.contains("matched")||b.classList.contains("flipped"))return;
    b.textContent=v;
    b.classList.add("flipped");

    if(!memoryState.first){
     memoryState.first=b;
     return;
    }

    const first=memoryState.first;
    memoryState.first=null;

    if(first.dataset.v===v){
     first.classList.add("matched");
     b.classList.add("matched");
     memoryState.matches++;

     if(memoryState.matches===x.options.length){
      button("Toutes les paires trouvées !",()=>save({completedPairs:x.options}));
     }
    }else{
     memoryState.lock=true;
     setTimeout(()=>{
      first.textContent="?";
      b.textContent="?";
      first.classList.remove("flipped");
      b.classList.remove("flipped");
      memoryState.lock=false;
     },800);
    }
   };

   grid.append(b);
  });
  break;
 }

 case "mission":{
  const wrap=document.createElement("div");
  wrap.className="choice-list";
  ["Mission acceptée 😈","Je demande un indice 👀","Je relève le défi 🫡"].forEach(o=>{
   const b=document.createElement("button");
   b.className="choice";
   b.textContent=o;
   b.onclick=()=>{
    wrap.querySelectorAll("button").forEach(z=>z.classList.toggle("selected",z===b));
    selected=o;
   };
   wrap.append(b);
  });
  activity.append(wrap);
  button("Valider ma mission",()=>selected?save({choice:selected}):alert("Choisis ton destin !"));
  break;
 }

 case "video-answer":{
  const b=button(x.videoLabel||"Révéler la vidéo 🤭",()=>{
   if(!x.videoUrl){
    alert("Ajoute ton lien vidéo dans config.js (videoUrl) !");
    return;
   }
   window.open(x.videoUrl,"_blank","noopener");
  });
  b.classList.add("action");
  textArea("Meilleur endroit où on l’a fait…");
  button("Envoyer ma réponse",()=>save({text:$("answer").value,videoOpened:!!x.videoUrl}));
  break;
 }

 case "love":{
  const p=document.createElement("div");
  p.className="love";
  p.textContent=x.message||"Joyeux Noël ❤️";
  activity.append(p);
  button("Garder ce joli message ❤️",()=>save({read:true}));
  break;
 }

 default:
  textArea();
  button("Envoyer",()=>save({text:$("answer").value}));
 }
}

// VERROUILLAGE PAR MOT DE PASSE
function setupPassword(){
 const screen=$("password-screen");
 const passwordInput=$("site-password");
 const passwordButton=$("password-button");
 const passwordError=$("password-error");

 if(!screen||!passwordInput||!passwordButton||!passwordError){
  console.error("Écran de mot de passe introuvable dans index.html");
  return;
 }

 // Le calendrier reste caché tant que le mot de passe n'est pas correct
 passwordButton.addEventListener("click",()=>{
  if(passwordInput.value===cfg.sitePassword && cfg.sitePassword){
   screen.style.display="none";
  }else{
   passwordError.textContent="Oups, ce n'est pas le bon mot de passe 💚";
   passwordInput.value="";
  }
 });

 passwordInput.addEventListener("keydown",event=>{
  if(event.key==="Enter"){
   passwordButton.click();
  }
 });
}

setupPassword();
render();

})();
