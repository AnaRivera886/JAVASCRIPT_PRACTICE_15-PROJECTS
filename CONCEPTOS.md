## CONCEPTOS QUE HE APRENDIDO EN ESTOS TRES PROYECTOS DE JSCRIPT Y EN MI.

-----

>Creí que iba a paso medio aprendiendo pero me di cuenta de que no. En realidad lo que tenia era un concepto muy muy basico (*casi nada*), decidí aprender ya que lo necesitaba, no podia quedarme solo con HTML Y CSS, si o si necesitaba aprender JS para avanzar ya que los frameworks se requiere eso si o si. Mi pensamiento era **Para qué aprender JS si solo es dar animacion, no necesito react ni angular.** Me di cuenta de que estaba muy equivocada, no podia solo con dos si en verdad queria y quiero ser Developer. Mi desprecio a estos es debido a cierto maestro que literalmente nos enseño M, no le hecho la culpa (si lo hago) pero ¿para que? Los maestros algunos saben lo que es ser maestros otros estan porque si y mi labor no solo se basa en verlos y aprender, se basa en observarlos e ir avanzando ellos cumplen su labor (que es enseñar) ya nosotros decidimos si practicar y avanzar o quedarnos atascados. Ese fue mi caso no hice nada, hasta que razoné y estoy aprendiendo por mi cuenta desde cero. No es facil no, mas para mi que me distraigo demasiado y me aburro, pero he sabido entender cuando tengo y cuando no. Ahora en estos dias que he practicado con estos 3 proyectos me he dado a entender lo hermoso que es JavaScript y lo complicado que puede ser si no detallo las cosas, ya con el poco conocimiento que he adquirido gracias a mi y a la IA, y si uso la IA, ella me ha dado los proyectos y me ha ido explicando lo que no hizo aquel señor, es mi profesor virtual y de verdad le entiendo bastante bien. Todo lo que voy aprendiendo y los proyectos lo redacto en comentarios y en mi cuaderno donde lo tengo mucho mas desglosado, ir repasando mi codigo y leyendo mis apuntes me ha mostrado de que si puedo, lento pero puedo.


### AHORA SI LOS CONCEPTOS QUE HE APRENDIDO 1-3

1. **¿QUE ES EL DOM?**

    - El DOM (Document Object Model) es una representacion del HTML como un arbol que JS puede manipular. Cuando el navegador carga una pagina HTML, la convierte en el DOM, y gracias a ese arbol podemos leer, cambiar, agrgar o eliminar elementos de la pagina sin recargarla.

2.  **METODOS VS PROPIEDADES**

    -*METODOS* ->Hacen una accion, llevan parentesis()
    -*PROPIEDADES* ->Guardan un valor, NO llevan parentesis

---
### METODOS USADOS:
* _document.getElementById("id")_  -> Busca un elemento por su id en el DOM.

* _addEventListener("evento", función)_ ->Escucha cuendo pasa algo (clickm keydown,etc.)

* _parseFloat("texto")_ -> Convierte texto a numero decimal

---

### PROPIEDADES USADAS:
* _elemento.textContent_ -> Lee o cambia el texto dentro de un elemento.

* _elemento.style.backgroundColor_ ->lee o cambia un estilo CSS del elemento.

* _elemto.value_ ->Lee o cambia el valor de un input.

* _elemento.innerHTML_ ->Lee o cambia el HTML completo dentro de un elemento.


---

### VARIABLES: const vs let

* const (constante)

    - No puedes cambiar a qué cosa apunta la variable
    - Pero SÍ puedes cambiar el contenido interno de esa cosa

* let (variable)
    -Puedes cambiar completamente su valor cuando quieras

---
### EVENTOS (addEventListener)

Los eventos le dicen al navegador que "escuche" cuando pasa algo y ejecute un código

---
### FUNCIONES

Una funcion es un bloque de codigo reutilizable que se puede llamar cuando quiera.

* *Sin parametros (no necesita datos externos)*
    ~~~
    function obtenerNumeros() {
        // sabe lo que hacer sola
    }
    obtenerNumeros(); // la llamamos sin darle nada
    ~~~

* *Con parametros (Necesita datos externos)*

    ~~~
    function mostrarResultado(valor) {
    resultado.textContent = valor; // usa el dato que recibió
    }
    mostrarResultado(15); // le pasamos el dato que necesita
    ~~~

----

### OPERADORES 

*Matemáticos:*

* + → Suma (también une textos: "Hola" + " Mundo" = "Hola Mundo")
* - → Resta
* * → Multiplicación
* / → División

*De asignación:*

* = → Asigna un valor (let x = 5)
* += → Suma y asigna (x += 3 es lo mismo que x = x + 3)
* -= → Resta y asigna
* ++ → Suma 1 (contador++ es lo mismo que contador = contador + 1)
* -- → Resta 1

*De comparación:*

=== → Compara si son exactamente iguales (valor y tipo)

---

### Condicionales (if/else)
Ejecutan código según si una condición es verdadera o falsa:

~~~
    if (condicion) {
        // se ejecuta si la condición es verdadera
    } else {
        // se ejecuta si la condición es falsa
    }
~~~

---

### OBJETOS
Son cajas con compartimientos, cada uno con un nombre (clave) y un valor: 
~~~
const objeto = { clave1: valor1, clave2: valor2 };

*PARA ACCEDER A UN COMPARTIMIENTO SE USA EL PUNTO "."*
const persona = { nombre: "Juan", edad: 25 };
persona.nombre  // "Juan"
persona.edad    // 25
~~~

---

### NUMEROS ALEATORIOS (Math)

* _Math.random()_ → Genera un número decimal entre 0 y 0.999...
* _Math.floor()_ → Redondea hacia abajo (elimina decimales)

---

### BUCLE FOR
Repite un codigo una cantidad especifica de veces:

~~~
for (let i = 0; i < 6; i++) {
    // Este código se repite 6 veces
    // i vale: 0, 1, 2, 3, 4, 5
}
~~~

* let i = 0 → Empieza en 0
* i < 6 → Sigue mientras sea menor que 6
* i++ → Suma 1 en cada vuelta

---

### CONCATENACION DE TEXTOS

~~~
let color = "#";
color = color + "A";  // "#A"
color = color + "3";  // "#A3"

*PARA UNIR TEXTO CON NUMEROS*

let x = 20;
x + "px"  // "20px"
~~~
