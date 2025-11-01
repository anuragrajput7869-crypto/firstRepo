async function getWeather() {
  const city = document.getElementById("city").value;
  const weatherDiv = document.getElementById("weather");

  if (city === "") {
    weatherDiv.innerHTML = "<p>Please enter a city name.</p>";
    return;
  }

  const apiKey = "https://api.openweathermap.org/data/2.5/weather?q=" + city + "&appid=YOUR_API_KEY&units=metric";

  try {
    const response = await fetch(apiKey);
    const data = await response.json();

    if (data.cod === "404") {
      weatherDiv.innerHTML = "<p>City not found </p>";
      return;
    }

    const icon = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    weatherDiv.innerHTML = `
      <h3>${data.name}, ${data.sys.country}</h3>
      <img src="${icon}" alt="Weather icon">
      <h2>${data.main.temp}°C</h2>
      <p>${data.weather[0].description}</p>
    `;
  } catch (error) {
    weatherDiv.innerHTML = "<p>Error fetching data.</p>";
  }
}
