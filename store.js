import {initializeApp,getFirestore,collection,doc,onSnapshot,setDoc,deleteDoc,getAuth,signInWithEmailAndPassword,onAuthStateChanged} from './firebase.js';
import config from './firebase-config.js';
const app=initializeApp(config);
const fs=getFirestore(app);
const auth=getAuth(app);
const snap=(id,data)=>({id,exists:data!=null,data:()=>data});
const FILES={'meta/progress':'data/progress.json','meta/goal':'data/progress.json','meta/prices':'data/prices.json'};
function fileDoc(path){return{onSnapshot(cb,err){const pull=()=>fetch(FILES[path]+'?t='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.json():null).then(d=>cb(snap(path.split('/')[1],d))).catch(e=>err&&err(e));pull();setInterval(pull,300000)}}}
const store={collection:c=>({onSnapshot:(cb,err)=>onSnapshot(collection(fs,c),s=>cb({docs:s.docs.map(d=>snap(d.id,d.data()))}),err)}),
  doc:p=>FILES[p]?fileDoc(p):{set:d=>setDoc(doc(fs,p),d),delete:()=>deleteDoc(doc(fs,p)),onSnapshot:(cb,err)=>onSnapshot(doc(fs,p),s=>cb(snap(s.id,s.exists()?s.data():null)),err)}};
const form=document.getElementById('lform');
form.addEventListener('submit',e=>{e.preventDefault();document.getElementById('lerr').textContent='';
  signInWithEmailAndPassword(auth,document.getElementById('luser').value.trim().toLowerCase()+'@bike-boys.github.io',document.getElementById('lpass').value)
  .catch(()=>{document.getElementById('lerr').textContent='Wrong username or password'})});
onAuthStateChanged(auth,u=>{if(!u||window.tripStore)return;window.tripUser=u.email.split('@')[0];document.body.classList.remove('locked');window.tripStore=store;dispatchEvent(new Event('tripstore'))});
