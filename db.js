
let db;

const request = indexedDB.open("workoutDB",1);

request.onupgradeneeded = e=>{

db = e.target.result;

db.createObjectStore("sets",{keyPath:"id",autoIncrement:true});

};

request.onsuccess = e=>{
db = e.target.result;
renderRecent();
};

function addSet(set){

const tx = db.transaction("sets","readwrite");
tx.objectStore("sets").add(set);

}

function getAllSets(callback){

const tx = db.transaction("sets","readonly");

const req = tx.objectStore("sets").getAll();

req.onsuccess = ()=>callback(req.result);

}

function clearAll(){

const tx = db.transaction("sets","readwrite");

tx.objectStore("sets").clear();

}
