
const aCategorySelect = document.getElementById("a-category");
const eValueInput = document.getElementById("e-input-value");
const cFromSelect = document.getElementById("c-from-unit");
const kToSelect = document.getElementById("k-to-unit");
const jSwapButton = document.getElementById("j-swap-button");
const gResetButton = document.getElementById("g-reset-button");
const iResultValue = document.getElementById("i-result-value");
const hResultDescription = document.getElementById("h-result-description");
const bErrorMessage = document.getElementById("b-error-message");

const zUnitData = {
    length: {
        units: [
            { value: "m", label: "Mètre (m)" },
            { value: "km", label: "Kilomètre (km)" },
            { value: "cm", label: "Centimètre (cm)" },
            { value: "mm", label: "Millimètre (mm)" }
        ],
        factors: { m: 1, km: 1000, cm: 0.01, mm: 0.001 }
    },
    mass: {
        units: [
            { value: "kg", label: "Kilogramme (kg)" },
            { value: "g", label: "Gramme (g)" },
            { value: "mg", label: "Milligramme (mg)" },
            { value: "t", label: "Tonne (t)" }
        ],
        factors: { kg: 1, g: 0.001, mg: 0.000001, t: 1000 }
    },
    temperature: {
        units: [
            { value: "C", label: "Celsius (°C)" },
            { value: "F", label: "Fahrenheit (°F)" },
            { value: "K", label: "Kelvin (K)" }
        ]
    }
};

// Ajouter les unités dans les deux listes déroulantes.
function aConvertTemperature(value, fromUnit, toUnit) {
    let celsius;

    if (fromUnit === "C") {
        celsius = value;
    } else if (fromUnit === "F") {
        celsius = (value - 32) * 5 / 9;
    } else {
        celsius = value - 273.15;
    }

    if (toUnit === "C") {
        return celsius;
    }

    if (toUnit === "F") {
        return (celsius * 9 / 5) + 32;
    }

    return celsius + 273.15;
}

// Effectuer la conversion pour la longueur ou la masse.

function bConvertWithFactors(value, fromUnit, toUnit, factors) {
    // On passe d'abord à l'unité de base, puis à l'unité demandée.
    const valueInBaseUnit = value * factors[fromUnit];
    return valueInBaseUnit / factors[toUnit];
}

// Afficher le résultat ou un message d'erreur.

function cFormatNumber(number) {
    return new Intl.NumberFormat("fr-FR", {
        maximumFractionDigits: 6
    }).format(number);
}

// Retourner le symbole de chaque unité.

function dGetUnitSymbol(unit) {
    const symbols = {
        m: "m",
        km: "km",
        cm: "cm",
        mm: "mm",
        kg: "kg",
        g: "g",
        mg: "mg",
        t: "t",
        C: "°C",
        F: "°F",
        K: "K"
    };

    return symbols[unit];
}

//Afficher une erreur et effacer l'ancien résultat.

function eLoadUnits() {
    const selectedCategory = aCategorySelect.value;
    const units = zUnitData[selectedCategory].units;

    cFromSelect.innerHTML = "";
    kToSelect.innerHTML = "";

    units.forEach(function (unit) {
        const optionFrom = document.createElement("option");
        optionFrom.value = unit.value;
        optionFrom.textContent = unit.label;
        cFromSelect.appendChild(optionFrom);

        const optionTo = document.createElement("option");
        optionTo.value = unit.value;
        optionTo.textContent = unit.label;
        kToSelect.appendChild(optionTo);
    });
    cFromSelect.selectedIndex = 0;
    kToSelect.selectedIndex = 1;

    iUpdateResult();
}

//Convertir une température vers Celsius, puis de Celsius vers l'unité demandée.

function fResetConverter() {
    aCategorySelect.value = "length";
    eValueInput.value = "";
    eLoadUnits();
}

function gShowError(message) {
    bErrorMessage.textContent = message;
    iResultValue.textContent = "—";
    hResultDescription.textContent = "Vérifiez la valeur saisie.";
}

// Inverser les unités de départ et d'arrivée.

function hSwapUnits() {
    const temporaryUnit = cFromSelect.value;
    cFromSelect.value = kToSelect.value;
    kToSelect.value = temporaryUnit;
    iUpdateResult();
}

//Remettre le convertisseur à son état initial.

function iUpdateResult() {
    const rawValue = eValueInput.value.trim();

    if (rawValue === "") {
        iResultValue.textContent = "—";
        hResultDescription.textContent = "Le résultat apparaîtra ici.";
        bErrorMessage.textContent = "";
        return;
    }

    const value = Number(rawValue);

    if (!Number.isFinite(value)) {
        gShowError("Veuillez saisir une valeur numérique valide.");
        return;
    }

    const category = aCategorySelect.value;
    const fromUnit = cFromSelect.value;
    const toUnit = kToSelect.value;

    let convertedValue;

    if (category === "temperature") {
        convertedValue = aConvertTemperature(value, fromUnit, toUnit);
    } else {
        convertedValue = bConvertWithFactors(
            value,
            fromUnit,
            toUnit,
            zUnitData[category].factors
        );
    }

    if (!Number.isFinite(convertedValue)) {
        gShowError("La conversion n'a pas pu être effectuée.");
        return;
    }

    bErrorMessage.textContent = "";
    iResultValue.textContent = cFormatNumber(convertedValue) + " " + dGetUnitSymbol(toUnit);
    hResultDescription.textContent =
        cFormatNumber(value) + " " + dGetUnitSymbol(fromUnit) +
        " = " + cFormatNumber(convertedValue) + " " + dGetUnitSymbol(toUnit);
}

aCategorySelect.addEventListener("change", eLoadUnits);
eValueInput.addEventListener("input", iUpdateResult);
cFromSelect.addEventListener("change", iUpdateResult);
kToSelect.addEventListener("change", iUpdateResult);
jSwapButton.addEventListener("click", hSwapUnits);
gResetButton.addEventListener("click", fResetConverter);

eLoadUnits();
