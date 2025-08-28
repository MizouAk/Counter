let count = document.getElementById('count');
let add = document.getElementById('add');
let reset = document.getElementById('reset');
let menos = document.getElementById('menos');

let x = 0;
add.onclick=function(){
         x++;
         count.textContent=x;
}
menos.onclick=function(){
         x--;
         count.textContent=x;
}
reset.onclick=function(){
         x=0;
         count.textContent=x;
}