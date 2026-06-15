let chartLabels = [];
let chartData = [];

const ctx =
document.getElementById('powerChart');

const powerChart =
new Chart(ctx, {

type:'line',

data:{
labels:chartLabels,

datasets:[{
label:'Power (W)',
data:chartData
}]
},

options:{
responsive:true
}

});

function calculatePower(){

let voltage = 230;

let current =
Number(
document.getElementById(
"inputCurrent"
).value
);

let power =
(voltage * current);

let energy =
(power * 5 / 1000);

document.getElementById(
"voltage"
).innerHTML =
voltage + " V";

document.getElementById(
"current"
).innerHTML =
current + " A";

document.getElementById(
"power"
).innerHTML =
power.toFixed(2) + " W";

document.getElementById(
"energy"
).innerHTML =
energy.toFixed(2) + " kWh";

if(power > 2000){

document.getElementById(
"alert"
).innerHTML =
"⚠ High Power Consumption";

}
else{

document.getElementById(
"alert"
).innerHTML =
"✅ Normal Consumption";

}

let time =
new Date().toLocaleTimeString();

chartLabels.push(time);

chartData.push(power);

powerChart.update();

}
function changeImage(){
    document.getElementById("myImage").src = "dog.jpg";
}