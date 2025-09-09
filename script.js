 const apiKey = "9b78047b26eb620e1b6b0e8cb31e2b6a"; // 🔑 Replace with your OpenWeatherMap API key

    async function getWeather() {
      const city = document.getElementById("city").value;
      const weatherDiv = document.getElementById("weather");

      if (!city) {
        weatherDiv.innerHTML = "<p>Please enter a city name 🌍</p>";
        return;
      }

      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

      try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod === "404") {
          weatherDiv.innerHTML = "<p>City not found ❌</p>";
          return;
        }

        const { name } = data;
        const { temp, feels_like, humidity } = data.main;
        const { speed } = data.wind;
        const { description, icon } = data.weather[0];

        weatherDiv.innerHTML = `
          <h2>${name}</h2>
          <div class="icon"> <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${description}"> </div>
          <p>${description.toUpperCase()}</p>
          <div class="details">
            🌡️ Temperature: ${temp}°C <br>
            🤗 Feels Like: ${feels_like}°C <br>
            💧 Humidity: ${humidity}% <br>
            🌬️ Wind Speed: ${speed} m/s
          </div>
        `;
      } catch (error) {
        weatherDiv.innerHTML = "<p>⚠️ Error fetching weather data</p>";
      }
    }