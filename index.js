// Завдання 1
document.getElementById('startTimer').onclick = () => {
  let count = 0;
  const out = document.getElementById('timerOutput');
  const interval = setInterval(()=>{
    count++;
    out.textContent += "Повідомлення " + count + "\n";
    if(count===5) clearInterval(interval);
  },1000);
};

// Завдання 2
document.getElementById('startAnim').onclick = () => {
  let pos = 0;
  const b1=document.getElementById('box1');
  const b2=document.getElementById('box2');
  setInterval(()=>{
    pos+=5;
    b1.style.left = pos + 'px';
    b2.style.top = pos + 'px';
  },200);
};

// Завдання 3
let score=0, time=10, gameInterval=null, timeInterval=null;
const gameBox=document.getElementById('gameBox');
document.getElementById('startGame').onclick = ()=>{
  score=0; time=10;
  document.getElementById('score').textContent=score;
  document.getElementById('timeLeft').textContent=time;

  gameInterval=setInterval(()=>{
    const x=Math.random()*300;
    const y=Math.random()*100;
    gameBox.style.transform = `translate(${x}px,${y}px)`;
  },500);

  timeInterval=setInterval(()=>{
    time--;
    document.getElementById('timeLeft').textContent=time;
    if(time===0){ clearInterval(gameInterval); clearInterval(timeInterval); }
  },1000);
};

gameBox.onclick = ()=>{ score++; document.getElementById('score').textContent=score; };

// Завдання 4
document.getElementById('startTimeout').onclick = () =>{
  const sec = Number(document.getElementById('secondsInput').value);
  if(!sec) return;
  setTimeout(()=>{
    document.getElementById('timeoutMsg').textContent="Час вийшов!";
  }, sec*1000);
};
