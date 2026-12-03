import "../css/style.css";
import { getPlantes } from "./plants.js";
import { afficherPlantes, afficherKPIs, rechercherPlant } from "./affichage.js";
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

const inputRecherche = document.getElementById("recherche");
const emptyMessage = document.getElementById("empty-message");

inputRecherche.addEventListener("input", () => {



    const resultats = rechercherPlant(plantes);

    afficherPlantes(resultats);
    afficherKPIs(resultats);

    if (resultats.length === 0) {
        emptyMessage.hidden = false;
    }
    else {
        emptyMessage.hidden = true;
    }

});