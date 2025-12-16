class EntornoRap extends EntornoMusical {
    obtenerAudio() {
        return new Audio("assets/audio/rap.mp3");
    }

    renderizar() {
        escenario.className = "rap";
        escenario.innerHTML = `
            <h2>🎧 RAP / HIP-HOP</h2>
            <div class="sprite"></div>
        `;
    }

    interactuar() {
        console.log("Rap activo");
    }
}
