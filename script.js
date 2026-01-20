const casillas = document.querySelectorAll(".casilla");
const textoTurno = document.getElementById("turno");
const puntosX = document.getElementById("puntosX");
const puntosO = document.getElementById("puntosO");
const botonReiniciar = document.getElementById("reiniciar");

let turno = "X";
let tablero = ["", "", "", "", "", "", "", "", ""];

localStorage.removeItem("victoriasX");
localStorage.removeItem("victoriasO");

let victoriasX = localStorage.getItem("victoriasX") || 0;
let victoriasO = localStorage.getItem("victoriasO") || 0;

puntosX.textContent = victoriasX;
puntosO.textContent = victoriasO;


casillas.forEach(casilla => {
    casilla.addEventListener("click", () => {
        const index = casilla.dataset.index;

        if (tablero[index] !== "") return;

        tablero[index] = turno;
        casilla.textContent = turno;
        casilla.classList.add(turno.toLowerCase());


        if (verificarGanador()) {
            terminarPartida();
            return;
        }

        turno = turno === "X" ? "O" : "X";
        textoTurno.textContent = `Turno del jugador ${turno}`;
    });
});


function verificarGanador() {
    const combinaciones = [
        [0,1,2], [3,4,5], [6,7,8],
        [0,3,6], [1,4,7], [2,5,8],
        [0,4,8], [2,4,6]
    ];

    return combinaciones.some(comb => {
        return comb.every(i => tablero[i] === turno);
    });
}


function terminarPartida() {
    
    alert(`¡Ganó el jugador ${turno}!`);
    lanzarConfeti();
    

    if (turno === "X") {
        victoriasX++;
        localStorage.setItem("victoriasX", victoriasX);
        puntosX.textContent = victoriasX;
    } else {
        victoriasO++;
        localStorage.setItem("victoriasO", victoriasO);
        puntosO.textContent = victoriasO;
    }

    

    setTimeout(reiniciarTablero, 1500);
}


function reiniciarTablero() {
    tablero = ["", "", "", "", "", "", "", "", ""];

    casillas.forEach(casilla => {
        casilla.textContent = "";
        casilla.classList.remove("x", "o");
    });

    turno = "X";
    textoTurno.textContent = "Turno del jugador X";
}


botonReiniciar.addEventListener("click", reiniciarTablero,);

function lanzarConfeti() {
    for (let i = 0; i < 80; i++) {
        const confeti = document.createElement("div");
        confeti.classList.add("confeti");

        confeti.style.left = Math.random() * window.innerWidth + "px";
        confeti.style.backgroundColor = coloresConfeti();
        confeti.style.animationDuration = (Math.random() * 2 + 1) + "s";

        document.body.appendChild(confeti);

        setTimeout(() => {
            confeti.remove();
        }, 3000);
    }
}

function coloresConfeti() {
    const colores = ["#e74c3c", "#f1c40f", "#2ecc71", "#3498db", "#9b59b6"];
    return colores[Math.floor(Math.random() * colores.length)];
}

