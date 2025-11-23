const card = document.querySelector('.card');

let x = 50;
let y = 50;
let vx = 0.57;
let vy = 0.57;

function animar() {
    const rect = card.getBoundingClientRect();

    const largura = window.innerWidth - rect.width;
    const altura = window.innerHeight - rect.height;

    x += vx;
    y += vy;

    if (x <= 0) {
        x = 0;
        vx *= -1;
    } else if (x >= largura) {
        x = largura;
        vx *= -1;
    }

    if (y <= 0) {
        y = 0;
        vy *= -1;
    } else if (y >= altura) {
        y = altura;
        vy *= -1;
    }

    card.style.left = x + "px";
    card.style.top = y + "px";

    requestAnimationFrame(animar);
}

animar();
