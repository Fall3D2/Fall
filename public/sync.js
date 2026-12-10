const button=document.querySelector("#cloudLogin"), status=document.querySelector("#cloudStatus");
const key="olimpo-cloud-base-v1";
let returning=false, requested=false;
try{ returning=!!localStorage.getItem(key); }catch{}
button.onclick=()=>{requested=true;};
// A new device can use the planner before the account libraries arrive.
if(!returning){
 await new Promise(resolve=>{
   let timer, nearby;
   const afterLoad=()=>{timer=setTimeout(start,3000);};
   const start=()=>{
     clearTimeout(timer);
     nearby?.disconnect();
     window.removeEventListener("load",afterLoad);
     button.removeEventListener("pointerdown",start);
     button.removeEventListener("focus",start);
     resolve();
   };
   if("IntersectionObserver" in window){
     nearby=new IntersectionObserver(entries=>{
       if(entries.some(entry=>entry.isIntersecting))start();
     },{rootMargin:"600px"});
     nearby.observe(button);
   }
   if(document.readyState==="complete")afterLoad();
   else window.addEventListener("load",afterLoad,{once:true});
   button.addEventListener("pointerdown",start,{once:true});
   button.addEventListener("focus",start,{once:true});
 });
}
const [{initializeApp},{getAuth,GoogleAuthProvider,signInWithPopup,onAuthStateChanged,signOut},config]=await Promise.all([
 import("https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js"),
 import("https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js"),
 fetch("firebase-config.json").then(response=>response.json())
]);
const app=initializeApp(config);
const auth=getAuth(app), email="social.pedrofaria@gmail.com";
const provider=new GoogleAuthProvider();
provider.setCustomParameters({login_hint:email,prompt:"select_account"});
button.onclick=async()=>{try{if(auth.currentUser)await signOut(auth);else await signInWithPopup(auth,provider)}catch{status.textContent="Falha no login. Permita a janela do Google e tente novamente."}};
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function merge(base,local,remote){
 if(same(base,local))return remote;
 if([base,local,remote].every(x=>x&&typeof x==="object"&&!Array.isArray(x))){
  const result={...remote};
  for(const k of new Set([...Object.keys(base),...Object.keys(local)])){
   if(same(base[k],local[k]))continue;
   if(k in local)result[k]=merge(base[k],local[k],remote[k]);else delete result[k];
  }
  return result;
 }
 return local;
}
let busy=false,applying=false,timer;
async function sync(){
 const user=auth.currentUser;
 if(busy||applying||user?.email!==email||!window.plannerCloud)return;
 busy=true;
 try{
 const {getFirestore,doc,runTransaction}=await import("https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js");
 if(auth.currentUser?.uid!==user.uid)return;
 const db=getFirestore(app), ref=doc(db,"planner",user.uid), local=plannerCloud.read();
 const base=JSON.parse(localStorage.getItem(key)||"null") || OlimpoPlanner.defaults(OLIMPO_DATA);
 delete base.ui;
 const result=await runTransaction(db,async tx=>{
 const snap=await tx.get(ref);
 const remote=snap.exists()?JSON.parse(snap.data().state):local;
 const next=merge(base,local,remote);
 if(!snap.exists()||!same(remote,next))tx.set(ref,{state:JSON.stringify(next)});
 return next;
 });
 if(auth.currentUser?.uid!==user.uid)return;
 const current=plannerCloud.read(), updated=merge(local,current,result);
 applying=true;
 if(!same(updated,current))plannerCloud.apply(updated);
 localStorage.setItem(key,JSON.stringify(result));
 status.textContent="Sincronizado";
 if(!same(updated,result))schedule();
 }catch{status.textContent="Sincronização pendente. Progresso salvo neste aparelho."}
 finally{busy=false;applying=false}
}
function schedule(){clearTimeout(timer);timer=setTimeout(sync,700)}
addEventListener("planner-save",()=>{if(!applying)schedule()});
addEventListener("focus",schedule);
setInterval(()=>{if(!document.hidden)sync()},30000);
onAuthStateChanged(auth,async user=>{
 if(user&&user.email!==email){await signOut(auth);status.textContent="Entre com a conta de estudos.";return}
 button.textContent=user?"Sair da conta de estudos":"Conectar conta de estudos";
 status.textContent=user?"Sincronizando…":"Salvo neste aparelho";
 if(user)sync();
 if(requested){requested=false;if(!user)button.click();}
});
