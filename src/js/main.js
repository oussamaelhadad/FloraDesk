import "../css/style.css";
import { getPlantes } from "./plants.js";
import { afficherPlantes } from "./affichage.js";
import { afficherKPIs } from "./affichage.js";
import { VFormulaire } from "./validation.js";
let plantes = await getPlantes();


console.log("Données récupérées :", plantes);

afficherPlantes(plantes);
afficherKPIs(plantes);

VFormulaire((nouvellePlante) => {
plantes.push(nouvellePlante);
afficherPlantes(plantes);
afficherKPIs(plantes);

});

