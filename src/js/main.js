import "../css/style.css";
import { getPlantes } from "./plants.js";
import { afficherPlantes, afficherKPIs, rechercherPlant, filtrerCategories, trierParAlphCr,
    trierParAlphDc, trierParQuantiteCr, trierParQuantiteDc, trierparprixCr, trierparprixDc } from "./affichage.js";
import { VFormulaire, remplirFormulaire } from "./validation.js";
let plantes = await getPlantes();


console.log("Données récupérées :", plantes);

afficherPlantes(plantes);
afficherKPIs(plantes);

VFormulaire((nouvellePlante) => {
 const index = plantes.findIndex(
        (p) => p.id === nouvellePlante.id
    );

    if (index !== -1) {
        plantes[index] = nouvellePlante;
    } 
    else {
        plantes.push(nouvellePlante);
    }


afficherPlantes(plantes);
afficherKPIs(plantes);

});

const container = document.getElementById("plants-container");

container.addEventListener("click", (event) => {

    if (event.target.dataset.action === "modifier") {

        const id = event.target.dataset.id;
        const plante = plantes.find((p) => p.id == id);

        if (plante) {
            remplirFormulaire(plante);
        }
    }

});

container.addEventListener("click", (eventD) => {
    if (eventD.target.dataset.action === "supprimer") {

        const id = eventD.target.dataset.id;
        const plante = plantes.find((p) => p.id == id);

        if (plante) {
            removePlant(plante);
        }


    }
});

function removePlant(plante) {

    const confirmation = confirm("Voulez-vous supprimer cette plante ?");

    if (confirmation) {

        plantes = plantes.filter((p) => p.id != plante.id);

        afficherPlantes(plantes);
        afficherKPIs(plantes);
    }

}

let resultats = [...plantes];

const inputRecherche = document.getElementById("recherche");
const emptyMessage = document.getElementById("empty-message");

inputRecherche.addEventListener("input", () => {

    resultats = rechercherPlant(plantes);

    afficherPlantes(resultats);
    afficherKPIs(resultats);

    emptyMessage.hidden = resultats.length !== 0;
});


const categorie = document.getElementById("filtre-categorie");

categorie.addEventListener("change", () => {

    resultats = filtrerCategories(plantes);

    afficherPlantes(resultats);
    afficherKPIs(resultats);
});


const tri = document.getElementById("tri");

tri.addEventListener("change", () => {

    const plantResults = [...resultats];

    if (tri.value === "nom-asc") {
        trierParAlphCr(plantResults);

    } else if (tri.value === "nom-desc") {
        trierParAlphDc(plantResults);

    } else if (tri.value === "prix-asc") {
        trierparprixCr(plantResults);

    } else if (tri.value === "prix-desc") {
        trierparprixDc(plantResults);

    } else if (tri.value === "quantite-asc") {
        trierParQuantiteCr(plantResults);

    } else if (tri.value === "quantite-desc") {
        trierParQuantiteDc(plantResults);
    }

    afficherPlantes(plantResults);
    afficherKPIs(plantResults);

});