
let chart;

function renderChart(){

getAllSets(sets=>{

const days=[0,0,0,0,0,0,0];

sets.forEach(s=>{

const d = new Date(s.date).getDay();

days[d]+= s.weight*s.reps;

});

const ctx=document.getElementById("volumeChart");

if(!ctx) return;

if(chart) chart.destroy();

chart=new Chart(ctx,{
type:"bar",
data:{
labels:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],
datasets:[{label:"Volume",data:days}]
}
});

});

}
