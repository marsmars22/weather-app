async function getWeather(coordinates) {
  const url =
    "https://api.open-meteo.com/v1/forecast?" +
    coordinates +
    "&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code";

  const response = await fetch(url);
  const data = await response.json();

  console.log("Весь ответ:", data);
  console.log("Температура:", data.current.temperature_2m);
  console.log("Влажность:", data.current.relative_humidity_2m);
}

async function getCity(city) {
  const url =
    `https://geocoding-api.open-meteo.com/v1/search` +
    `?name=${encodeURIComponent(city)}` +
    `&count=1` +
    `&language=ru` +
    `&format=json`;

  const response = await fetch(url);
  const data = await response.json();

  if (!data.results) {
    console.log("Город не найден");
    return;
  }

  const foundCity = data.results[0];

  console.log("Город:", foundCity.name);
  console.log("Широта:", foundCity.latitude);
  console.log("Долгота:", foundCity.longitude);
  let coordinates =
    `latitude=${foundCity.latitude}` + `&longitude=${foundCity.longitude}`;
  return coordinates;
}

const form = document.querySelector(".weather-form");
const cityInput = document.querySelector(".city-input");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const city = cityInput.value;
  const coordinates = await getCity(city);

  if (!coordinates) {
    return;
  }

  getWeather(coordinates);
});
