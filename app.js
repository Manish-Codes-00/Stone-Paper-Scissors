let playerScore=document.querySelector(".playerScore");
let compScore=document.querySelector(".compScore");
let msg=document.querySelector("#msg");
let choices=document.querySelectorAll(".choice");
let Pwin=0;
let Cwin=0;

choices.forEach(choice => {
            choice.addEventListener("click",()=>{
                let choiceId=choice.getAttribute("id");
                playGame(choiceId);
            }) 
        });
        
        const compChoice=()=>{
            let options=["paper","rock","scissors"];
            let comp=Math.floor(Math.random() * 3);
            console.log(comp);
            return options[comp];
        }

        const playGame=(player)=>{
            let comp = compChoice();
            let win=true;
            if (player===comp) {
                msg.innerText="The Game has been Drawed";
                msg.style.backgroundColor="rgb(30, 30, 56)";
                win=false;
            }
            else {
                if (player==="rock") {
                win=comp==="paper"? false:true;
            }
                else if (player==="scissors") {
                win=comp==="rock"?false:true;
            }
                else {
                win=comp==="scissors"?false:true;
            }
            checkWin(win,player,comp);
         }
        };
        
        const checkWin=(win,player,comp)=>{
            if (win===false) {
                Cwin++;
                compScore.innerText=`${Cwin}`;
                msg.innerText=`You Loss! ${comp} beats ${player}`;
                msg.style.backgroundColor="red";
            }
            else{
                Pwin++;
                playerScore.innerText=`${Pwin}`;
                msg.innerText=`You Won! ${player} beats ${comp}`;
                msg.style.backgroundColor="green";
            }
        }
