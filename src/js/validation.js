const form = document.getElementById("plant-form")

const nom = document.getElementById("nom");
const categorie = document.getElementById("categorie");
const quantite = document.getElementById("quantite");
const nomSC = document.getElementById("nom-scientifique");
const exposition = document.getElementById("exposition");
const prix = document.getElementById("prix");
const imgurl = document.getElementById("image")

const nomerror = document.getElementById("nom-error");
const nomSCerror = document.getElementById("nomSC-error")
const categorieerror = document.getElementById("categorie-error");
const quantiteerror = document.getElementById("quantite-error");
const prixerror = document.getElementById("prix-error");
const imageError = document.getElementById("image-error");
const expositionerror = document.getElementById("exposition-error")


function validerNom() {

    const regexNom = /^[A-Za-zÀ-ÿ\s-]+$/;

    if (nom.value.trim() === "") {
        nomerror.textContent = "Le nom est obligatoire";
        return false;
    }

    if (!regexNom.test(nom.value.trim())) {
        nomerror.textContent = "Le nom contient des caractères invalides";
        return false;
    }

    nomerror.textContent = "";
    return true;
}

function validerNomSC () {

    const regexNomSC = /^[A-Za-zÀ-ÿ0-9\s-]+$/

    if (nomSC.value.trim() === "" ) {
        nomSCerror.textContent = "Le nom scientifique est obligatoire";
        return false;
    }

    if(!regexNomSC.test(nomSC.value.trim())) {
        nomSCerror.textContent = "Le nom scientifique est pas valide";
        return false;
    }

    nomSCerror.textContent = "";
    return true;
}

function validerCategorie() {

    if (categorie.value === "") {
        categorieerror.textContent = "Veuillez choisir une catégorie";
        return false;
    }

    categorieerror.textContent = "";
    return true;
}

function validerQuantite() {

    if (quantite.value.trim() === "") {
        quantiteerror.textContent = "La quantité est obligatoire";
        return false;
    }

    if (!Number.isInteger(Number(quantite.value)) || Number(quantite.value) < 0) {
        quantiteerror.textContent = "Veuillez saisir une quantité valide";
        return false;
    }

    quantiteerror.textContent = "";
    return true;
}

function validerexposition() {

    if (exposition.value === "") {
        expositionerror.textContent = "Veuillez choisir une exposition";
        return false;
    }

    expositionerror.textContent = "";
    return true;
}

function validerprix () {
    if (prix.value.trim() === ""){
        prixerror.textContent = "Voullez entrer un prix";
        return false;
    }

    if (Number.isNaN(Number(prix.value)) || Number(prix.value) < 1){
        prixerror.textContent = "Voullez entrer un valide prix";
        return false;
    }

    prixerror.textContent = "";
    return true
}

function validerImageUrl() {

    if (imgurl.value.trim() === "") {
        imageError.textContent = "";
        return true;
    }

    if (!imgurl.checkValidity()) {
        imageError.textContent = "Veuillez saisir une URL valide";
        return false;
    }

    imageError.textContent = "";
    return true;
}


export function VFormulaire(ajouterPlante) {

  form.addEventListener("submit", (action) => {

    action.preventDefault();

    const nomValide = validerNom();
    const nomSCValide = validerNomSC();
    const categorieValide = validerCategorie();
    const quantiteValide = validerQuantite();
    const expositionValide = validerexposition();
    const prixValide = validerprix();
    const imageValide = validerImageUrl();

     if (nomValide && nomSCValide && categorieValide && quantiteValide && expositionValide && prixValide && imageValide) {

    const nouvellePlante = {
    id: idAModifier || Date.now(),
    name: nom.value.trim(),
    scientificName: nomSC.value.trim(),
    category: categorie.value,
    quantity: Number(quantite.value),
    exposition: exposition.value,
    price: Number(prix.value),
    image: imgurl.value.trim()
};

 ajouterPlante(nouvellePlante);

 form.reset();

 idAModifier = null;


 document.getElementById("btnAjtModf").textContent = "Ajouter la plante";

 }
});

}

let idAModifier = null;

export function remplirFormulaire(plante) {
const butn = document.getElementById("btnAjtModf")
    idAModifier = plante.id;
    butn.textContent = "Modifier"

    nom.value = plante.name;
    nomSC.value = plante.scientificName;
    categorie.value = plante.category;
    quantite.value = plante.quantity;
    exposition.value = plante.exposition;
    prix.value = plante.price;
    imgurl.value = plante.image;

}
