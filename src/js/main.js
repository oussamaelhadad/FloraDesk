import "../css/style.css";
import { getPlantes } from "./plants.js";
import { afficherPlantes, afficherKPIs, rechercheEtCategory, trierParAlphCr,
    trierParAlphDc, trierParQuantiteCr, trierParQuantiteDc, trierparprixCr, trierparprixDc, afficherWeather } from "./affichage.js";
import { VFormulaire, remplirFormulaire } from "./validation.js";
import { getWeather } from "./meteo.js";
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



const inputRecherche = document.getElementById("recherche");
const categorie = document.getElementById("filtre-categorie");
const emptyMessage = document.getElementById("empty-message");

let resultats = [...plantes];

function actualiserRecherche() {

    resultats = rechercheEtCategory(
        plantes, inputRecherche.value.toLowerCase().trim(), categorie.value
    );

    afficherPlantes(resultats);
    afficherKPIs(plantes);


    emptyMessage.hidden = resultats.length !== 0;
}

inputRecherche.addEventListener("input", actualiserRecherche);

categorie.addEventListener("change", actualiserRecherche);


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
    afficherKPIs(plantes);

});

    const form = document.getElementById("meteo-form");
    const loading = document.getElementById("meteo-loading");
    const error = document.getElementById("meteo-error");
            
    form.addEventListener("submit", async (event) => {
    event.preventDefault();
        loading.hidden = false;

        try {
        const data = await getWeather();

        afficherWeather(data);

        error.textContent = ""

    } catch (err) {
        

        error.textContent = "Impossible de récupérer la météo. Vérifiez votre connexion ou le nom de la ville.";

        console.log("Erreur météo :", err);

    } finally {
        loading.hidden = true;
    }
});






const btn = document.getElementById("btn-changer")

btn.addEventListener("click", () => {
    const plant = document.querySelectorAll(".plants")

    const arr = Array.from(plant);

    arr.map((p) => {
        arr[0].classList.add()
    })
})