const button = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const result = document.getElementById("weatherResult");

const apiKey = "a08cce5c99d3708e82d228bfa5bccdc3";

button.addEventListener("click", () => {
  const city = cityInput.value;

  if (city === "") {
    result.innerHTML = "Please enter a city name";
    return;
  }

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(response => response.json())
    .then(data => {
      result.innerHTML = `
        <h3>${data.name}</h3>
        <p>Temperature: ${data.main.temp} °C</p>
        <p>Weather: ${data.weather[0].description}</p>
      `;
    })
    .catch(() => {
      result.innerHTML = "City not found";
    });
});
