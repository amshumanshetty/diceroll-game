var rand1=Math.random();
rand1=Math.floor(rand1*6);
rand1=rand1+1;

var rand2=Math.random();
rand2=Math.floor(rand2*6);
rand2=rand2+1;

SelectImg();
SelectWinner();

function SelectImg(){
if(rand1===1){
    document.querySelector(".img1").setAttribute("src","images/dice1.png");
}
else if(rand1===2){
    document.querySelector(".img1").setAttribute("src","images/dice2.png");    
}
else if(rand1===3){
    document.querySelector(".img1").setAttribute("src","images/dice3.png");
}

else if(rand1===4){
    document.querySelector(".img1").setAttribute("src","images/dice4.png");
}

else if(rand1===5){
    document.querySelector(".img1").setAttribute("src","images/dice5.png");
}

else if(rand1===6){
    document.querySelector(".img1").setAttribute("src","images/dice6.png");
}


if(rand2===1){
    document.querySelector(".img2").setAttribute("src","images/dice1.png");
}
else if(rand2===2){
    document.querySelector(".img2").setAttribute("src","images/dice2.png");    
}
else if(rand2===3){
    document.querySelector(".img2").setAttribute("src","images/dice3.png");
}

else if(rand2===4){
    document.querySelector(".img2").setAttribute("src","images/dice4.png");
}

else if(rand2===5){
    document.querySelector(".img2").setAttribute("src","images/dice5.png");
}

else if(rand2===6){
    document.querySelector(".img2").setAttribute("src","images/dice6.png");
}
}

function SelectWinner(){

if(rand1>rand2){
    document.querySelector("h1").innerText="Player 1 Wins!!!";
}

else if(rand1<rand2){
    document.querySelector("h1").innerText="Player 2 Wins!!!";
}

else if(rand1===rand2){
    document.querySelector("h1").innerText="It's a tie";
}
}
