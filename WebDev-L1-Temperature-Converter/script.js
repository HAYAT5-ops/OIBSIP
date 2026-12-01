
const temperatureInput = document.getElementById("temperature");
const unitSelect = document.getElementById("unit");
const convertBtn = document.getElementById("convertBtn");
const errorMessage = document.getElementById("errorMessage");

const celsiusResult = document.getElementById("celsiusResult");
const fahrenheitResult = document.getElementById("fahrenheitResult");
const kelvinResult = document.getElementById("kelvinResult");

convertBtn.addEventListener("click", function () {

    const temperature = temperatureInput.value.trim();
    const unit = unitSelect.value;

    // Check for empty or invalid input
    if (temperature === "" || !Number.isFinite(Number(temperature))) {
        errorMessage.textContent = "Please enter a valid temperature.";
        resetResults();
        return;
    }

    const value = Number(temperature);

    // Convert the input value into Celsius
    let celsius;

    if (unit === "celsius") {
        celsius = value;
    } else if (unit === "fahrenheit") {
        celsius = (value - 32) * 5 / 9;
    } else if (unit === "kelvin") {
        celsius = value - 273.15;
    }

    // Check absolute zero
    if (celsius < -273.15) {
        errorMessage.textContent =
            "Temperature cannot be below absolute zero (-273.15 °C).";
        resetResults();
        return;
    }

    errorMessage.textContent = "";

    // Calculate all three temperature units
    const fahrenheit = (celsius * 9 / 5) + 32;
    const kelvin = celsius + 273.15;

    // Display the results
    celsiusResult.textContent = celsius.toFixed(2) + " °C";
    fahrenheitResult.textContent = fahrenheit.toFixed(2) + " °F";
    kelvinResult.textContent = kelvin.toFixed(2) + " K";
});

// Reset results when input is invalid
function resetResults() {
    celsiusResult.textContent = "-- °C";
    fahrenheitResult.textContent = "-- °F";
    kelvinResult.textContent = "-- K";
}
