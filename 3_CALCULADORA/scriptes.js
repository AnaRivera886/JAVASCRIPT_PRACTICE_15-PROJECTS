// SELECCIONAR TODOS LOS ID
const input1 = document.getElementById("num1");
const input2 = document.getElementById("num2");
const sumar = document.getElementById("suma");
const restar = document.getElementById("resta");
const multi = document.getElementById("multiplicar");
const div = document.getElementById("dividir");
const resultado = document.getElementById("resultado");

// CREAR LA FUNCION QUE OBTENDRÁ LOS NUMERO

function obtener_Numeros() {
    const n1 = parseFloat(input1.value);
    const n2 = parseFloat(input2.value);
    // VALUE TOMA LOS VALORES QUE INGRESARON EN EL INPUT, PAARSEFLOAT LO CONVIERTE EN NUMERO Y TODO QUEDA GUARDADO EN n1 y n2

    return { n1: n1, n2: n2 };
    // SE RETORNAN AMBOS NUMEROS COMO OBJETOS
}

// CREAR FUNCION QUE MOSTRARÁ LOS RESULTADOS

function mostrar_Resultado(valor) {
    resultado.textContent = valor;
}

// EVENTO DE SUMAR
sumar.addEventListener("click", function () {
    const numeros = obtener_Numeros(); //LLAMA LA FUNCION HACE SU PROCESO Y LO GUARDA EN LA VARIABLE
    const suma = numeros.n1 + numeros.n2; //CREA UNA VARIABLE DONDE SE SUMAN AMBOS NUMEROS
    mostrar_Resultado(suma); // ???
});

// EVENTO DE RESTAR
restar.addEventListener("click", function () {
    const numeros = obtener_Numeros();
    const resta = numeros.n1 - numeros.n2;
    mostrar_Resultado(resta);
});

// EVENTO DE MULTIPLICAR
multi.addEventListener("click", function () {
    const numeros = obtener_Numeros();
    const multipli = numeros.n1 * numeros.n2;
    mostrar_Resultado(multipli);
});

// EVENTO DE DIVIDIR CON VALIDACION
div.addEventListener("click", function () {
    const numeros = obtener_Numeros();
    if (numeros.n2 === 0) {
        mostrar_Resultado("ERROR: NO SE PUEDE DIVIDIR POR 0");
    }else {
        const division = numeros.n1 / numeros.n2;
        mostrar_Resultado(division);
    }
});