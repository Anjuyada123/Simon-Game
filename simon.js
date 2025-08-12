let gameseq=[];
let userseq=[];

let btns=["yellow","red","purple","green"];  //aaray

let started=false;
let level=0;

let h2=document.querySelector("h2");

document.addEventListener("keypress",function(){
    if(started==false){
        console.log("game started");
        started=true;

        levelUp();
    }
});

function btnFlash(btn){  //white color
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");},250);
    };  


    function userflash(btn){  //yellowgreem color that is pressed by user
        btn.classList.add("userflash");
        setTimeout(function(){
            btn.classList.remove("userflash");},250);
        };  



function levelUp(){
    userseq=[];
    level++;
    h2.innerText=`Level ${level}`;
//random button
    let randIdx=Math.floor(Math.random()*3);
    let randcolor=btns[randIdx];
    let randBtn=document.querySelector(`.${randcolor}`);
    gameseq.push(randcolor); //gameseq m color add hoga
    console.log(gameseq);
    btnFlash(randBtn);
}

function checkans(idx){
   //console.log("curr level :", level);

   if(userseq[idx]==gameseq[idx]){
     if(userseq.length==gameseq.length){
        setTimeout(levelUp,1000);
     }
   }else{
    h2.innerHtml=`Game Over! Your score was <b> ${level} <\b> <br> Press any key to start`;
    
    document.querySelector("body").style.backgroundColor="red";
    setTimeout(function(){
        document.querySelector("body").style.backgroundColor="white";
    },150)
    restart();
   }
}



function btnPress(){
    let btn=this;
    userflash(btn);

    usercolor=btn.getAttribute("id");
    userseq.push(usercolor);

    checkans(userseq.length-1);
}

let allbtn=document.querySelectorAll(".btn");
for(btn of allbtn){
    btn.addEventListener("click",btnPress);
}


function restart(){
    started=false;
    gameseq=[];
    userseq=[];
    level=0;
}