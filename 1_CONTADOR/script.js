//PRIMERO: se trae los elementos del HTML y agregarlos en una constante

const numero = document.getElementById("numero");
const restar = document.getElementById("restar");
const resetear = document.getElementById("resetear");
const sumar = document.getElementById("sumar");

//SEGUNDO: Se define la variable contador para que cambia al momento de regularmente y tambien avisa que empieza desde cero (0)

let contador = 0;

//TERCERO: Se agregan los eventos de escucha a los botones para que funcionen en el navegador

restar.addEventListener("click", function () {
    contador = contador -1;
    numero.textContent = contador;
});

//1. addEvent => AL MOMENTO DE DAR CLICK EN EL BOTON DE RESTAR, SE EJECUTA LA FUNCION. 
//2. funcion => LA VARIABLE CONTADOR QUE ESTABA EN CERO 0, RESTE A SI MISMA +1
//3. funcion => CUANDO EL CONTADOR RESTE -1 LA VARIABLE NUMERO SE ACTUALIZA AL CONTADOR

resetear.addEventListener("click", function () {
    contador = 0;
    numero.textContent = contador;
});

//1. addEvent => AL MOMENTO DE DAR CLICK EN EL BOTON DE RESETEAR, SE EJECUTA LA FUNCION. 
//2. funcion => LA VARIABLE CONTADOR SE CAMBIA A CERO COMO DICE EN LA FUNCION Y SE ACTUALIZA

sumar.addEventListener("click", function () {
    contador = contador +1;
    numero.textContent = contador;
})

//1. addEvent => AL MOMENTO DE DAR CLICK EN EL BOTON DE SUMAR, SE EJECUTA LA FUNCION. 
//2. funcion => LA VARIABLE CONTADOR QUE ESTABA EN CERO 0, SUME A SI MISMA +1
//3. funcion => CUANDO EL CONTADOR SUME +1 LA VARIABLE NUMERO SE ACTUALIZA AL CONTADOR

