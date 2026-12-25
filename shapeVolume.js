import { circleArea,squareArea } from "./shapeArea.js";


export function volumeCircle(r){

    let v=circleArea(r)*r;

   return v;
}

export function volumeSquare(w){
   return  squareArea(w)*w;
}


