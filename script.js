const cartaSellada = document.getElementById("cartaSellada");
const cartaAbierta = document.getElementById("cartaAbierta");
const musica = document.getElementById("musica");
const floresContainer = document.getElementById("floresContainer");

cartaSellada.addEventListener("click", function () {
  cartaSellada.style.display = "none";
  cartaAbierta.style.display = "block";

  // Reproducir música
  musica.play().catch(error => {
    console.log("El usuario debe interactuar primero para reproducir audio.");
  });

  // Iniciar corazones animados
  iniciarFlores();
});

// ❤️ Generar corazones rojos cayendo
function iniciarFlores() {
  for (let i = 0; i < 20; i++) {
    crearFlor();
  }
}

function crearFlor() {
  const flor = document.createElement("div");
  flor.classList.add("flor");
  flor.textContent = "❤️"; // Corazón rojo

  flor.style.left = Math.random() * 100 + "vw";
  flor.style.fontSize = (16 + Math.random() * 20) + "px";
  flor.style.animationDuration = (5 + Math.random() * 5) + "s";
  floresContainer.appendChild(flor);

  // Eliminar corazón después de caer y generar uno nuevo
  setTimeout(() => {
    flor.remove();
    crearFlor(); // Para mantener la animación continua
  }, flor.style.animationDuration.replace("s", "") * 1000);
}
