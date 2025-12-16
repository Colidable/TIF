class EntornoRock extends EntornoMusical {
    obtenerAudio() {
        return new Audio("assets/audio/rock.mp3");
    }

    renderizar() {
        escenario.className = "rock";
        escenario.innerHTML = `
            <h2>🎸 ROCK STAGE</h2>
            <div class="sprite"></div>
        `;
    }

    interactuar() {
        console.log("Rock activo");
    }
}
