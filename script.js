let result=document.querySelector(".res");
let stone=document.querySelector("#st");
let paper=document.querySelector("#pa");
let scissor=document.querySelector("#sci");
// 0--> stone ||  1-->paper || 2--> Scissor
let cho;
let output;
function randomvalue(){
    
 let Computer=Math.floor(Math.random() * 3);
 if(Computer===0){
    cho="stone";
 }
 else if(Computer===1){
    cho="paper";
 }
 else{
    cho="scissor";
 }
}
function resultt(){
    result.innerText=output;
}

stone.addEventListener("click",()=>{
    randomvalue(); //-->choice got its value.
    if(cho==="stone"){
        console.log("draw");
        output="Draw";

    }
    else if(cho==="paper"){
        console.log("lost");
        output="Lost";
    }
    else{
        console.log("won");
        output="Won";
    }
resultt();
});
paper.addEventListener("click",()=>{
    randomvalue(); //-->choice got its value.
    if(cho==="paper"){
        console.log("draw");
        output="Draw";
    }
    else if(cho==="stone"){
        console.log("won");
        output="Won";
    }
    else{
        console.log("lost");
        output="Lost";
    }
resultt();
});
scissor.addEventListener("click",()=>{
    randomvalue(); //-->choice got its value.
    if(cho==="scissor"){
        console.log("draw");
        output="Draw";
    }
    else if(cho==="stone"){
        console.log("lost");
        output="Lost";
    }
    else{
        console.log("won");
        output="Won";
    }
resultt();
});


