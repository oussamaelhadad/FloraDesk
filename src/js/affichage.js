const container = document.getElementById("plants-container");

export function afficherPlantes(plantes) {
container.innerHTML = "";
 plantes.forEach((plante) => {
    
    const card = document.createElement("article");
    const nom = document.createElement("h3");
    const categorie = document.createElement("p");
    const description = document.createElement("p");
    const quantite = document.createElement("p");
    const prix = document.createElement("p");
    const stock = document.createElement("span");
    const image = document.createElement("img");
    const btnM = document.createElement("button");
    const btnS = document.createElement("button");

    btnM.dataset.id = plante.id;
    btnS.dataset.id = plante.id;

    btnM.dataset.action = "modifier";
    btnS.dataset.action = "supprimer";

    image.src = plante.image;
    image.alt = plante.name;
    nom.textContent = plante.name;
    categorie.textContent = plante.category;
    description.textContent = plante.exposition;
    quantite.textContent = `Quantite: ${plante.quantity}`;
    prix.textContent = `Prix: ${plante.price} DH`;
    btnM.textContent = "Modifier";
    btnS.textContent = "Suprimer";
    
    if(plante.quantity === 0){
        stock.textContent = "Repture de stock";
        stock.className = "text-red-400 font-semibold";
    }
        else if (plante.quantity <= 5){
        stock.textContent = "Stock critique";
        stock.className = "text-red-600 font-semibold bg-red-100 rounded-l";
        }
        else{
            stock.textContent = "Disponible";
            stock.className = "text-green-600 font-bold";            
        }


    card.className = "bg-white rounded-2xl p-5 shadow-lg border border-[#DCE8DF]";
     
    nom.className = "text-xl font-bold text-[#173B2B]";
    categorie.className = "text-sm text-[#16834A] font-medium mt-1";
    description.className = "text-sm text-gray-600 mt-3";
    quantite.className = "text-sm font-semibold mt-3";
    prix.className = "text-lg font-bold text-[#173B2B] mt-2";
    image.className = "w-full h-48 object-cover rounded-xl";
    btnM.className = "inline-flex items-center justify-center bg-[#16834A] hover:bg-[#126B3C] text-white text-sm font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#16834A] focus:ring-offset-2 mt-3 mr-2";
    btnS.className = "inline-flex items-center justify-center bg-red-600 text-amber-50 text-sm font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 active:scale-95 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2 mt-3";
    
    btnM.dataset.id = plante.id;
    btnS.dataset.id = plante.id;
    
    card.append(nom, categorie, description, quantite, prix, stock, image, btnM, btnS);
    container.append(card);
    })
}

const references = document.getElementById("total-references");
const quantite = document.getElementById("total-quantite");
const valeur = document.getElementById("total-valeur");

export function afficherKPIs(plantes) {

    references.textContent  = plantes.filter(plante => plante.price > 0).length;

    quantite.textContent = plantes.reduce((total, plante) => total + plante.quantity, 0);

    valeur.textContent = plantes.reduce((total, plante) => total + (plante.quantity * plante.price), 0) + " DH";
}


export function rechercherPlant (plantes) {
    const rechercher = document.getElementById("recherche").value;

     const resultats = plantes.filter((plante) => 
        plante.name.toLowerCase().includes(rechercher) ||
        plante.scientificName.toLowerCase().includes(rechercher)
    );

    return resultats

}

export function filtrerCategories(plantes) {

    const categorie = document.getElementById("filtre-categorie");

    if (categorie.value === "") {
        return plantes;
    }

    const resultat = plantes.filter((plante) => {
        return plante.category === categorie.value;
    });

    return resultat;
}

export function trierparprixCr(plantes) {
    plantes.sort((a, b) => {
        return a.price - b.price;
    });
    return plantes;
}

export function trierparprixDc(plantes) {
    plantes.sort((a, b) => {
        return b.price - a.price;
    });
    return plantes;
}

export function trierParAlphCr(plantes) {
    plantes.sort((a, b) => {
        return a.name.localeCompare(b.name);
    });
    return plantes;
}

export function trierParAlphDc(plantes) {
    plantes.sort((a, b) => {
        return b.name.localeCompare(a.name);
    });
    return plantes;
}

export function trierParQuantiteCr(plantes) {
    plantes.sort((a, b) => {
        return a.quantity - b.quantity;
    });
    return plantes;
}

export function trierParQuantiteDc(plantes) {
    plantes.sort((a, b) => {
        return b.quantity - a.quantity;
    });
    return plantes;
}