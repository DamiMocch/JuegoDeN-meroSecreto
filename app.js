// indica la cantidad de elementos que tendra 
// en este caso h1 
// let titulo = document.querySelector('h1');

// Accede al html para cambiar el valor
// titulo.innerHTML = 'Juego del número secreto';

// Colocamos un parrafo con p indcamos que ocuparemos esa etiqueta
// let parrafo = document.querySelector('p');
// parrafo.innerHTML = 'Indica un número del 1 al 10';

// Variable de alcance de bloque
let numeroSecreto = 0;
let intentos = 0;
// LISTA
let listaNumerosSorteados = [];
let numeroMaximo = 10;

console.log(numeroSecreto);

// Nueva función 
//  puede recibir paramaetros el cual reciben esa funcion, ocupamos una variable 
function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
    
}

// FUNCIÓN que se agreo en el boton de html onclick
function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    // console.log(typeof(numeroDeUsuario));
    // console.log(numeroSecreto);
    // console.log(typeof(numeroSecreto));
    // console.log(numeroDeUsuario);
    // LLAMOS A LA FUNCION este lo llamara de manera implicita comparando, va a mandar valor false o true, triple = es una validación
    // APLICAMOS ESTA NUEVA PARA NO PONER TANTO CODIGO COMO EL DE ARRIBA
    
    if (numeroDeUsuario === numeroSecreto){
        // dentro de una funcion estamos llamando otra funcion para ejecutarlas
        // añadidos la variable para indicar vez o veces en el parametro
         asignarTextoElemento('p', `Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces' }` );
        // AÑADIMOS EL BOTON NUEVO JUEGO LE 
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        // El usuario no acerto
        if(numeroDeUsuario > numeroSecreto){
            asignarTextoElemento('p','El número secreto es menor');
        } else {
            asignarTextoElemento('p','El número secreto es mayor');
        }
        intentos++;
        limpiarCaja();
    }
    return;   
}

// Limpiamos la caja 
function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';
}

// Crear nuevo para numero secreto, para retornar número secreto, cuando la funcion ejecutar numero secreto va a crear el numero
function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
    // Si ya sorteamos todos los numeros
    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento('p', 'Ya se sortearon todos los números posibles');
    } else {
    
    // Si el numero generado esta en la lista
    
    if (listaNumerosSorteados.includes(numeroGenerado)) {
        return generarNumeroSecreto();
    } else {
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado;
    }
    }
}


function condicionesIniciales(){
// JAVA SCRIPT LEE DE ARRIBA HACIA ABAJO HOISTING
// LLAMAMOS A LA FUNCIÓN
// eliminando tantas declaraciones del variables para reducir el código
    asignarTextoElemento('h1','Juego del número secreto');
    asignarTextoElemento('p',`Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego() {
    // LIMPIAR CAJA
    limpiarCaja();
    // indicar mensaje de intervalo de numeros
    // Generar el numero aleatorio
    // Inicializar el numero de intentos
    condicionesIniciales();
    // Deshabilitar el boton de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disable', true);

}

condicionesIniciales();
