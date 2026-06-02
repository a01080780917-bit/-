const regionData={
"동구":5,
"서구":10,
"유성구":15,
"대덕구":20,
"중구":25
};

function playBeep(){
const audioContext=new(window.AudioContext||window.webkitAudioContext)();
const oscillator=audioContext.createOscillator();
oscillator.type="sine";
oscillator.frequency.setValueAtTime(1000,audioContext.currentTime);
oscillator.connect(audioContext.destination);
oscillator.start();
setTimeout(()=>oscillator.stop(),1000);
}

function startAlarm(){
const region=document.getElementById("region").value;

if(region===""){
alert("지역을 선택하세요.");
return;
}

const delay=regionData[region];

document.getElementById("result").innerHTML=`선택 지역 : ${region}`;

let timeLeft=delay;

document.getElementById("timer").innerHTML=`${timeLeft}초`;

const countdown=setInterval(()=>{
timeLeft--;
document.getElementById("timer").innerHTML=`${timeLeft}초`;

if(timeLeft<=0){
clearInterval(countdown);
document.getElementById("timer").innerHTML="🔔 알림 발생!";
playBeep();
}
},1000);
}