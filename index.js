const reset=document.querySelector("#reset");
const newGame=document.querySelector("#new-game");
const btn=document.querySelectorAll(".btn");
const winner=document.querySelector("#winner");

let startX=true;
let count=0;

reset.addEventListener("click",()=>{
    btn.forEach(btn =>{
        btn.innerText="";
        btn.disabled=false;
    });

    startX=true;
    count=0;
    
});



newGame.addEventListener("click",()=>{
    btn.forEach(btn =>{
        btn.innerText="";
        btn.disabled=false;
    });

    startX=true;
    count=0;
});

btn.forEach((button,index)=> {
    button.addEventListener("click",()=>{
    if(startX){
        button.textContent='X';
         startX=false;
         
    }
   
    else{
        button.textContent='0';
        startX=true;
        
    }
    count++;
    button.disabled=true;
    checkWinnner();
    draw();

});
});




const pattern=[
        [0,1,2],
        [0,4,8],
        [0,3,6],
        [3,4,5],
        [6,7,8],
        [1,4,7],
        [2,5,8]


];

function checkWinnner(){
    for(let i=0;i<pattern.length;i++){
       const [pos1,pos2,pos3]=pattern[i];

       if(btn[pos1].textContent &&
            btn[pos1].textContent === btn[pos2].textContent &&
            btn[pos1].textContent === btn[pos3].textContent

       )
       {
        
         btn.forEach(b => b.disabled = true);
        winner.textContent = `${btn[pos1].textContent} congratulations, you won! 🎉`;
       }
       

    }
};

function draw(){
    if(count==9){
       console.log("Game tied");
    }
}




