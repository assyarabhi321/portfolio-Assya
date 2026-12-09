// ==========================================================
// script.js : un seul fichier pour les 3 pages.
// Uniquement ce qui a été vu en cours : const / let, conditions avec ===,
// fonctions, tableaux, for...of, querySelector, textContent,
// classList et addEventListener.
// ==========================================================

// ---------- 1. Bouton mode jour / mode nuit (toutes les pages) ----------
const boutonCiel = document.querySelector("#bouton-ciel");
let nuit = false;

function changerCiel() {
  if (nuit === false) {
    document.body.classList.add("nuit");
    boutonCiel.textContent = "☀ Mode jour";
    nuit = true;
  } else {
    document.body.classList.remove("nuit");
    boutonCiel.textContent = "☾ Mode nuit";
    nuit = false;
  }
}

boutonCiel.addEventListener("click", changerCiel);


// ---------- 2. Domaines cliquables (page d'accueil seulement) ----------
// Chaque ligne : [sélecteur du bouton, titre, texte du panneau]
const domaines = [
  ["#domaine-c", "Programmation en C",
   "Mes deux jeux, Super Pang ECE et ECE Heroes, sont écrits entièrement en C : algorithmique, matrices, gestion dynamique de la mémoire, sauvegarde dans des fichiers et code découpé en modules (la logique du jeu d'un côté, l'affichage de l'autre)."],
  ["#domaine-embarque", "Électronique & embarqué",
   "Du circuit monté sur breadboard (NE555, transistors) aux cartes Arduino : j'ai assemblé, programmé et testé des systèmes qui communiquent entre eux (radio nRF24L01, liaison série, mémoire EEPROM, écrans LCD)."],
  ["#domaine-simulation", "Simulation en Python",
   "Je modélise un phénomène physique avec ses équations, je le résous numériquement avec Python et j'interprète les courbes obtenues. Je l'ai fait pour un saut en parachute et pour un circuit RLC perturbé."],
  ["#domaine-data", "Data & IA",
   "C'est ma filière à l'ECE Paris : j'y apprends à exploiter les données et l'IA pour construire des outils vraiment utiles."]
];

const panneauTitre = document.querySelector("#panneau-titre");
const panneauTexte = document.querySelector("#panneau-texte");

// Affiche un domaine : on enlève « actif » partout, puis on le met sur le bon bouton
function afficherDomaine(domaine) {
  for (const d of domaines) {
    document.querySelector(d[0]).classList.remove("actif");
  }
  document.querySelector(domaine[0]).classList.add("actif");
  panneauTitre.textContent = domaine[1];
  panneauTexte.textContent = domaine[2];
}

// Le panneau n'existe que sur index.html : ailleurs, on ne fait rien.
if (panneauTitre !== null) {
  for (const domaine of domaines) {
    document.querySelector(domaine[0]).addEventListener("click", function () {
      afficherDomaine(domaine);
    });
  }

  // Au départ, le premier domaine est déjà sélectionné
  afficherDomaine(domaines[0]);
}


// ---------- 3. Filtre des projets (page projets seulement) ----------
// Chaque ligne : [sélecteur du bouton, catégorie]
const filtres = [
  ["#filtre-tous", "tous"],
  ["#filtre-c", "c"],
  ["#filtre-embarque", "embarque"],
  ["#filtre-simulation", "simulation"]
];

// Chaque ligne : [sélecteur du projet, sa catégorie]
const projets = [
  ["#projet-pang", "c"],
  ["#projet-piano", "embarque"],
  ["#projet-heroes", "c"],
  ["#projet-bipbip", "embarque"],
  ["#projet-parachute", "simulation"],
  ["#projet-rlc", "simulation"]
];

// Montre les projets de la catégorie choisie et cache les autres
function filtrer(filtre) {
  for (const f of filtres) {
    document.querySelector(f[0]).classList.remove("actif");
  }
  document.querySelector(filtre[0]).classList.add("actif");

  for (const projet of projets) {
    const colonne = document.querySelector(projet[0]);
    if (filtre[1] === "tous") {
      colonne.classList.remove("cache");
    } else if (projet[1] === filtre[1]) {
      colonne.classList.remove("cache");
    } else {
      colonne.classList.add("cache");
    }
  }
}

const boutonTous = document.querySelector("#filtre-tous");

// Les filtres n'existent que sur projets.html : ailleurs, on ne fait rien.
if (boutonTous !== null) {
  for (const filtre of filtres) {
    document.querySelector(filtre[0]).addEventListener("click", function () {
      filtrer(filtre);
    });
  }
}
