let userscore=0;
let compscore=0;

const  choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userscorepara=document.querySelector("#user-score");
const compscorepara=document.querySelector("#comp-score");

const genCompChoice =()=>{
    const options =["rock","paper","scissors"];
    const randIdx= Math.floor(Math.random()*3);
    return options[randIdx];
};

const drawGame=()=>{
    console.log("Game was draw")
    msg.innerText="Game was draw.Play again!";
};
const showWinner =(userWin)=>{
    if(userWin){
        userscore++
        userscorepara.innerText= userscore;
        msg.innerText="You Win ";
        }else{
        compscore++
        compscorepara.innerText=compscore;
        msg.innerText="You lose ";
    }

};

const playGame =(userChoice)=>{
    console.log("user choice= ",userChoice);
    const compChoice=genCompChoice();
    console.log("comp choice= ", compChoice);

    if( compChoice===userChoice){
        drawGame();
    }else{
    let userWin=true ;
    if (userChoice==="rock"){
        userWin=compChoice==="paper" ? false : true;
    }else if(userChoice==="paper"){
        userWin=compChoice==="scissors" ? false : true;
    }else{
        userWin=compChoice==="rock" ?false: true;
    }
    showWinner(userWin);
    }

};

choices.forEach( (choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id")
    playGame(userChoice);

    });
});