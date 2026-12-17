// Допустимое количество: целое число от 1 до 999999, только цифры
const QUANTITY_PATTERN = /^[1-9][0-9]{0,5}$/;

const ERROR_MESSAGE = "Введите целое число от 1 до 999999 (только цифры).";

function formatMoney(value) {
    return value.toLocaleString("ru-RU") + " ₽";
}

function calculate(event) {
    event.preventDefault();

    const quantityInput = document.getElementById("quantity");
    const productSelect = document.getElementById("product");
    const errorBox = document.getElementById("quantity-error");
    const resultBox = document.getElementById("result");
    const text = quantityInput.value.trim();

    resultBox.classList.add("hidden");

    if (!QUANTITY_PATTERN.test(text)) {
        quantityInput.classList.add("invalid");
        errorBox.textContent = ERROR_MESSAGE;
        return;
    }

    quantityInput.classList.remove("invalid");
    errorBox.textContent = "";

    const quantity = parseInt(text, 10);
    const price = parseInt(productSelect.value, 10);
    const option = productSelect.options[productSelect.selectedIndex];
    const name = option.dataset.name;
    const total = quantity * price;

    const order = "Заказ: " + name + ", " + quantity + " шт. × ";
    const sum = formatMoney(price) + ". Стоимость заказа: ";
    resultBox.textContent = order + sum + formatMoney(total);
    resultBox.classList.remove("hidden");
}

function init() {
    const button = document.getElementById("calc-button");
    button.addEventListener("click", calculate);
}

window.addEventListener("DOMContentLoaded", init);
