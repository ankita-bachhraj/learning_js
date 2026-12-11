document.getElementById("demo").addEventListener("click", display);


function display()

{

let myno1=Number(document.getElementById("myno1").value);
let myno2=Number(document.getElementById("myno2").value);
// let demo=document.getElementById("demo2").value;
let ans=myno1+myno2;
document.getElementById("demo2").innerHTML = ans;
};