// Допустимое количество: целое число от 1 до 999999, только цифры
const QUANTITY_PATTERN = /^[1-9][0-9]{0,5}$/;

const ERROR_MESSAGE = "Введите целое число от 1 до 999999 (только цифры).";

function getPrices() {
    return {
        options: {
            basic: 0,
            premium: 5000,
            standard: 2000
        },
        properties: {
            urgent: 1500
        },
        serviceTypes: [1000, 5000, 3000]
    };
}

function formatMoney(value) {
    return value.toLocaleString("ru-RU") + " ₽";
}

function getServiceType() {
    const radios = document.querySelectorAll("input[name=serviceType]");
    let type = "1";
    radios.forEach(function (radio) {
        if (radio.checked) {
            type = radio.value;
        }
    });
    return type;
}

// Первый тип: без опций и свойств.
// Второй тип: только опции (select).
// Третий тип: только свойство (checkbox).
function updateVisibility(type) {
    const optionBlock = document.getElementById("option-block");
    const propertyBlock = document.getElementById("property-block");
    optionBlock.classList.toggle("hidden", type !== "2");
    propertyBlock.classList.toggle("hidden", type !== "3");
}

function updatePrice() {
    const prices = getPrices();
    const type = getServiceType();
    const quantityInput = document.getElementById("quantity");
    const errorBox = document.getElementById("quantity-error");
    const priceBox = document.getElementById("price");
    const text = quantityInput.value.trim();

    updateVisibility(type);

    if (!QUANTITY_PATTERN.test(text)) {
        quantityInput.classList.add("invalid");
        errorBox.textContent = ERROR_MESSAGE;
        priceBox.textContent = "Стоимость: введите корректное количество";
        return;
    }

    quantityInput.classList.remove("invalid");
    errorBox.textContent = "";

    let unitPrice = prices.serviceTypes[parseInt(type, 10) - 1];

    if (type === "2") {
        const select = document.getElementById("option");
        unitPrice += prices.options[select.value];
    }

    if (type === "3") {
        const checkbox = document.querySelector("#property-block input");
        if (checkbox.checked) {
            unitPrice += prices.properties[checkbox.name];
        }
    }

    const quantity = parseInt(text, 10);
    const total = unitPrice * quantity;
    const details = formatMoney(unitPrice) + " × " + quantity + " шт.";
    const sum = formatMoney(total);
    priceBox.textContent = "Стоимость: " + sum + " (" + details + ")";
}

function init() {
    const radios = document.querySelectorAll("input[name=serviceType]");
    radios.forEach(function (radio) {
        radio.addEventListener("change", updatePrice);
    });

    document.getElementById("quantity").addEventListener(
        "input",
        updatePrice
    );
    document.getElementById("option").addEventListener(
        "change",
        updatePrice
    );
    document.querySelector("#property-block input").addEventListener(
        "change",
        updatePrice
    );

    // Форму не отправляем, цена считается сразу при любом изменении.
    document.getElementById("calc-form").addEventListener(
        "submit",
        function (event) {
            event.preventDefault();
        }
    );

    updatePrice();
}

window.addEventListener("DOMContentLoaded", init);
