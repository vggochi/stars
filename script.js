function ir() {
    const musica = document.getElementById("musica");

    musica.play().catch(() => {});

    setTimeout(() => {
        window.location.href = "galaxia.html";
    }, 800);
}