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
    const btnM = document.createElement("buttun")

    image.src = plante.image;
    image.alt = plante.name;
    nom.textContent = plante.name;
    categorie.textContent = plante.category;
    description.textContent = plante.exposition;
    quantite.textContent = `Quantite: ${plante.quantity}`;
    prix.textContent = `Prix: ${plante.price}`;
    btnM.textContent = "Modifier";
    
    if(plante.quantity === 0){
        stock.textContent = "Rupture de stock";
        stock.className = "text-red-600 font-semibold";
    }
        else if (plante.quantity <= 5){
        stock.textContent = "Stock faible";
        stock.className = "text-yellow-600 font-semibold";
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
    btnM.className = "inline-flex items-center justify-center bg-[#16834A] hover:bg-[#126B3C] text-white text-sm font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#16834A] focus:ring-offset-2 mt-3";
    
    btnM.dataset.id = plante.id;
    
    card.append(nom, categorie, description, quantite, prix, stock, image, btnM);
    container.append(card);
    })
}

const references = document.getElementById("total-references");
const quantite = document.getElementById("total-quantite");
const valeur = document.getElementById("total-valeur");

export function afficherKPIs(plantes) {


    references.textContent = plantes.length;

    quantite.textContent = plantes.reduce((total, plante) => total + plante.quantity, 0);

    valeur.textContent = plantes.reduce((total, plante) => total + (plante.quantity * plante.price), 0) + " DH";
}
