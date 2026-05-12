let userscore=0;
let compscore=0;
const choices  = document.querySelectorAll(".choice");

const msg =document.querySelector("#msg");
const userscorepara=document.querySelector("#userscore");
const compscorepara=document.querySelector("#compscore");
   const genComputerchoice = () => {

    const options = ["rock" , "paper", "scissor"];
    const ranIdx = Math.floor(Math.random()*3);
        return options[ranIdx];
   }

  const drawGame = () =>{
    console.log("game was draw :(");
     msg.innerText="It's a  draw";
     msg.style.backgroundColor="black";
  };
  const showwinner=(userwin ,userchoice , Compchoice)=>{
    if(userwin){
       userscore++;
       userscorepara.innerText=userscore;
   msg.innerText=`You Win ! Your ${userchoice} beats ${Compchoice}`;
   msg.style.backgroundColor="green";
    }
    else{
       compscore++;
              compscorepara.innerText=compscore;

  msg.innerText=`You Lose !${Compchoice} beats ${userchoice}`;      
     msg.style.backgroundColor="red";
    }
  };

const playgame = (userchoice)=>{
console.log("user choice = " , userchoice);
const Compchoice = genComputerchoice();
console.log("comp choice = " , Compchoice);

// GENERATE COMPUTER CHOICE
if(userchoice===Compchoice){
drawGame ();
}
else{
    let userwin= true;
    if(userchoice==="rock"){
        userwin=Compchoice==="paper"? false:true;
    }else if(userchoice==="paper"){
        userwin=Compchoice==="scissor" ? false :true;
    } else{
        userwin=Compchoice==="rock"?false : true;
    }
    showwinner(userwin , userchoice,Compchoice);
}
};


choices.forEach((choice)=> {
    
    choice.addEventListener("click", ()=>{
        const userchoice=choice.getAttribute("id");
        console.log("choice was clicked" , userchoice);
        playgame(userchoice);
    });
} );