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

    if (plante.quantity === 0) {
      stock.textContent = "Repture de stock";
      stock.className = "text-red-400 font-semibold";
    } else if (plante.quantity <= 5) {
      stock.textContent = "Stock critique";
      stock.className = "text-red-600 font-semibold bg-red-100 rounded-l";
    } else {
      stock.textContent = "Disponible";
      stock.className = "text-green-600 font-bold";
    }

    card.className =
      "plants bg-white rounded-2xl p-5 shadow-lg border border-[#DCE8DF]";

    nom.className = "text-xl font-bold text-[#173B2B]";
    categorie.className = "text-sm text-[#16834A] font-medium mt-1";
    description.className = "text-sm text-gray-600 mt-3";
    quantite.className = "text-sm font-semibold mt-3";
    prix.className = "text-lg font-bold text-[#173B2B] mt-2";
    image.className = "w-full h-48 object-cover rounded-xl";
    btnM.className =
      "inline-flex items-center justify-center bg-[#16834A] hover:bg-[#126B3C] text-white text-sm font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#16834A] focus:ring-offset-2 mt-3 mr-2";
    btnS.className =
      "inline-flex items-center justify-center bg-red-600 text-amber-50 text-sm font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 active:scale-95 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2 mt-3";

    btnM.dataset.id = plante.id;
    btnS.dataset.id = plante.id;

    card.append(
      nom,
      categorie,
      description,
      quantite,
      prix,
      stock,
      image,
      btnM,
      btnS,
    );
    container.append(card);
  });
}

const references = document.getElementById("total-references");
const quantite = document.getElementById("total-quantite");
const valeur = document.getElementById("total-valeur");

export function afficherKPIs(plantes) {
  references.textContent = plantes.filter((plante) => plante.price > 0).length;

  quantite.textContent = plantes.reduce(
    (total, plante) => total + plante.quantity,
    0,
  );

  valeur.textContent =
    plantes.reduce(
      (total, plante) => total + plante.quantity * plante.price,
      0,
    ) + " DH";
}

export function rechercheEtCategory(plantes, recherche, categorieChoisie) {
  const resultats = plantes.filter((plante) => {
    const nomCorrespond = plante.name.toLowerCase().includes(recherche.toLowerCase()) || plante.scientificName.toLowerCase().includes(recherche.toLowerCase());

    const categoryCorrespond =
      categorieChoisie === "" || plante.category === categorieChoisie;

    return nomCorrespond && categoryCorrespond;
  });

  return resultats;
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

export function afficherWeather(data) {
  const input = document.getElementById("ville").value;
  const container = document.getElementById("meteo-resultats");
  container.innerHTML = "";

  const ville = document.createElement("h1");
  const temperature = document.createElement("h1");
  const precipitation = document.createElement("p");
  const wind = document.createElement("p");
  const humidity = document.createElement("p");
  const Conseil = document.createElement("p");

  ville.className =
    "text-2xl md:text-3xl font-bold capitalize text-green-800 bg-green-50 border border-green-200 rounded-xl px-4 py-2 inline-block mt-6 mb-3 shadow-sm";
  temperature.className =
    "text-5xl md:text-6xl font-extrabold text-emerald-600 mb-4 tracking-tight";
  precipitation.className =
    "inline-block text-sm md:text-base font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-full px-4 py-1.5 mr-2 mt-2";
  wind.className =
    "inline-block text-sm md:text-base font-semibold text-slate-700 bg-slate-100 border border-slate-200 rounded-full px-4 py-1.5 mr-2 mt-2";
  humidity.className =
    "inline-block text-sm md:text-base font-semibold text-teal-700 bg-teal-50 border border-teal-200 rounded-full px-4 py-1.5 mt-2";
  Conseil.className =
    "text-base md:text-lg font-semibold text-amber-800 bg-amber-50 border-l-4 border-amber-400 rounded-xl p-4 mt-5 shadow-sm";

  ville.textContent = input;
  temperature.textContent = data.current.temperature_2m + " °C";
  precipitation.textContent =
    "Précipitations :" + data.current.precipitation + "mm";
  wind.textContent = "vent :" + data.current.wind_speed_10m + "km/h";
  humidity.textContent = "humidity :" + data.current.relative_humidity_2m + "%";

  if (data.current.precipitation > 5) {
    Conseil.textContent =
      "Les précipitations sont importantes. Réduisez l'arrosage extérieur.";

} else if (data.current.wind_speed_10m > 35) {
    Conseil.textContent =
      "Le vent est fort. Surveillez le dessèchement du sol.";

} else if (data.current.temperature_2m >= 35) {
    Conseil.textContent =
      "La chaleur est très élevée. Vérifiez régulièrement l'humidité du sol.";

} else if (data.current.temperature_2m >= 28) {
    Conseil.textContent =
      "Il fait chaud. Privilégiez l'arrosage tôt le matin ou en fin de journée.";

} else {
    Conseil.textContent =
      "Les conditions météo sont favorables. Maintenez un arrosage régulier selon les besoins de vos plantes.";
}

  container.append(ville, temperature, precipitation, wind, humidity, Conseil);
}
