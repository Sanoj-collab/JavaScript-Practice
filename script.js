// let btn = document.querySelector("#btn1");

// btn1.onclick = () => {
//     console.log("btn1 was clicked ");
//     let a = 25;
//     a++;
//     console.log(a); 
// }

// let btn2 = document.querySelector("#btn2");

// btn2.ondblclick = () => {
//   console.log("no.of times button is clicked 2X");
// }

// let box2 = document.querySelector("#box2");
// box2.onmousemove = () => {
//     console.log("u r in box2 area.")
// }

// Question 1
let modeBtn = document.querySelector("#mode");
let currentMode = "light";
let body = document.querySelector("body");

modeBtn.addEventListener("click", () => {
    
    if(currentMode === "light"){
        currentMode = "dark";
        //document.querySelector("body").style.backgroundColor = "black";   // This can be done in css by creating class and using classList.
        body.classList.add("dark");
        body.classList.remove("light");
    }
    else{
        currentMode = "light";
       // document.querySelector("body").style.backgroundColor = "white";     // This can be done in css by creating class and using classList.
        body.classList.add("light");
        body.classList.remove("dark");
    }
    console.log(currentMode);
    console.log("U can change the modde of the screen ");

});

let clrChng = document.querySelector("#box3");
    
clrChng.onclick = () => {
    document.querySelector("div").style.backgroundColor = "Green";
}
