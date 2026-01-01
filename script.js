
let historyData=[];
function deterministicNumber(offset=0){
 const t=Math.floor(Date.now()/60000)+offset;
 let h=0;const s=t.toString();for(let c of s){h=((h<<5)-h+c.charCodeAt(0))|0;}
 return Math.abs(h)%10;
}
function updatePanel(){
 document.getElementById('current').innerText=deterministicNumber(0);
 document.getElementById('prev').innerText=deterministicNumber(-1);
 document.getElementById('next').innerText=deterministicNumber(1);
 document.getElementById('clock').innerText=new Date().toLocaleTimeString();
 const cur=deterministicNumber(0);
 if(historyData[0]!==cur){historyData.unshift(cur);if(historyData.length>50)historyData.pop();renderHistory();}
}
function renderHistory(){
 const ul=document.getElementById('historyList');ul.innerHTML='';
 historyData.forEach((v,i)=>{const li=document.createElement('li');li.innerText=`${i+1}. ${v}`;ul.appendChild(li);});
}
function login(){const v=document.getElementById('keyInput').value.trim();
 if(v===MASTER_KEY){document.getElementById('login').classList.remove('active');document.getElementById('panel').classList.add('active');}
 else{document.getElementById('loginMsg').innerText='Wrong Key';}}
function logout(){document.getElementById('panel').classList.remove('active');document.getElementById('login').classList.add('active');}
setInterval(updatePanel,1000);
