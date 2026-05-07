

 let btnMas= document.querySelector(".mas");
 let btnMenos = document.querySelector(".menos")
 let btonResert = document.querySelector(".reset")
let pantalla = document.querySelector(".pantalla");



let valor = 0;
pantalla.textContent = valor;





btnMas.addEventListener("click",function(){

pantalla.textContent = ++valor;
pantalla.style.color="green";

});

btnMenos.addEventListener("click" , function(){

if(valor > 0 ){
    pantalla.textContent = --valor;
}

else{
  
    pantalla.textContent = "ERROR!";
    
  };
  pantalla.style.color="red";

});


btonResert.addEventListener("click" , function(){
pantalla.textContent = "0";
valor = 0;
 pantalla.style.color="yellow";
});