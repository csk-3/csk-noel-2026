
function ouvrirSurprise() {
    const nom = document.getElementById("nom").value.trim();

    if (!nom) {
        alert("Veuillez entrer votre nom !");
        return;
    }

    document.getElementById("accueil").classList.add("hidden");
    document.getElementById("surprise").classList.remove("hidden");

    document.getElementById("titre").textContent =
        "Joyeux Noël " + nom + " ! 🎄";

    document.querySelector(".scene").classList.add("ouvert");

    const musique = document.getElementById("musique");
    musique.volume = 0.7;

    musique.play().then(() => {
        document.getElementById("son").textContent = "🔊 Couper la musique";
    }).catch(() => {
        document.getElementById("son").textContent = "▶️ Lancer la musique";
    });
}

function gererSon() {
    const musique = document.getElementById("musique");
    const bouton = document.getElementById("son");

    if (musique.paused) {
        musique.play();
        bouton.textContent = "🔊 Couper la musique";
    } else {
        musique.pause();
        bouton.textContent = "▶️ Lancer la musique";
    }
}

function partagerWhatsApp() {
    const nom = document.getElementById("nom").value.trim();
    const message = "🎄 Joyeux Noël " + nom +
        " ! Découvre cette surprise signée CSK Design 👑";

    window.open(
        "https://wa.me/?text=" +
        encodeURIComponent(message + "\n" + window.location.href),
        "_blank"
    );
}

// ANIMATION DE NEIGE
function creerFlocon() {
    const flocon = document.createElement("div");
    flocon.className = "flocon";
    flocon.textContent = Math.random() > 0.5 ? "❄" : "❅";
    flocon.style.left = Math.random() * 100 + "vw";
    flocon.style.fontSize = (12 + Math.random() * 18) + "px";
    flocon.style.animationDuration = (4 + Math.random() * 6) + "s";

    document.body.appendChild(flocon);

    flocon.addEventListener("animationend", () => flocon.remove());
}

setInterval(creerFlocon, 350);

document.addEventListener("DOMContentLoaded", () => {
    const etoile = document.querySelector(".etoile");
    if (etoile) etoile.classList.add("etoile-lumineuse");
});
