/* Local records never leave the device unless the configured receiver confirms a submission. */
window.MedienStore = (() => {
 const DB='medien-klasse2-v1',BACKUP='medien-backup-v1',ACTIVE='medien-active-v1';let dbPromise;
 const copy=value=>JSON.parse(JSON.stringify(value));
 function open(){if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>r.result.createObjectStore('records',{keyPath:'id'});r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(new Error('Speicher ist blockiert.'));});return dbPromise}
 function backup(record){try{localStorage.setItem(BACKUP,JSON.stringify(record));return true}catch{return false}}
 async function put(record){const snapshot=copy(record);let backed=backup(snapshot);try{const db=await open();await new Promise((resolve,reject)=>{const t=db.transaction('records','readwrite');t.objectStore('records').put(snapshot);t.oncomplete=resolve;t.onerror=()=>reject(t.error);t.onabort=()=>reject(t.error)});return true}catch(e){if(backed)return true;throw e}}
 async function all(){let rows=[];try{const db=await open();rows=await new Promise((resolve,reject)=>{const r=db.transaction('records').objectStore('records').getAll();r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}catch{}try{const b=JSON.parse(localStorage.getItem(BACKUP)||'null');if(b&&b.version===1&&b.id&&Array.isArray(b.scenes)){const n=rows.findIndex(r=>r.id===b.id);if(n<0)rows.push(b);else if(rows[n].revision<=b.revision)rows[n]=b}}catch{}return rows.sort((a,b)=>b.updated-a.updated)}
 function active(id){try{if(id===null)localStorage.removeItem(ACTIVE);else if(id!==undefined)localStorage.setItem(ACTIVE,id);return localStorage.getItem(ACTIVE)}catch{return null}}
 return {put,all,active,backup,copy};
})();
