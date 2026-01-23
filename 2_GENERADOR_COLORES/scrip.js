//SE CREA LAS CONSTANTES CONN SUS RESPECTIVOS ID
const boton = document.getElementById("cambiarColor");
const texto = document.getElementById("colorActual");


//LA FUNCION PARA GENERAR EL COLOR ALEATORIO CON SUS PARAMETROS

function generarColor() {
    //DIGITOS SON LOS CARACTERES POSIBLES PARA LOS COLOR4ES HEXADECIMAL

    const digitos  = "0123456789ABCDEF";

    //SE CONSTRUYE EL COLOR CON LET PORQUE ES LA VARIABLE QUE VA A ESTAR CAMBIANDO A MOMENTO DE EJECUTAR LA FUNCION.  Y SE LE COLOCA EL # YA QUE LOS COLORES HEXA COMIENZAN CON #.
    
    let color = "#";

    //MIENTRAS I SEA MENOR A CERO EL BUCLE SIGUE Y I SUMA 1
    for (let i = 0; i<6; i++) {
        //MATH RANDOM GENERA UN NUMERO ALEAORIO, *16 MULTIPLICA EL NUMERO POR 16 Y AHORA ESTÁ EN UN RANGO DE 0 A 15.9999, FLOOR LO REDONDEA
        
        const numAleatorio = Math.floor(Math.random()*16);

        //Toma el valor actual de color, suma un caracter aleatorio, guarda el resultado en "color".
        color = color + digitos[numAleatorio];
    };
    //SE RETORNA LA FUNCION
    return color;

};

//LLAMA LA FUNCION AL MOMENTO DE ESCUHCAR EL EVENTO CLICK. SE EJECUTA LA VARIABLE QUE CONTIENE UNA CONSTANTE QUE GUARDA LA FUNCION
boton.addEventListener("click", function () {
    const nuevoColor = generarColor();

    //CAMBIAR EL COLOR DEL BODY
    document.body.style.backgroundColor = nuevoColor;

    texto.textContent = nuevoColor;
});


