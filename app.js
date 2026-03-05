
const exerciseSelect=document.getElementById("exercise");

EXERCISES.forEach(e=>{

const opt=document.createElement("option");

opt.textContent=e;

exerciseSelect.appendChild(opt);

});

function renderRecent(){

getAllSets(sets=>{

const recent=document.getElementById("recent");

recent.innerHTML="";

sets.slice(-10).reverse().forEach(s=>{

const li=document.createElement("li");

li.textContent=`${s.exercise} — ${s.weight} x ${s.reps}`;

recent.appendChild(li);

});

});

}

document.getElementById("logBtn").onclick=()=>{

const set={

exercise:exerciseSelect.value,

weight:Number(document.getElementById("weight").value),

reps:Number(document.getElementById("reps").value),

date:Date.now()

};

addSet(set);

setTimeout(()=>{

renderRecent();

renderChart();

},200);

};


document.querySelectorAll(".nav button").forEach(btn=>{

btn.onclick=()=>{

document.querySelectorAll(".view").forEach(v=>v.classList.remove("active"));

document.getElementById(btn.dataset.view).classList.add("active");

if(btn.dataset.view==="progressView") renderChart();

};

});


document.getElementById("library").innerHTML=EXERCISES.map(e=>`<li>${e}</li>`).join("");


document.getElementById("resetBtn").onclick=()=>{

if(confirm("Delete all workout data?")){

clearAll();

renderRecent();

}

};


if("serviceWorker" in navigator){

navigator.serviceWorker.register("sw.js");

}
