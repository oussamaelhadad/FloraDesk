export async function getPlantes() {
    try {
        const url = `${import.meta.env.BASE_URL}plants.json`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`Erreur HTTP : ${response.status}`);
        }

        const data = await response.json();

        return data.plants;

    } catch (error) {
        console.error("Erreur de chargement des plantes :", error);
        throw error;
    }

}