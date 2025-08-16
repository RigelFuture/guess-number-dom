//Aplicando una propiedad para los numeros randoms de 0 a 10

const  secreto = Math.floor(Math.random() * 10) + 1
let intentos = 3;


//Creamos una funcion para todo el juego

function play(){

    let numero = parseInt(document.getElementById("advice").value);
    let mensaje= document.getElementById("call");


    if(numero==secreto) {
        mensaje.textContent = "!Correcto!Ganaste";
    }else{
        intentos = intentos - 1 ;

        if(intentos>0) {
            if(numero>secreto){
                mensaje.textContent = "Demadiado alto - Te quedan " + intentos + "intentos";
            } else {
                mensaje.textContent = "Demasiado bajo .Te quedan " + intentos + "intentos";
            }
        }else{
            mensaje.textContent = "Perdiste GG El numero era " + secreto ;
        }
    }





}

