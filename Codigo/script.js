const TRUE_FALSE=["Verdadeiro","Falso"];
const Q={
 easy:[
  ["Verdadeiro ou falso?\n6 > 9","Falso",TRUE_FALSE],
  ["Verdadeiro ou falso?\n6 < 2","Falso",TRUE_FALSE],
  ["Verdadeiro ou falso?\n43 + 60 = 130","Falso",TRUE_FALSE],
  ["Qual o próximo número?\n2 – 4 – 8 – 14 – ?","22",["8","22","18","16"]],
  ["Verdadeiro ou falso?\n20 × 100 = 20000","Falso",TRUE_FALSE],
  ["Qual o próximo número?\n2 – 3 – 5 – 8 – 12 – ?","17",["17","30","20","15"]],
  ["Verdadeiro ou falso?\n12 = 3 × 4","Verdadeiro",TRUE_FALSE],
  ["Verdadeiro ou falso?\n150 ÷ 90 = 30","Falso",TRUE_FALSE],
  ["Verdadeiro ou falso?\n6 < 9","Verdadeiro",TRUE_FALSE],
  ["Qual o próximo número?\n5 – 9 – 13 – 17 – ?","21",["23","24","20","21"]],
  ["Qual o próximo número?\n3 – 6 – 9 – 12 – ?","15",["13","14","15","18"]],
  ["Qual a próxima letra?\nB – D – F – H – ?","J",["I","J","K","L"]],
  ["Verdadeiro ou falso?\n7 × 8 = 54","Falso",TRUE_FALSE],
  ["Verdadeiro ou falso?\n45 ÷ 5 = 9","Verdadeiro",TRUE_FALSE],
  ["Há 3 caixas com 4 lápis em cada uma. Você tira 2 lápis. Quantos ficam nas caixas?","10",["8","9","10","12"]],
  ["João chegou antes de Bia, e Bia chegou antes de Davi. Quem chegou por último?","Davi",["João","Bia","Davi","Não dá para saber"]],
  ["Qual destes números é ímpar?","17",["8","12","17","20"]],
  ["Que número completa a igualdade?\n? + 9 = 15","6",["4","5","6","7"]],
  ["Verdadeiro ou falso?\nMetade de 18 é 8.","Falso",TRUE_FALSE],
  ["Uma semana começa na segunda-feira. Que dia vem três dias depois da segunda-feira?","Quinta-feira",["Terça-feira","Quarta-feira","Quinta-feira","Sexta-feira"]]
 ],
 medium:[
  ["Verdadeiro ou falso?\n4² = 2⁴ − 8","Falso",TRUE_FALSE],
  ["Qual o próximo número?\n1 – 4 – 9 – 16 – 25 – ?","36",["36","40","42","48"]],
  ["Qual a próxima letra?\nA – C – F – J – O – ?","U",["S","T","U","V"]],
  ["Verdadeiro ou falso?\n4⁴ − 5 > 2³ + 2","Verdadeiro",TRUE_FALSE],
  ["Verdadeiro ou falso?\n5² + 3³ < 60","Verdadeiro",TRUE_FALSE],
  ["Qual o próximo número?\n2 – 6 – 10 – 20 – 30 – ?","40",["36","40","42","48"]],
  ["Qual a próxima letra?\nA – C – E – G – ?","I",["H","I","J","K"]],
  ["Verdadeiro ou falso?\n3² = 2⁴ − 7","Verdadeiro",TRUE_FALSE],
  ["Qual o próximo número?\n1 – 1 – 2 – 3 – 5 – 8 – ?","13",["11","12","13","15"]],
  ["Verdadeiro ou falso?\n3² = 5⁴ − 7","Falso",TRUE_FALSE],
  ["Qual o próximo número?\n4 – 7 – 13 – 22 – 34 – ?","49",["46","48","49","52"]],
  ["Um jogo custa R$ 80 e recebe 25% de desconto. Qual é o preço com desconto?","R$ 60",["R$ 20","R$ 55","R$ 60","R$ 65"]],
  ["Verdadeiro ou falso?\n2³ × 3 = 24","Verdadeiro",TRUE_FALSE],
  ["Uma caixa tem 15 peças. Há duas peças azuis para cada três vermelhas, e não há outras cores. Quantas são azuis?","6",["3","5","6","9"]],
  ["Todo quadrado tem quatro lados. Um triângulo tem três lados. Um triângulo pode ser um quadrado?","Não",["Sim","Não"]],
  ["Verdadeiro ou falso?\n1/3 + 1/6 = 1/2","Verdadeiro",TRUE_FALSE],
  ["Ana, Beto e Caio escolheram uma cor diferente entre azul, verde e vermelho. Ana escolheu verde. Beto não escolheu vermelho. Qual cor Caio escolheu?","Vermelho",["Azul","Verde","Vermelho","Não dá para saber"]],
  ["A média de três números é 12. Dois deles são 8 e 13. Qual é o terceiro?","15",["12","13","14","15"]],
  ["Um relógio adianta 5 minutos por hora. Ele foi acertado às 8h. Que horas ele marca quando são 12h de verdade?","12h20",["12h05","12h15","12h20","12h25"]],
  ["Quantos múltiplos de 4 existem de 1 a 30, incluindo os extremos?","7",["6","7","8","9"]]
 ],
 hard:[
  ["Verdadeiro ou falso?\n(64 ÷ 8)² − (5 × 6) = 34","Verdadeiro",TRUE_FALSE],
  ["Qual o próximo número?\n2 – 5 – 11 – 23 – 47 – ?","95",["93","94","95","97"]],
  ["Qual o próximo número?\n3 – 9 – 27 – 81 – ?","243",["162","189","243","324"]],
  ["Qual a próxima letra?\nA – D – G – J – ?","M",["K","L","M","N"]],
  ["Verdadeiro ou falso?\n(18 ÷ 3)³ − 5 > 30","Verdadeiro",TRUE_FALSE],
  ["Verdadeiro ou falso?\n(36 ÷ 6)² − 10 = 26","Verdadeiro",TRUE_FALSE],
  ["Qual a próxima letra?\nZ – W – T – Q – ?","N",["M","N","O","P"]],
  ["Qual a próxima letra?\nA – C – F – J – O – ?","U",["T","U","V","W"]],
  ["Qual o próximo número?\n1 – 4 – 10 – 19 – 31 – ?","46",["42","44","46","48"]],
  ["Qual o próximo número?\n1 – 2 – 6 – 24 – 120 – ?","720",["240","360","600","720"]],
  ["Num grupo, 18 pessoas jogam xadrez, 14 jogam damas, e 6 jogam os dois. Quantas jogam pelo menos um dos dois?","26",["20","24","26","32"]],
  ["Uma sacola tem 3 fichas azuis e 2 vermelhas. Se você tirar duas ao acaso, sem devolver a primeira, qual é a chance de ambas serem azuis?","3/10",["1/5","3/10","2/5","9/25"]],
  ["Qual é o menor inteiro positivo que deixa resto 2 na divisão por 3 e resto 3 na divisão por 5?","8",["5","8","13","23"]],
  ["Um número de dois algarismos tem soma dos algarismos igual a 11. Ao inverter os algarismos, o número aumenta em 27. Qual é o número original?","47",["38","47","56","74"]],
  ["Quantos códigos de 3 algarismos diferentes podem ser formados com 1, 2, 3, 4 e 5?","60",["15","30","60","125"]],
  ["Verdadeiro ou falso?\nTodo número divisível por 6 e por 9 também é divisível por 18.","Verdadeiro",TRUE_FALSE],
  ["Uma equipe de 4 pessoas termina uma tarefa em 6 horas. Se todas trabalham no mesmo ritmo, em quanto tempo uma equipe de 8 pessoas termina a mesma tarefa?","3 horas",["2 horas","3 horas","4 horas","12 horas"]],
  ["Um produto de R$ 100 sobe 20% e depois cai 20% sobre o novo preço. Qual é o preço final?","R$ 96",["R$ 92","R$ 96","R$ 100","R$ 104"]],
  ["Somente uma pessoa pegou a chave. Ana diz: “Foi Beto”. Beto diz: “Foi Caio”. Caio diz: “Não fui eu”. Se exatamente duas falas são verdadeiras, quem pegou a chave?","Beto",["Ana","Beto","Caio","Não dá para saber"]],
  ["Qual é a soma dos números inteiros de 1 a 30?","465",["435","450","465","480"]]
 ]
};
const PLAYER_ICONS=[
 [59.09091,2.09644], [5.11364,2.09644], [11.78977,2.09644], [18.60795,2.09644], [25.28409,2.09644], [32.10227,2.09644], [38.92045,2.09644], [45.59659,2.09644], [52.41477,2.09644],
 [59.09091,7.02306], [5.11364,7.02306], [11.78977,7.02306], [18.60795,7.02306], [25.28409,7.02306], [32.10227,7.02306], [38.92045,7.02306], [45.59659,7.02306], [52.41477,7.02306],
 [59.09091,11.94969], [5.11364,11.94969], [11.78977,11.94969], [18.60795,11.94969], [25.28409,11.94969], [32.10227,11.94969], [38.92045,11.94969], [45.59659,11.94969], [52.41477,11.94969],
 [59.09091,16.98113], [5.11364,16.98113], [11.78977,16.98113], [18.60795,16.98113], [25.28409,16.98113], [32.10227,16.98113], [38.92045,16.98113], [45.59659,16.98113], [52.41477,16.98113],
 [59.09091,22.01258], [5.11364,22.01258], [11.78977,22.01258], [18.60795,22.01258], [25.28409,22.01258], [32.10227,22.01258], [38.92045,22.01258], [45.59659,22.01258], [52.41477,22.01258],
 [59.09091,26.9392], [5.11364,26.9392], [11.78977,26.9392], [18.60795,26.9392], [25.28409,26.9392], [32.10227,26.9392], [38.92045,26.9392], [45.59659,26.9392], [52.41477,26.9392],
 [59.09091,31.86583], [5.11364,31.86583], [11.78977,31.86583], [18.60795,31.86583], [25.28409,31.86583], [32.10227,31.86583], [38.92045,31.86583], [45.59659,31.86583], [52.41477,31.86583],
 [59.09091,36.89727], [5.11364,36.89727], [11.78977,36.89727], [18.60795,36.89727], [25.28409,36.89727], [32.10227,36.89727], [38.92045,36.89727], [45.59659,36.89727], [52.41477,36.89727]
];
const DIFFICULTIES={easy:"Fácil",medium:"Médio",hard:"Difícil"};
const DICE_PIPS=[["mc"],["tl","br"],["tl","mc","br"],["tl","tr","bl","br"],["tl","tr","mc","bl","br"],["tl","tr","ml","mr","bl","br"]];
const CARDS={
 leg:{n:"Perna presa",c:3,d:"perde a próxima jogada"},
 dice:{n:"Dado pesado",c:3,d:"joga 2 dados e fica com o menor"},
 hill:{n:"Ladeira",c:4,d:"volta 2 casas"},
 trap:{n:"Pergunta traiçoeira",c:2,d:"responde a próxima com 1 nível acima"},
 rob:{n:"Assalto",c:3,d:"perde 2 moedas"}
};
const get=id=>document.getElementById(id);
const app=get("app");
const track=get("track");
const stage=document.querySelector(".game-stage");
const reducedMotion=matchMedia("(prefers-reduced-motion: reduce)");
const stackedLayout=matchMedia("(max-width: 48rem)");
let actionFirstOnPhone=false;
let P=[],order=[],cur=0,used={easy:[],medium:[],hard:[]},queue=[],grp=[],rolls={},ri=0;
const rnd=n=>Math.floor(Math.random()*n);
const lvl=p=>p<=8?"easy":p<=16?"medium":"hard";

const spaces=Array.from({length:25},(_,pos)=>{
 const row=Math.floor(pos/5);
 const offset=pos%5;
 const column=row%2?5-offset:1+offset;
 const direction=pos===24?"":offset===4?"down":row%2?"left":"right";
 const zone=pos===0?"start":pos===24?"finish":lvl(pos);
 return {pos,area:`grid-area:${row+1}/${column}`,direction,zone};
});

function dieFace(n){
 return `<span class="die-face" aria-hidden="true">${DICE_PIPS[n-1].map(pip=>`<span class="${pip}"></span>`).join("")}</span>`;
}

function placeActionPanel(){
 const first=stackedLayout.matches&&actionFirstOnPhone?app:track;
 if(stage.firstElementChild!==first)stage.prepend(first);
}

function show(html,{phoneActionFirst=false}={}){
 actionFirstOnPhone=phoneActionFirst;
 placeActionPanel();
 app.innerHTML=html;
 const heading=app.querySelector("h1, h2");
 if(!heading)return;
 heading.tabIndex=-1;
 heading.focus({preventScroll:true});

 if(stackedLayout.matches&&phoneActionFirst){
  const bounds=app.getBoundingClientRect();
  if(bounds.top<0||bounds.bottom>innerHeight)app.scrollIntoView({block:"start"});
  return;
 }
 const bounds=heading.getBoundingClientRect();
 if(bounds.bottom<0||bounds.top>=innerHeight)heading.scrollIntoView({block:"nearest"});
}

function home(){
 stage.dataset.view="home";
 track.hidden=true;
 track.replaceChildren();
 show(`<h1>Logic<br><em>Boardgame</em></h1>
  <p>Role o dado, resolva desafios de lógica e seja o primeiro a chegar à casa 24.</p>
  <div class="home-actions">
   <button id="b">Começar <span class="arrow" aria-hidden="true">→</span></button>
   <button type="button" class="opt bank-open" id="bank-open" aria-haspopup="dialog">Perguntas e gabarito</button>
  </div>
  ${questionBankMarkup()}`);
 get("b").onclick=names;
 setupQuestionBank();
}

function questionBankMarkup(){
 const levels=Object.entries(DIFFICULTIES).map(([level,label])=>`<option value="${level}">${label}</option>`).join("");
 return `<dialog class="question-bank" id="question-bank" aria-labelledby="bank-title">
  <header class="bank-header">
   <div class="bank-title-row"><h2 id="bank-title">Perguntas e gabarito</h2><button class="opt" id="bank-close" type="button">Fechar</button></div>
   <div class="bank-tools">
    <label for="bank-level">Nível <select id="bank-level"><option value="">Todos</option>${levels}</select></label>
    <button class="opt" id="bank-key" type="button">Mostrar gabarito</button>
   </div>
  </header>
  <div class="bank-stage">
   <article id="bank-card" aria-live="polite" aria-atomic="true"></article>
   <nav class="bank-navigation" id="bank-navigation" aria-label="Navegação do baralho">
    <button class="opt" id="bank-prev" type="button">Anterior</button>
    <button id="bank-next" type="button">Próxima</button>
   </nav>
   <ol class="bank-key-list" id="bank-key-list" hidden></ol>
  </div>
 </dialog>`;
}

function shuffledQuestionDeck(){
 return Object.entries(Q).flatMap(([level,questions])=>{
  const cards=questions.map(([prompt,answer,options])=>({level,prompt,answer,options}));
  for(let i=cards.length-1;i>0;i--){
   const j=rnd(i+1);
   [cards[i],cards[j]]=[cards[j],cards[i]];
  }
  return cards;
 });
}

function setupQuestionBank(){
 const dialog=get("question-bank");
 const filter=get("bank-level");
 const keyButton=get("bank-key");
 const card=get("bank-card");
 const navigation=get("bank-navigation");
 const keyList=get("bank-key-list");
 const prev=get("bank-prev");
 const next=get("bank-next");
 let deck=[],cards=[],index=0,showKey=false;
 const badge=level=>`<span class="badge ${level}">${DIFFICULTIES[level]}</span>`;

 function render(){
  card.hidden=navigation.hidden=showKey;
  keyList.hidden=!showKey;
  keyButton.textContent=showKey?"Voltar ao baralho":"Mostrar gabarito";
  if(showKey){
   keyList.innerHTML=cards.map(({level,prompt,answer})=>`<li>
    ${badge(level)}<p class="bank-prompt">${safeText(prompt)}</p>
    <p class="bank-answer">Resposta: ${safeText(answer)}</p>
   </li>`).join("");
   return;
  }
  keyList.replaceChildren();
  const {level,prompt,answer,options}=cards[index];
  card.className=`bank-card ${level}`;
  card.innerHTML=`<div class="bank-card-meta">${badge(level)}<span class="bank-count">Carta ${index+1} de ${cards.length}</span></div>
   <p class="bank-prompt">${safeText(prompt)}</p>
   <ul class="bank-options" role="list">${options.map(option=>`<li>${safeText(option)}</li>`).join("")}</ul>
   <p class="bank-answer" id="bank-answer" hidden>Resposta: ${safeText(answer)}</p>
   <button class="opt bank-reveal" id="bank-reveal" type="button" aria-controls="bank-answer" aria-expanded="false">Ver resposta</button>`;
  const reveal=get("bank-reveal");
  const answerLine=get("bank-answer");
  reveal.onclick=()=>{
   answerLine.hidden=!answerLine.hidden;
   reveal.setAttribute("aria-expanded",String(!answerLine.hidden));
   reveal.textContent=answerLine.hidden?"Ver resposta":"Ocultar resposta";
  };
  prev.disabled=index===0;
  next.disabled=index===cards.length-1;
 }

 function applyFilter(){
  cards=filter.value?deck.filter(card=>card.level===filter.value):deck;
  index=0;
  render();
  dialog.scrollTop=0;
 }
 get("bank-open").onclick=()=>{
  deck=shuffledQuestionDeck();
  filter.value="";
  showKey=false;
  applyFilter();
  dialog.showModal();
 };
 get("bank-close").onclick=()=>dialog.close();
 filter.onchange=applyFilter;
 keyButton.onclick=()=>{
  showKey=!showKey;
  render();
  dialog.scrollTop=0;
 };
 prev.onclick=()=>{index--;render();dialog.scrollTop=0;};
 next.onclick=()=>{index++;render();dialog.scrollTop=0;};
}

function names(){
 stage.dataset.view="setup";
 const fields=Array.from({length:4},(_,index)=>{
  const i=index+1;
  return `<div class="field"><label for="n${i}">Jogador ${i}${i>2?" <small>· opcional</small>":""}</label>
   <div class="player-entry">
    <button class="opt avatar-trigger" type="button" data-player-icon="${index}" aria-haspopup="dialog" aria-label="Escolher ícone do jogador ${i}">${tokenMarkup(index,null,false)}</button>
    <input id="n${i}" maxlength="14" placeholder="Nome" autocomplete="off">
   </div></div>`;
 }).join("");
 show(`<h2>Jogadores</h2><p>Informe pelo menos 2 nomes. Selecione a peça ao lado do nome para escolher um ícone.</p>
  <div class="hand"><div class="fields">${fields}</div>
   <p id="err" role="status"></p><button id="go" type="button">Continuar</button>
  </div>
  <dialog class="icon-picker" id="icon-picker" aria-labelledby="icon-title">
   <h2 id="icon-title">Escolher ícone</h2>
   <div class="icon-options">${PLAYER_ICONS.map((_,i)=>`
    <button class="opt icon-choice" type="button" data-icon="${i}" aria-label="Ícone ${i+1}" aria-pressed="false">${iconImage(i)}</button>`).join("")}
   </div>
   <div class="icon-actions">
    <button class="opt" id="icon-number" type="button">Usar número</button>
    <button class="opt" id="icon-close" type="button">Fechar</button>
   </div>
  </dialog>`);
 const picks=Array(4).fill(null);
 setupIconPicker(picks);
 const inputs=[1,2,3,4].map(i=>get("n"+i));
 function startGame(){
  const players=inputs.map((input,i)=>({n:input.value.trim(),icon:picks[i],pos:0,coins:0,cards:[]})).filter(player=>player.n);
  if(players.length<2){
   get("err").textContent="Informe pelo menos 2 jogadores.";
   return;
  }
  P=players;
  queue=[P.map((_,i)=>i)];
  order=[];
  nextRound();
 }
 get("go").onclick=startGame;
 inputs.forEach(input=>{
  input.onkeydown=event=>{
   if(event.key!=="Enter"||event.isComposing)return;
   event.preventDefault();
   startGame();
  };
 });
}

function setupIconPicker(picks){
 const dialog=get("icon-picker");
 const openers=app.querySelectorAll("[data-player-icon]");
 const choices=app.querySelectorAll("[data-icon]");
 let slot=0;
 openers.forEach(button=>button.onclick=()=>{
  slot=Number(button.dataset.playerIcon);
  get("icon-title").textContent=`Ícone do jogador ${slot+1}`;
  choices.forEach((choice,i)=>{
   choice.disabled=picks.includes(i)&&picks[slot]!==i;
   choice.setAttribute("aria-pressed",String(picks[slot]===i));
  });
  dialog.showModal();
 });
 function choose(icon){
  picks[slot]=icon;
  openers[slot].innerHTML=tokenMarkup(slot,icon,false);
  const selected=icon===null?"peça numerada":`ícone ${icon+1}`;
  openers[slot].setAttribute("aria-label",`Alterar ícone do jogador ${slot+1}, ${selected}`);
  dialog.close();
 }
 choices.forEach((choice,i)=>choice.onclick=()=>choose(i));
 get("icon-number").onclick=()=>choose(null);
 get("icon-close").onclick=()=>dialog.close();
}

function nextRound(){
 while(queue.length&&queue[0].length===1)order.push(queue.shift()[0]);
 if(!queue.length){
  cur=0;
  return turn();
 }
 grp=queue[0];
 rolls={};
 ri=0;
 rollUI();
}

function rollControls(heavy=false){
 const diceIds=heavy?["d","d2"]:["d"];
 const dice=diceIds.map((id,i)=>`<div class="die" id="${id}" role="img" aria-label="Dado${heavy?` ${i+1}`:""} pronto para lançar">${dieFace(5)}</div>`).join("");
 return `<div class="roll-controls">
  <div class="dice-tray${heavy?" dice-tray--pair":""}">${dice}</div>
  <button id="r">${heavy?"Lançar 2 dados":"Lançar dado"}</button>
 </div>`;
}

function rollUI(){
 const player=grp[ri];
 show(`<h2>Definir a ordem</h2>
  <p>${grp.length<P.length?"Desempate. ":""}Vez de <b>${playerName(player)}</b> lançar o dado.</p>${rollControls()}`);
 get("r").onclick=()=>spin(1,([n])=>{
  rolls[player]=n;
  setTimeout(()=>{
   if(++ri<grp.length)return rollUI();
   const by={};
   grp.forEach(i=>(by[rolls[i]]=by[rolls[i]]||[]).push(i));
   const subs=Object.keys(by).map(Number).sort((a,b)=>b-a).map(k=>by[k]);
   queue.shift();
   queue.unshift(...subs);
   show(`<h2>Resultado</h2><div class="roll-results">${grp.map(i=>`<div><span>${playerName(i)}</span><strong>${rolls[i]} no dado</strong></div>`).join("")}</div>
    ${subs.some(group=>group.length>1)?"<p>Os jogadores empatados lançam o dado novamente.</p>":""}
    <button id="c">Continuar</button>`);
   get("c").onclick=nextRound;
  },900);
 });
}

function spin(count,callback){
 get("r").disabled=true;
 const dice=count===2?[get("d"),get("d2")]:[get("d")];
 const dieName=i=>count===2?`Dado ${i+1}`:"Dado";
 function finish(){
  const results=dice.map((die,i)=>{
   const value=1+rnd(6);
   die.innerHTML=dieFace(value);
   die.setAttribute("aria-label",`${dieName(i)}: ${value}`);
   return value;
  });
  callback(results);
 }
 if(reducedMotion.matches){
  finish();
  return;
 }
 dice.forEach((die,i)=>die.setAttribute("aria-label",`${dieName(i)} em lançamento`));
 let frames=0;
 const timer=setInterval(()=>{
  if(++frames===10){
   clearInterval(timer);
   finish();
   return;
  }
  dice.forEach(die=>die.innerHTML=dieFace(1+rnd(6)));
 },80);
}

function safeText(value){
 const entities={"&":"&amp;","<":"&lt;",">":"&gt;"};
 return value.replace(/[&<>]/g,char=>entities[char]);
}

function playerName(i){return safeText(P[i].n);}

function iconImage(icon){
 const [x,y]=PLAYER_ICONS[icon];
 return `<span class="avatar-image" style="--sprite-x:${x}%;--sprite-y:${y}%" aria-hidden="true"></span>`;
}

function tokenMarkup(index,icon,active){
 const hasIcon=icon!==null;
 return `<span class="token token-${index}${active?" active":""}${hasIcon?" has-icon":""}" aria-hidden="true">${hasIcon?iconImage(icon):index+1}</span>`;
}

function playerToken(i){
 return tokenMarkup(i,P[i].icon,i===order[cur]);
}

function renderBoard(){
 const current=order[cur];
 const cells=spaces.map(({pos,area,direction,zone})=>{
  const label=pos===0?"Início":pos===24?"Chegada":"";
  const occupants=order.filter(i=>P[i].pos===pos);
  const tokens=occupants.map(i=>`${playerToken(i)}<span class="sr-only"> ${playerName(i)}</span>`).join("");
  return `<li class="track-cell ${direction} ${zone}${occupants.includes(current)?" current":""}" style="${area}"${occupants.includes(current)?' aria-current="location"':""}>
   <span class="track-label"><span class="sr-only">Casa </span>${pos}${label?`<small>${label}</small>`:`<span class="sr-only"> ${DIFFICULTIES[zone]}</span>`}</span>
   <span class="track-tokens">${tokens}</span>
  </li>`;
 }).join("");
 const scores=order.map(i=>{
  const active=i===current;
  return `<li class="chip${active?" on":""}">${playerToken(i)}
   <strong>${playerName(i)}</strong>
   <span class="stats">Casa ${P[i].pos} · ${P[i].coins} ${P[i].coins===1?"moeda":"moedas"}${active?" · <small>Vez atual</small>":""}</span>
  </li>`;
 }).join("");
 if(track.hidden){
  const legend=Object.entries(DIFFICULTIES).map(([zone,label])=>`<li class="${zone}">${label}</li>`).join("");
  track.innerHTML=`<div class="board-header"><h2 class="track-heading" id="board-heading">Tabuleiro</h2>
   <ul class="track-legend" role="list" aria-label="Dificuldade das casas">${legend}</ul></div>
   <ol class="track-grid" id="track-grid" role="list" aria-label="Casas de 0 a 24"></ol>
   <p class="score-heading">Jogadores</p>
   <button type="button" class="score-toggle" id="score-toggle" aria-controls="player-scores" aria-expanded="false">Jogadores</button>
   <ul class="score" id="player-scores" role="list" aria-label="Jogadores"></ul>`;
  const toggle=get("score-toggle");
  toggle.onclick=()=>toggle.setAttribute("aria-expanded",String(toggle.getAttribute("aria-expanded")==="false"));
  track.hidden=false;
 }
 get("track-grid").innerHTML=cells;
 get("player-scores").innerHTML=scores;
}

function movePlayer(index,destination,onArrival){
 const player=P[index];
 const findToken=()=>track.querySelector(`.track-grid .token-${index}`);
 const finish=()=>{
  player.pos=destination;
  renderBoard();
  onArrival();
 };
 let token=reducedMotion.matches?null:findToken();
 if(player.pos===destination||typeof token?.animate!=="function"){
  finish();
  return;
 }

 const direction=Math.sign(destination-player.pos);
 function hop(){
  if(reducedMotion.matches){
   finish();
   return;
  }
  const from=token.getBoundingClientRect();
  player.pos+=direction;
  renderBoard();
  token=findToken();
  const to=token.getBoundingClientRect();
  const x=from.left-to.left;
  const y=from.top-to.top;
  token.classList.add("in-motion");
  const movement=token.animate([
   {transform:`translate(${x}px, ${y}px)`,easing:"ease-out"},
   {transform:`translate(${x/2}px, ${y/2-8}px) scale(1.1)`,easing:"ease-in"},
   {transform:"translate(0, 0)"}
  ],{duration:150});
  movement.finished.then(()=>{
   token.classList.remove("in-motion");
   if(player.pos===destination)onArrival();
   else hop();
  },finish);
 }
 hop();
}

function nextTurn(){
 cur=(cur+1)%order.length;
 turn();
}

function turn(){
 const index=order[cur];
 const p=P[index];
 stage.dataset.view="play";
 renderBoard();
 if(p.skip){
  p.skip=false;
  show(`<p class="phase">Perna presa</p><h2>${playerName(index)} perdeu a vez</h2><button id="nx">Próximo jogador</button>`);
  get("nx").onclick=nextTurn;
  return;
 }
 const shopIn=3-(p.t||0)%3;
 const hand=p.cards.length?`<div class="hand"><p class="phase">Cartas disponíveis antes de lançar</p>
  ${p.cards.map((key,i)=>`<button class="opt" data-i="${i}">${CARDS[key].n}<br><small>O alvo ${CARDS[key].d}</small></button>`).join("")}</div>`:"";
 show(`<p class="phase">Turno atual</p><h2>Vez de ${playerName(index)}</h2>
  <div class="turn-info"><p id="position">Casa ${p.pos} de 24</p><p>${shopIn===1?"A loja abre neste turno":`Loja em ${shopIn} turnos`}</p></div>
  ${hand}${rollControls(p.heavy)}<p id="move-result" role="status"></p>`);
 const rollButton=get("r");
 app.querySelectorAll("[data-i]").forEach(button=>button.onclick=()=>target(p,+button.dataset.i));
 rollButton.onclick=()=>{
  app.querySelectorAll("[data-i]").forEach(button=>button.disabled=true);
  const heavy=Boolean(p.heavy);
  spin(heavy?2:1,results=>{
   const n=Math.min(...results);
   const message=heavy?`Dados: ${results.join(" e ")}. Vale ${n}.`:`Dado: ${n}.`;
   const status=get("move-result");
   const advance=()=>{
    rollButton.disabled=true;
    movePlayer(index,Math.min(24,p.pos+n),()=>{
     get("position").textContent=`Casa ${p.pos} de 24`;
     status.textContent=`${message} Avançou para a casa ${p.pos}.`;
     setTimeout(()=>p.pos>=24?win():card(p),500);
    });
   };
   if(heavy){
    p.heavy=false;
    results.forEach((value,i)=>{
     if(value===n)get(i===0?"d":"d2").classList.add("kept");
    });
   }
   status.textContent=message;
   const steps=Math.min(24-p.pos,n);
   rollButton.textContent=`Avançar ${steps} ${steps===1?"casa":"casas"}`;
   rollButton.onclick=advance;
   rollButton.disabled=false;
   rollButton.focus({preventScroll:true});
   status.scrollIntoView({block:"nearest"});
  });
 };
}

function target(p,i){
 const key=p.cards[i];
 const cardInfo=CARDS[key];
 const options=order.filter(index=>P[index]!==p).map(index=>{
  const opponent=P[index];
  const cost=opponent.pos>=20?1:0;
  return `<button class="opt" data-t="${index}" ${p.coins<cost?"disabled":""}>${playerName(index)} · casa ${opponent.pos}${cost?" · 1 moeda":""}</button>`;
 }).join("");
 show(`<p class="phase">Usar carta</p><h2>${cardInfo.n}</h2>
  <p>Escolha o alvo. Alvos na casa 20 ou acima custam 1 moeda.</p>
  ${options}<button id="bk">Voltar</button>`);
 get("bk").onclick=turn;
 const targets=app.querySelectorAll("[data-t]");
 targets.forEach(button=>button.onclick=()=>{
  targets.forEach(option=>option.disabled=true);
  get("bk").disabled=true;
  const index=+button.dataset.t;
  const opponent=P[index];
  if(opponent.pos>=20)p.coins--;
  p.cards.splice(i,1);
  if(key==="leg")opponent.skip=true;
  if(key==="dice")opponent.heavy=true;
  if(key==="trap")opponent.trap=true;
  if(key==="rob")opponent.coins=Math.max(0,opponent.coins-2);
  const destination=key==="hill"?Math.max(0,opponent.pos-2):opponent.pos;
  movePlayer(index,destination,()=>{
   show(`<h2>${cardInfo.n}</h2><p>${playerName(order[cur])} usou a carta em ${playerName(index)}. O alvo ${cardInfo.d}.</p>
    <button id="c">Continuar</button>`);
   get("c").onclick=turn;
  });
 });
}

function card(p){
 let level=lvl(p.pos);
 if(p.trap){
  level=level==="easy"?"medium":"hard";
  p.trap=false;
 }
 const pool=Q[level];
 let free=pool.map((_,i)=>i).filter(i=>!used[level].includes(i));
 if(!free.length){
  used[level]=[];
  free=pool.map((_,i)=>i);
 }
 const qi=free[rnd(free.length)];
 used[level].push(qi);
 const [question,answer,options]=pool[qi];
 const shuffled=[...options].sort(()=>Math.random()-.5);
 show(`<p class="phase">Vez de ${playerName(order[cur])}</p><h2>Desafio de lógica</h2>
  <span class="badge ${level}">${DIFFICULTIES[level]} · casa ${p.pos}</span>
  <div class="question"><p class="q" id="question">${safeText(question)}</p>
   ${shuffled.map((option,i)=>`<button class="opt" data-answer="${i}" aria-describedby="question">
    <span aria-hidden="true">${"ABCD"[i]}</span><span>${safeText(option)}</span>
   </button>`).join("")}
  </div><p id="move-result" role="status"></p>`,{phoneActionFirst:true});
 const buttons=app.querySelectorAll("[data-answer]");
 buttons.forEach(button=>button.onclick=()=>{
  const right=shuffled[+button.dataset.answer]===answer;
  buttons.forEach(option=>{
   option.disabled=true;
   if(shuffled[+option.dataset.answer]===answer){
    option.classList.add("ok");
    option.firstElementChild.textContent="✓";
   }
  });
  let message;
  const destination=right?p.pos:Math.max(0,p.pos-1);
  if(right){
   const gain={easy:1,medium:2,hard:3}[level];
   p.coins+=gain;
   message=`Acertou! +${gain} ${gain===1?"moeda":"moedas"}.`;
  }else{
   button.classList.add("no");
   button.firstElementChild.textContent="×";
   message=`Errou! Volta 1 casa e fica na casa ${destination}.`;
  }
  get("move-result").textContent=message;
  movePlayer(order[cur],destination,()=>{
   setTimeout(()=>{
    p.t=(p.t||0)+1;
    const result=`<p class="result ${right?"ok":"no"}">${message}</p>`;
    if(p.t%3===0)return shop(p,result);
    show(`<h2>Fim do turno</h2>${result}<p>Loja em ${3-p.t%3} ${p.t%3===2?"turno":"turnos"} de ${playerName(order[cur])}.</p>
     <button id="nx">Próximo jogador</button>`,{phoneActionFirst:true});
    get("nx").onclick=nextTurn;
   },1300);
  });
 });
}

function shop(p,result){
 const full=p.cards.length>=2;
 renderBoard();
 const options=Object.entries(CARDS).map(([key,{n,c,d}])=>`
  <button class="opt" data-k="${key}" ${full||p.coins<c?"disabled":""}><strong><span>${n}</span><span>${c} moedas</span></strong>
   <small>O alvo ${d}</small>
  </button>`).join("");
 show(`<h2>Loja</h2>${result}<p>${p.coins} ${p.coins===1?"moeda":"moedas"} · ${p.cards.length}/2 cartas</p>
  <div class="shop-options">${options}</div><button id="nx">Encerrar turno</button>`,{phoneActionFirst:true});
 app.querySelectorAll("[data-k]").forEach(button=>button.onclick=()=>{
  const key=button.dataset.k;
  p.coins-=CARDS[key].c;
  p.cards.push(key);
  shop(p,`<p class="result ok">Você comprou ${CARDS[key].n}.</p>`);
 });
 get("nx").onclick=nextTurn;
}

function win(){
 show(`<p class="phase">Casa 24 · Chegada</p><h2>${playerName(order[cur])} venceu!</h2>
  <p>Foi o primeiro a chegar ao fim do tabuleiro.</p><button id="a">Jogar novamente</button>`);
 get("a").onclick=()=>{
  used={easy:[],medium:[],hard:[]};
  home();
  window.scrollTo(0,0);
 };
}

stackedLayout.addEventListener("change",placeActionPanel);
home();
