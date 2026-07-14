import React, { useEffect, useRef } from "react";
import "./RainEffect.css";

function RainEffect(){

const canvasRef = useRef(null);


useEffect(()=>{

const canvas = canvasRef.current;
const ctx = canvas.getContext("2d");


let w;
let h;


let rain=[];
let lensDrops=[];
let trails=[];


function resize(){

w = canvas.width = window.innerWidth;
h = canvas.height = window.innerHeight;

}

resize();

window.addEventListener("resize",resize);



/* BACKGROUND RAIN */

for(let i=0;i<600;i++){

rain.push({

x:Math.random()*w,
y:Math.random()*h,

length:15+Math.random()*80,

speed:8+Math.random()*18,

width:.5+Math.random()*2,

opacity:.1+Math.random()*.6,

wind:-3-Math.random()*3

});

}



/* CAMERA GLASS DROPS */

for(let i=0;i<120;i++){

lensDrops.push({

x:Math.random()*w,
y:Math.random()*h,

radius:3+Math.random()*30,

speed:.2+Math.random()*1

});

}



/* WATER TRAILS */

for(let i=0;i<30;i++){

trails.push({

x:Math.random()*w,

y:Math.random()*h,

height:80+Math.random()*150,

speed:.5+Math.random()

});

}





function animate(){


ctx.clearRect(0,0,w,h);



/* Rain */

rain.forEach(r=>{


ctx.beginPath();


ctx.moveTo(
r.x,
r.y
);


ctx.lineTo(
r.x+r.wind,
r.y+r.length
);


ctx.strokeStyle=
`rgba(220,240,255,${r.opacity})`;


ctx.lineWidth=r.width;


ctx.stroke();



r.x+=r.wind;

r.y+=r.speed;



if(r.y>h){

r.y=-100;

r.x=Math.random()*w;

}


});





/* Lens drops */

lensDrops.forEach(d=>{


let g =
ctx.createRadialGradient(
d.x-d.radius/3,
d.y-d.radius/3,
1,
d.x,
d.y,
d.radius
);



g.addColorStop(
0,
"rgba(255,255,255,.9)"
);


g.addColorStop(
.25,
"rgba(200,230,255,.35)"
);


g.addColorStop(
1,
"rgba(255,255,255,0)"
);



ctx.fillStyle=g;


ctx.beginPath();


ctx.arc(
d.x,
d.y,
d.radius,
0,
Math.PI*2
);


ctx.fill();



d.y+=d.speed;



if(d.y>h+50){

d.y=-50;
d.x=Math.random()*w;

}


});





/* Sliding water trails */


trails.forEach(t=>{


ctx.beginPath();


ctx.moveTo(
t.x,
t.y
);


ctx.lineTo(
t.x,
t.y+t.height
);


ctx.strokeStyle=
"rgba(255,255,255,0.12)";


ctx.lineWidth=2;


ctx.stroke();



t.y+=t.speed;


if(t.y>h){

t.y=-200;

}


});



requestAnimationFrame(animate);


}



animate();



return()=>{

window.removeEventListener(
"resize",
resize
);

}


},[]);



return(

<canvas
ref={canvasRef}
className="real-rain"
/>

);


}


export default RainEffect;