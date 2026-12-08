export async function getPlantes() {
    try {
        const response = await fetch("/plants.json");

        if (!response.ok) {
            throw new Error("Erreur lors du chargement des plantes");
        }

        const data = await response.json();

        return data.plants;

    } catch (error) {
        console.log("Erreur :", error);
         document.getElementById("plants-error").textContent =
        "Impossible de charger les plantes. Veuillez réessayer.";
        throw error;
    }

}