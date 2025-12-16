let audioActual = null;
let entornoActual = null;

const escenario = document.getElementById("escenario");
const mensaje = document.getElementById("mensaje");

function cambiarEntorno(tipo) {
    if (tipo === "rock") entornoActual = new EntornoRock();
    if (tipo === "pop") entornoActual = new EntornoPop();
    if (tipo === "rap") entornoActual = new EntornoRap();

    ejecutarEntorno(entornoActual);
}

function ejecutarEntorno(entorno) {
    if (audioActual) {
        audioActual.pause();
        audioActual.currentTime = 0;
    }

    entorno.renderizar();
    entorno.interactuar();

    audioActual = entorno.obtenerAudio();
    audioActual.loop = true;
    audioActual.play();
}
