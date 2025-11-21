function getAQI() {
    let city = document.getElementById("city").value;

    if (city.trim() === "") {
        alert("Please enter a city name!");
        return;
    }

    fetch("/get_aqi?city=" + city)
        .then(response => response.json())
        .then(data => {

            // AQI
            let result = document.getElementById("result");
            let aqi = data.aqi;

            result.style.display = "block";

            if (aqi <= 50) {
                result.className = "good";
                result.textContent = `AQI: ${aqi} (Good)`;
            } else if (aqi <= 100) {
                result.className = "moderate";
                result.textContent = `AQI: ${aqi} (Moderate)`;
            } else if (aqi <= 200) {
                result.className = "poor";
                result.textContent = `AQI: ${aqi} (Poor)`;
            } else {
                result.className = "very-poor";
                result.textContent = `AQI: ${aqi} (Very Poor)`;
            }

            // Temperature & Humidity
            document.getElementById("extra").style.display = "block";
            document.getElementById("temp").textContent = "Temperature: " + data.temperature + "°C";
            document.getElementById("hum").textContent = "Humidity: " + data.humidity + "%";

        })
        .catch(error => {
            alert("Error fetching AQI. Check Flask server.");
        });
}