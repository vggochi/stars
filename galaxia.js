const heart = document.getElementById("heart");

heart.style.animation = "pulsar 1s infinite";

let centerX = window.innerWidth / 2;
let centerY = window.innerHeight / 2;

let shootingStars = [];

setTimeout(() => {
    heart.style.display = "none";
    iniciarGalaxia();
}, 2000);

function resizeCanvas(canvas) {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

function iniciarGalaxia() {
    const canvas = document.getElementById("galaxy");
    const ctx = canvas.getContext("2d");

    const musica = document.getElementById("musica");
    musica.volume = 0.3;
    musica.play().catch(() => {});

    resizeCanvas(canvas);

    window.addEventListener("resize", () => {
        resizeCanvas(canvas);
        centerX = window.innerWidth / 2;
        centerY = window.innerHeight / 2;
    });

    let stars = [];

    for (let i = 0; i < 700; i++) {
        stars.push({
            angle: Math.random() * 2 * Math.PI,
            radius: Math.random() * (window.innerWidth / 1.5),
            speed: Math.random() * 0.002 + 0.0005,
            size: Math.random() * 2 + 0.5
        });
    }

    function criarEstrelaCadente() {
        shootingStars.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight / 2,
            length: Math.random() * 80 + 40,
            speed: Math.random() * 8 + 4,
            opacity: 1
        });
    }

    setInterval(criarEstrelaCadente, 2500);

    function animate() {
        ctx.fillStyle = "rgba(0,0,0,0.12)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        stars.forEach(s => {
            s.angle += s.speed;

            let x = centerX + Math.cos(s.angle) * s.radius;
            let y = centerY + Math.sin(s.angle) * s.radius;

            ctx.beginPath();
            ctx.arc(x, y, s.size, 0, Math.PI * 2);
            ctx.fillStyle = "white";
            ctx.fill();
        });

        shootingStars.forEach((s, i) => {
            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(s.x - s.length, s.y + s.length);

            ctx.strokeStyle = "white";
            ctx.globalAlpha = s.opacity;
            ctx.stroke();
            ctx.globalAlpha = 1;

            s.x += s.speed;
            s.y += s.speed;
            s.opacity -= 0.02;

            if (s.opacity <= 0) shootingStars.splice(i, 1);
        });

        requestAnimationFrame(animate);
    }

    animate();
}