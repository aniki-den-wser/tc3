let data = [];
fetch('types.json')
.then(response => response.json())
.then(json => { data = json; })
.catch(err => { console.error("JSON読み込みエラー:", err); });

// --- 質問フロー ---
const questions = [
    {id:1, text:"表情が豊かで声も大きく出せる？", yes:"エナジー", no:"Q2"},
    {id:2, text:"表情や声は控えめだけど安定感がある？", yes:"バランス", no:"静的"},
    {id:3, text:"緊張しても即時介入できる？", yes:"即応", no:"Q4"},
    {id:4, text:"慎重に考えてから行動する？", yes:"慎重", no:"共感"},
    {id:5, text:"チームを自分から引っ張る？", yes:"リーダー型", no:"Q6"},
    {id:6, text:"参加者・チームのサポートを重視する？", yes:"支援型", no:"調整型"}
];

let answers = {expression:null, reaction:null, leadership:null};
let currentQ = 0;

const questionText = document.getElementById("question-text");
const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const resultBox = document.getElementById("result");

yesBtn.addEventListener("click", ()=>{handleAnswer("yes");});
noBtn.addEventListener("click", ()=>{handleAnswer("no");});

function handleAnswer(answer){
    let q = questions[currentQ];
    if(currentQ === 0){
        if(answer==="yes"){ answers.expression = "エナジー"; currentQ=2;}
        else{ currentQ++; }
    } else if(currentQ === 1){
        if(answer==="yes"){ answers.expression="バランス"; currentQ=2;}
        else{ answers.expression="静的"; currentQ=2;}
    } else if(currentQ === 2){
        if(answer==="yes"){ answers.reaction="即応"; currentQ=4;}
        else{ currentQ++; }
    } else if(currentQ ===3){
        if(answer==="yes"){ answers.reaction="慎重"; currentQ=4;}
        else{ answers.reaction="共感"; currentQ=4;}
    } else if(currentQ ===4){
        if(answer==="yes"){ answers.leadership="リーダー型";}
        else{ currentQ++; return;}
    } else if(currentQ ===5){
        if(answer==="yes"){ answers.leadership="支援型";}
        else{ answers.leadership="調整型";}
    }
    if(currentQ<questions.length){ questionText.textContent = questions[currentQ].text;}
    else{ showResult(); }
}

function showResult(){
    const found = data.find(d=>d.expression===answers.expression && d.reaction===answers.reaction && d.leadership===answers.leadership);
    if(found){
        resultBox.innerHTML = `<h2>${found.name}</h2>
        <p><strong>特徴:</strong> ${found.features}</p>
        <p><strong>課題:</strong> ${found.challenges}</p>
        <p><strong>アドバイス:</strong> ${found.advice}</p>`;
        resultBox.style.display="block";
        document.getElementById("question-box").style.display="none";
    } else{
        resultBox.innerHTML = `<p>タイプが見つかりませんでした。</p>`;
        resultBox.style.display="block";
        document.getElementById("question-box").style.display="none";
    }
}
