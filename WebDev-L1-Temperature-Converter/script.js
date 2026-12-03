
const temperatureInput = document.getElementById("temperature");
const unitSelect = document.getElementById("unit");
const convertBtn = document.getElementById("convertBtn");
const errorMessage = document.getElementById("errorMessage");
const results = document.getElementById("results");

const celsiusResult = document.getElementById("celsiusResult");
const fahrenheitResult = document.getElementById("fahrenheitResult");
const kelvinResult = document.getElementById("kelvinResult");

// Convert temperature
function convertTemperature() {

    const temperature = temperatureInput.value.trim();
    const unit = unitSelect.value;

    if (temperature === "" || !Number.isFinite(Number(temperature))) {
        errorMessage.textContent = "Please enter a valid temperature.";
        resetResults();
        return;
    }

    const value = Number(temperature);

    let celsius;

    if (unit === "celsius") {
        celsius = value;
    } else if (unit === "fahrenheit") {
        celsius = (value - 32) * 5 / 9;
    } else {
        celsius = value - 273.15;
    }

    if (celsius < -273.15) {
        errorMessage.textContent =
            "Temperature cannot be below absolute zero (-273.15 °C).";
        resetResults();
        return;
    }

    errorMessage.textContent = "";

    const fahrenheit = (celsius * 9 / 5) + 32;
    const kelvin = celsius + 273.15;

    celsiusResult.textContent = celsius.toFixed(2) + " °C";
    fahrenheitResult.textContent = fahrenheit.toFixed(2) + " °F";
    kelvinResult.textContent = kelvin.toFixed(2) + " K";

    results.classList.add("show");
}

// Reset results
function resetResults() {
    celsiusResult.textContent = "-- °C";
    fahrenheitResult.textContent = "-- °F";
    kelvinResult.textContent = "-- K";

    results.classList.remove("show");
}
// Clear all inputs and results
const clearBtn = document.getElementById("clearBtn");

clearBtn.addEventListener("click", function () {
    temperatureInput.value = "";
    unitSelect.value = "celsius";

    errorMessage.textContent = "";

    resetResults();
});

// Convert button
convertBtn.addEventListener("click", convertTemperature);

// Clear old results when input changes
temperatureInput.addEventListener("input", function () {
    resetResults();
    errorMessage.textContent = "";
});

unitSelect.addEventListener("change", function () {
    resetResults();
    errorMessage.textContent = "";
});

// Allow Enter key conversion
temperatureInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        convertTemperature();
    }
});
