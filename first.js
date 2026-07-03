let abutton=document.querySelectorAll(".button");
let rbutton=document.querySelector(".rb");
let msz=document.querySelector(".windiv");
let para=document.querySelector("#winp");

let turn0=true;
let win=[[0,1,2],[0,3,6],[0,4,8],[1,4,7],[2,5,8],[2,4,6],[3,4,5],[6,7,8]];
const disable=()=>{
    for(let button of abutton){
        button.disabled=true;
    }
}
const reset=()=>{
    turn0=true;
    abutton.forEach((button)=>{
    button.innerText=" ";
    button.disabled=false;
    })
    msz.innerText="";
    para.classList.add("hide");
}


const showwinner=(winner)=>{
 msz.innerText=` congrats winner is ${winner}`;
 para.classList.remove("hide");
 disable();
}
const checkwinner=()=>{
    let winnerfound=false;
    for(let pattern of win){
        console.log(pattern[0],pattern[1],pattern[2])
        console.log(abutton[pattern[0]].innerText,abutton[pattern[1]].innerText,abutton[pattern[2]].innerText);
        let val1=abutton[pattern[0]].innerText;
        let val2=abutton[pattern[1]].innerText;
        let val3=abutton[pattern[2]].innerText;
        if(val1 !="" && val2 !="" && val3!=""){
        if(val1===val2 && val2===val3){
          console.log("winner",val1);
          winnerfound=true;
          showwinner(val1);
          return;
          
        }
    }
    let filled=true;
    abutton.forEach((button)=>{
        if(button.innerText===""){
            filled=false;
        }
    })
    if(!winnerfound && filled ){
        msz.innerText=" oh! It is a Tie";
        para.classList.remove("hide");
        disable();
    }
}
}
abutton.forEach((button)=>{
    button.addEventListener("click",()=>{
        console.log("box was clicked");
        if(turn0===true){
          button.innerText="O";
          turn0=false;
        }else{
            button.innerText="X";
            turn0=true;
        }
        button.disabled=true;
        checkwinner();
    });
});

rbutton.addEventListener("click",()=>{
   reset();

})