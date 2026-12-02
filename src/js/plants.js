export async function getPlantes() {
    const response = await fetch("/plants.json");
    const data = await response.json();

    return data.plants;
}

