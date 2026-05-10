

//Acá irá tu código
const FONDO = document.body;
const input = document.getElementById("numero");
const cajaResultado = document.getElementById("resultado");
const boton = document.getElementById("adivinar");

const numeroSecreto = Math.floor(Math.random() * 500) + 1;
// LÍNEA DE PRUEBA: Para ver el número en la consola del navegador

console.log("El número secreto es: " + numeroSecreto);


function revisar(e) {
  e.preventDefault(); //previene que se recargue la página
  let n1 = parseInt(input.value);


  alert(parseInt(document.getElementById("numero").value));

  // Evaluamos la condición
  if (n1 < 0 || n1 > 500 || isNaN(n1)) {

    alert("Por favor indica un número entre 0 y 500 ");

    return; // IMPORTANTE: El return detiene la función aquí si hay error

  }


  // 3. ¡AQUÍ VA LA VARIABLE DISTANCIA!
  // Solo llegamos aquí si el número es válido
  let distancia = Math.abs(n1 - numeroSecreto);

  FONDO.classList.remove("bg-linear-to-r", "from-cyan-200", "to-cyan-50");


    if (distancia === 0) {

      // 1. Cambias el texto para avisar que ganó

      cajaResultado.innerText = "¡Felicidades! Has adivinado el número.";

      // 1. Quitamos las clases de degradado de Tailwind para que se vea el verde
    FONDO.classList.remove("bg-linear-to-r", "from-cyan-200", "to-cyan-50");
    
    // 2. Aplicamos el color verde
    FONDO.style.backgroundColor = "#66CDAA";
    FONDO.style.fontSize = "2em"
    FONDO.style.fontWeight ="bold"


     boton.style.display = 'none'; 

    } else if (distancia < 15) {
    // MUY CERCA (Caliente)
    cajaResultado.innerText = "¡Caliente, caliente! Estás muy cerca.";

    FONDO.style.backgroundColor = "#F08080";
     FONDO.style.color = "#FF7F50"; // Opcional: texto blanco para que se lea mejor sobre rojo

  
  } else if (distancia >= 15 && distancia < 50) {
      // Esta es la condición para el rango entre 15 y 50
      cajaResultado.innerText = "Tibio, tibio... Estás cerca.";
      FONDO.style.backgroundColor = "#FAFAD2";
      FONDO.style.color = "#FFA07A";
       FONDO.style.fontSize = "1em"
        FONDO.style.fontWeight ="bold"


  } else {
    // LEJOS (Frío)
    cajaResultado.innerText = "Frío, frío. Estás a más de 50 números de distancia.";
      FONDO.style.backgroundColor = "#B0E0E6";
        FONDO.style.color = "#008B8B";
        FONDO.style.fontSize = "1em"
        FONDO.style.fontWeight ="bold"

  }


}


