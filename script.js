const btn = document.getElementById("theme-toggle");
const currentTheme = localStorage.getItem("theme");

// Si l'utilisateur avait déjà choisi le mode sombre, on l'applique au chargement
if (currentTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    btn.textContent = "☀️ Mode Clair";
}

btn.addEventListener("click", () => {
    let theme = "light";
    
    // Bascule entre light et dark
    if (document.documentElement.getAttribute("data-theme") !== "dark") {
        theme = "dark";
        btn.textContent = "☀️ Mode Clair";
    } else {
        btn.textContent = "🌙 Mode Sombre";
    }
    
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme); // On sauvegarde le choix
});
//const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

// Fonction pour charger et afficher le mystère
async function initApp() {
    try {
        const response = await fetch('./mysteres.json');
        const data = await response.json();

        // Tableau de correspondance index -> Nom du jour
        const joursSemaine = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
        const nomJourAujourdhui = joursSemaine[new Date().getDay()];

        // On cherche quel groupe de mystères contient le jour d'aujourd'hui
        const mystereDuJour = data.mysteres.find(m => m.jours.includes(nomJourAujourdhui));

        if (mystereDuJour) {
            afficherMystere(mystereDuJour);
        }
    } catch (error) {
        console.error("Erreur de chargement :", error);
    }
}

function afficherMystere(mystere) {
    // 1. On affiche la catégorie (ex: Mystères Joyeux)
    document.getElementById('titre').textContent = mystere.categorie;
    document.getElementById('jour').textContent = mystere.jours;

    const container = document.getElementById('liste-mysteres');
    container.innerHTML = ""; // On nettoie

    // 2. On boucle sur ta "liste"
    mystere.liste.forEach(item => {
        // Dans ta boucle forEach :
        const card = document.createElement('div');
        card.className = 'mystere-card fade-in'; // Ajout de la classe
        card.innerHTML = `
            <div class="ordre">${item.ordre}</div>
            <h3>${item.nom}</h3>
            <p class="verset"><em>"${item.verset}"</em></p>
            <p class="intention"><strong>Intention :</strong> ${item.intention}</p>
        `;
        container.appendChild(card);
    });
}

initApp();