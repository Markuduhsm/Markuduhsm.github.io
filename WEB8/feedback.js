// Адрес приёма данных формы. Подставьте свой:
//   formcarry.com: https://formcarry.com/s/ВАШ_ID_ФОРМЫ
//   slapform.com:  https://api.slapform.com/ВАША_ПОЧТА
const FORM_ENDPOINT = "https://formcarry.com/s/7yCJNeamyJG";

const STORAGE_KEY = "feedbackForm";
const FORM_HASH = "#feedback";
const TEXT_FIELDS = ["fio", "email", "phone", "organization", "message"];

const MSG_SUCCESS = "Спасибо! Ваше сообщение отправлено.";
const MSG_ERROR = "Не удалось отправить сообщение. Попробуйте ещё раз.";
const MSG_NETWORK = "Ошибка сети. Проверьте соединение и повторите попытку.";
const MSG_SETUP = "Форма не подключена к серверу: укажите FORM_ENDPOINT.";

function loadValues() {
    try {
        return JSON.parse(window.localStorage.getItem(STORAGE_KEY));
    } catch (ignore) {
        return null;
    }
}

function storeValues(values) {
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(values));
    } catch (ignore) {
        return;
    }
}

function clearValues() {
    try {
        window.localStorage.removeItem(STORAGE_KEY);
    } catch (ignore) {
        return;
    }
}

// Успех определяется по-разному у разных сервисов:
// formcarry: {"status": "success"}, slapform: {"meta": {"status": "success"}}
function isSuccess(response, data) {
    if (!response.ok) {
        return false;
    }
    if (data.meta !== undefined) {
        return data.meta.status === "success";
    }
    return data.status === "success";
}

function initFeedback() {
    const dialog = document.getElementById("feedback-dialog");
    const form = document.getElementById("feedback-form");
    const openButton = document.getElementById("open-feedback");
    const closeButton = document.getElementById("close-feedback");
    const submitButton = document.getElementById("submit-feedback");
    const status = document.getElementById("form-status");

    function showStatus(text, kind) {
        status.textContent = text;
        status.className = "form-status " + kind;
    }

    // LocalStorage: сохранение и восстановление введённых значений

    function saveValues() {
        const values = {
            "consent": form.elements.consent.checked
        };
        TEXT_FIELDS.forEach(function (field) {
            values[field] = form.elements[field].value;
        });
        storeValues(values);
    }

    function restoreValues() {
        const values = loadValues();
        if (values === null || typeof values !== "object") {
            return;
        }
        TEXT_FIELDS.forEach(function (field) {
            if (typeof values[field] === "string") {
                form.elements[field].value = values[field];
            }
        });
        form.elements.consent.checked = values.consent === true;
    }

    // History API: адрес меняется при открытии формы

    function openDialog() {
        if (!dialog.open) {
            dialog.showModal();
        }
    }

    function closeDialog() {
        if (dialog.open) {
            dialog.close();
        }
    }

    function openForm() {
        showStatus("", "");
        openDialog();
        window.history.pushState({"feedback": true}, "", FORM_HASH);
    }

    function closeForm() {
        const state = window.history.state;
        if (state !== null && state.feedback === true) {
            window.history.back();
        } else {
            closeDialog();
            window.history.replaceState(
                null,
                "",
                window.location.pathname + window.location.search
            );
        }
    }

    function syncWithUrl() {
        if (window.location.hash === FORM_HASH) {
            openDialog();
        } else {
            closeDialog();
        }
    }

    // Отправка данных через fetch без перезагрузки страницы

    function sendForm(event) {
        event.preventDefault();

        if (FORM_ENDPOINT.indexOf("YOUR_FORM_ID") !== -1) {
            showStatus(MSG_SETUP, "error");
            return;
        }

        submitButton.disabled = true;
        showStatus("Отправка…", "info");

        fetch(FORM_ENDPOINT, {
            "body": new URLSearchParams(new FormData(form)),
            "headers": {"Accept": "application/json"},
            "method": "POST"
        }).then(function (response) {
            return response.json().catch(function () {
                return {};
            }).then(function (data) {
                return isSuccess(response, data);
            });
        }).then(function (ok) {
            if (ok) {
                clearValues();
                form.reset();
                showStatus(MSG_SUCCESS, "success");
            } else {
                showStatus(MSG_ERROR, "error");
            }
        }).catch(function () {
            showStatus(MSG_NETWORK, "error");
        }).finally(function () {
            submitButton.disabled = false;
        });
    }

    openButton.addEventListener("click", openForm);
    closeButton.addEventListener("click", closeForm);

    // Клавиша Esc закрывает форму через историю браузера.
    dialog.addEventListener("cancel", function (event) {
        event.preventDefault();
        closeForm();
    });

    // Клик по затемнённому фону вне окна формы.
    dialog.addEventListener("click", function (event) {
        if (event.target === dialog) {
            closeForm();
        }
    });

    form.addEventListener("input", saveValues);
    form.addEventListener("change", saveValues);
    form.addEventListener("submit", sendForm);
    window.addEventListener("popstate", syncWithUrl);

    restoreValues();
    syncWithUrl();
}

window.addEventListener("DOMContentLoaded", initFeedback);
