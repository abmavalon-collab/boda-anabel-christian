const boton=document.getElementById("toggle");

const player=document.getElementById("player");

boton.addEventListener("click",()=>{

player.classList.toggle("open");

if(player.classList.contains("open")){

boton.innerHTML="✕";

}else{

boton.innerHTML="♫";

}

});
