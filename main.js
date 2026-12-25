//import { circleArea,squareArea } from "./shapeArea.js";
import { volumeCircle,volumeSquare } from "./shapeVolume.js";

const input1=document.getElementById("width");
const input2=document.getElementById("radius");
const display=document.getElementById("result");

input1.addEventListener("input",()=>{
    const w=Number(input1.value);
    const a=volumeSquare(w);
    display.textContent=`volumeSquare:${a}`;
})

input2.addEventListener("input",()=>{
    const r=Number(input2.value);
    const a=volumeCircle(r);
    display.textContent=`Volumecircle:${a}`;
})