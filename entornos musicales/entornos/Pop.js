class EntornoPop extends EntornoMusical {
    obtenerAudio() {
        return new Audio("assets/audio/pop.mp3");
    }

    renderizar() {
        escenario.className = "pop";
        escenario.innerHTML = `
            <h2>🎤 POP WORLD</h2>
            <div class="sprite"></div>
        `;
    }

    interactuar() {
        console.log("Pop activo");
    }
}
