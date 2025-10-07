document.getElementById("searchForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const cityInput = document.querySelector('input[name="city"]');
  const cityName = cityInput.value.trim();
  const apiKey = "9cf36f3ea9e5f1d65e6c91bb9315fff1"; // your API key

  if (cityName !== "") {
    // Weatherbit API endpoint
     const url = `https://api.weatherbit.io/v2.0/current?city=${cityName},IN&key=${apiKey}`;
    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        console.log(data); // for debugging

        if (data && data.data && data.data.length > 0) {
          const weather = data.data[0];
          document.getElementById("weatherInfo").innerHTML = `
            <h2>${weather.city_name}, ${weather.country_code}</h2>
            <p><strong>Temperature:</strong> ${weather.temp} °C</p>
            <p><strong>Weather:</strong> ${weather.weather.description}</p>
            <p><strong>Humidity:</strong> ${weather.rh}%</p>
            <p><strong>Wind Speed:</strong> ${weather.wind_spd} m/s</p>
          `;
        } else {
          document.getElementById("weatherInfo").innerHTML = `<p>❌ City not found</p>`;
        }
      })
      .catch((error) => {
        console.error("Error fetching weather data:", error);
        document.getElementById("weatherInfo").innerHTML = `<p>⚠️ Error fetching weather</p>`;
      });
  }
});
