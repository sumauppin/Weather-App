async function getWeather() {

  const city =
    document.getElementById("cityInput").value;

  const apiKey =
    "59a80cc5ec8760b0a316ee55359f1aaf";

  const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {

    const response = await fetch(url);

    const data = await response.json();

    console.log(data);

    if (data.cod != 200) {
      alert(data.message);
      return;
    }

    document.getElementById("cityName").innerText =
      data.name;

    document.getElementById("temperature").innerText =
      `${Math.round(data.main.temp)}°C`;

    document.getElementById("description").innerText =
      data.weather[0].description;

    document.getElementById("humidity").innerText =
      `Humidity: ${data.main.humidity}%`;

    document.getElementById("wind").innerText =
      `Wind Speed: ${data.wind.speed} km/h`;

  } catch (error) {

    console.log(error);

    alert("API not working yet. Please wait some time.");

  }

}