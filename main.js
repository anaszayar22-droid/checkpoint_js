// --- DÉFINITION DES FONCTIONS ---

function inverserChaine(str) {
    return str.split('').reverse().join('');
}

function compterCaracteres(str) {
    return str.length;
}

function majusculePremiereLettre(phrase) {
    return phrase.split(' ')
        .map(mot => mot.charAt(0).toUpperCase() + mot.slice(1))
        .join(' ');
}

function trouverMax(tab) {
    return Math.max(...tab);
}

function trouverMin(tab) {
    return Math.min(...tab);
}

function sommeTableau(tab) {
    return tab.reduce((acc, val) => acc + val, 0);
}

function filtrerTableau(tab, condition) {
    return tab.filter(condition);
}

function factorielle(n) {
    if (n === 0 || n === 1) return 1;
    let resultat = 1;
    for (let i = 2; i <= n; i++) {
        resultat *= i;
    }
    return resultat;
}

function estPremier(n) {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

function genererFibonacci(n) {
    let suite = [0, 1];
    if (n <= 0) return [];
    if (n === 1) return [0];
    
    for (let i = 2; i < n; i++) {
        suite.push(suite[i - 1] + suite[i - 2]);
    }
    return suite;
}

// --- AFFICHAGE DANS LA CONSOLE ---

console.log("--- Chaînes de caractères ---");
let maPhrase = "Bonjour tout le monde";
console.log("Inversion :", inverserChaine(maPhrase)); 
console.log("Nombre de caractères :", compterCaracteres("Salut !")); 
console.log("Majuscules :", majusculePremiereLettre("le chat mange la souris")); 

console.log("\n--- Tableaux ---");
let mesNombres = [12, 45, 2, 89, 34];
console.log("Maximum :", trouverMax(mesNombres));
console.log("Minimum :", trouverMin(mesNombres));
console.log("Somme totale :", sommeTableau(mesNombres));
console.log("Filtre (supérieur à 30) :", filtrerTableau(mesNombres, n => n > 30));

console.log("\n--- Mathématiques ---");
console.log("Factorielle de 5 :", factorielle(5));
console.log("Est-ce que 7 est premier ?", estPremier(7));
console.log("Est-ce que 10 est premier ?", estPremier(10));
console.log("Fibonacci (8 termes) :", genererFibonacci(8));