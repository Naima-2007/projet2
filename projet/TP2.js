// Sélectionner tous les boutons
const buttons = document.querySelectorAll(".card button");

buttons.forEach(button => {

    // Effet au clic
    button.addEventListener("click", () => {
        // Animation pop
        button.style.transform = "scale(0.85)";
        button.style.boxShadow = "0 0 25px rgba(255,105,180,0.8)";

        // Changer le texte temporairement
        const originalText = button.innerText;
        button.innerText = "💖 Yay! 💖";

        setTimeout(() => {
            button.style.transform = "scale(1)";
            button.style.boxShadow = "none";
            button.innerText = originalText;
        }, 300);
    });

    // Effet hover JS (optionnel)
    button.addEventListener("mouseenter", () => {
        button.style.transform = "scale(1.15) rotate(-2deg)";
    });

    button.addEventListener("mouseleave", () => {
        button.style.transform = "scale(1) rotate(0deg)";
    });
});
