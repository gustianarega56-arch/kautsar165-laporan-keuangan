import {initializeApp} from './firebase-app.js';
import {getAuth,onAuthStateChanged,signInWithEmailAndPassword,createUserWithEmailAndPassword,sendPasswordResetEmail,updateProfile,signOut,connectAuthEmulator} from './firebase-auth.js';
import {initializeFirestore,persistentLocalCache,persistentMultipleTabManager,collection,doc,query,where,onSnapshot,getDocsFromServer,setDoc,deleteDoc,connectFirestoreEmulator} from './firebase-firestore.js';
// Data tiap akun: toko/{uid}/harian/{tanggal}
export function connect(cfg){
  const app=initializeApp(cfg),auth=getAuth(app);
  const fs=initializeFirestore(app,{localCache:persistentLocalCache({tabManager:persistentMultipleTabManager()})});
  if(cfg.emulator){connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});connectFirestoreEmulator(fs,'127.0.0.1',8080)}
  const store=uid=>{const col=collection(fs,'toko',uid,'harian');return{offline:true,
    watch:(a,b,next,err)=>onSnapshot(query(col,where('date','>=',a),where('date','<=',b)),{includeMetadataChanges:true},s=>next(s.docs.map(d=>[d.id,d.data()]),s.metadata.fromCache),err),
    all:async()=>(await getDocsFromServer(col)).docs.map(d=>[d.id,d.data()]),
    put:(d,x)=>setDoc(doc(col,d),x),del:d=>deleteDoc(doc(col,d))}};
  return{onUser:f=>onAuthStateChanged(auth,u=>f(u?{...store(u.uid),name:u.displayName,email:u.email}:null)),signIn:(e,p)=>signInWithEmailAndPassword(auth,e,p),signUp:(e,p)=>createUserWithEmailAndPassword(auth,e,p),setName:n=>updateProfile(auth.currentUser,{displayName:n}),reset:e=>sendPasswordResetEmail(auth,e),signOut:()=>signOut(auth)};
}
