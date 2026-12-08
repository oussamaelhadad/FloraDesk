export async function getgeocoding() {
  const ville = document.getElementById("ville").value.trim();

  if (!ville) {
    console.log("Veuillez entrer une ville");
    return null;
  }

  try {
    const URLgeo = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(ville)}&count=1&countryCode=MA&language=fr&format=json`;
    const response = await fetch(URLgeo);

    if (!response.ok) {
      throw new Error("Erreur serveur");
    }

    const geodata = await response.json();

    if (!geodata.results || geodata.results.length === 0) {
      throw new Error("Ville introuvable");
    }

    const latitude = geodata.results[0].latitude;
    const longitude = geodata.results[0].longitude;

    console.log(latitude);
    console.log(longitude);

    return {
      latitude,
      longitude,
    };
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export async function getWeather() {
  const coordinates = await getgeocoding();

  if (!coordinates) {
    return;
  }
  const latitude = coordinates.latitude;
  const longitude = coordinates.longitude;
 
  try {
    const URLweather = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&timezone=auto`;

    const response = await fetch(URLweather);

    if (!response.ok) {
      throw new Error("Erreur serveur météo");
    }

    const weatherData = await response.json();

    console.log(weatherData);

    return weatherData;
  } catch (error) {
    console.log(error);
    throw error;
  }
}
