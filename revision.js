/**
 * Révision du code JavaScript
 * Date 08/01/25
 * Auteur : Madi-Soilihi Bounou Ben
 */

//La déclaration de variable
//1. Je déclare une variable  pour enregistrer le nom du village
let nomVillage = "Acoua";
console.log("Nom village :", nomVillage);

//2. Je déclare une variable pour enregistrer le nom de mon chanteur préféré
const nomChanteurPrefere = "Popcaan";

//3. J'affiche dans le console le nom de mon chanteur
console.log("Nom du chanteur préféré : ", nomChanteurPrefere);

//4. Je crée une variable pour enregistrer l'âge de mon chanteur
let ageChanteur = 42;
console.log("Âge de mon chanteur préféré : ", ageChanteur);

// 5. Je crée un tableau qui liste les 5 albums de mon chanteur
const albums = ["Feel good","Waiting So Long","Dream","Mad Man","Road haffi tek"];


// 6. j'affiche dans la console les albums N°1, N°4 et N°5
console.log("Album 1 : ",albums[0]);
console.log("Album 4 : ",albums[3]);
console.log("Album 5 : ",albums[4])

/**
 * 7. je crée un disque CD sous forme d'objet. 
 * Le disque contient 1 morceaux.
 * Les informations du moreau sont :
 * Titre
 * nom du chanteur
 * date de sortie
 * durée
 * style de musique
 * compositeur
 * auteur
 * prix
 * lien vers youtube
 */ 

//Disque CD sous forme d'objet

// 7. Je crée un disque CD sous forme d'objet
const disqueCd = ({
  titre: "Feel Good",
  chanteur: "Popcaan",
  dateSortie: "2016-02-14",
  duree: "3:47",
  styleMusique: "Dancehall / Modern Dancehall",
  compositeur: "Popcaan, Notnice",
  auteur: "Popcaan",
  prix: 12.99,
  lienYoutube: "https://www.youtube.com/watch?v=21qjDqAWY3g"
});



// 8.J'affiche dans la console tout l'objet
console.log(disqueCd);

// 9. j'affiche dans la console le lien vers Youtube de l'objet
console.log(disqueCd.lienYoutube);

// 10. J'affiche dans la console TOUT en MAJUSCULE le titre du morceau
console.log("titre du morceau :", disqueCd.titre.toUpperCase());

// 11. Je'affiche dans la console TOUT en minuscule le style du morceau
console.log(disqueCd.styleMusique.toLowerCase());

// 12. Je déclare une liste de notes : 34, 26, 86, 33, 17, 68
let notes = [34, 26, 86, 33, 17, 68];

// 13. Je récupère la plus grand nombre et je l'affiche dans la console
let noteMax = Math.max(...notes);
console.log("La plus grande note est :", noteMax);

// 14. J'affiche dans la console le plus petit nom 
//les trois petits point permet de recopier les donnés du tableau
let noteMin = Math.min(...notes);
console.log("La plus petite note est :", noteMin);


let tableauFruits = ["Manga", "Papaye", "Fenessi", "Tundra", "Sindza" ];
let tableauLegumes = ["Demba", "Tamati","Dodoki","Bengani", "Mafana"];

console.log("Fusion des fruits et légumes : ", ...tableauFruits, ...tableauLegumes);

//Je fusionne les tableaux fruits et de légumes
//J'utilise le recopie à l'aide des trois points successifs sans espace
let fusionTableauxFruitsLegumes = [...tableauFruits, ...tableauLegumes];
console.log("Fusion des fruits et légumes : ", fusionTableauxFruitsLegumes);

//La notion de MAP
//Une MAP permet de structurer (coder) les informations sous forme de couple.
//Le couple est formé d'une clé et d'une valeur clée-valeur ou key-value (anglais)
//MAP() est un objet
//Je vais créer une ou plusieurs instances issues de l'objet MAP()
let mapVetements = new Map([
    ["t-shirt" , 100],
    ["chemise" , 200],
    ["robes" , 300],
    ["salouva" , 250]
]);

console.log("### mapVetement initiale : ", mapVetements);
// J'utilise des Getters et Setters pour manipuler la map
//Getter (anglais) signifie accesseurs. Il permet d'accéder à la map. 
// Pour accéder, j'utilise la méthode get().
console.log("Il y a", mapVetements.get("t-shirt"), "t-shirt");

console.log("Il y a", mapVetements.get("salouva"), "salouva");


//Setter (anglais) signifie modifier. 
// Il permet de modifier le couple dans la map ou d'ajouter un nouveau couple. 
// Pour modifier, j'utilise la méthode set().
mapVetements.set("pantalon", 150);

console.log("### mapVetements modifié : ", mapVetements);
console.log("### mapVetements Taille(size) : ", mapVetements.size);

//la boucle forEach récupère
mapVetements.forEach(function(value, key){
  console.log(key, " => ", value);
});

console.log("T-shirt existe-il ? : ", mapVetements.has("t-shirt"));

let couplesMap = mapVetements.entries();
console.log("couplesMap : ", couplesMap);

for (let couple of couplesMap) {
  console.log(couple);
}

console.log("=== Deuxième boucle For appliquée à la MAP ===");

for (let c of mapVetements.entries()){
  console.log(c);
}

//La méthode value() récupère uniquement les valeurs de la map.
let valeurs = mapVetements.values();

//La boucle for() récupère chaque valeur individuellement
console.log("=== Deuxième façon de récupérer les valeurs de la map ===");
for (let valeur of mapVetements.values()){
  console.log(valeur);
}