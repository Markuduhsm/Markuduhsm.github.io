/*jslint browser, this, long, white */
(function () {
    "use strict";

    function FormService(settings) {
        this.endpoint = settings.endpoint;
    }

    FormService.prototype.send = async function (fields) {
        const response = await window.fetch(this.endpoint, {
            body: fields,
            headers: {Accept: "application/json"},
            method: "POST",
            signal: window.AbortSignal.timeout(20000)
        });
        const confirmation = await response.json();
        return response.ok && confirmation.code === 200 && confirmation.status === "success";
    };

    function ContactForm(element, service) {
        this.element = element;
        this.service = service;
        this.submit = element.querySelector("button");
        this.report = element.querySelector("output");
    }

    ContactForm.prototype.process = async function (event) {
        event.preventDefault();
        if (!this.service.endpoint) {
            this.report.value = "Адрес Formcarry не настроен. Заявка не отправлена.";
            return;
        }
        this.submit.disabled = true;
        this.report.value = "Отправляем заявку…";
        try {
            if (await this.service.send(new FormData(this.element))) {
                this.element.reset();
                this.report.value = "Спасибо! Заявка принята.";
            } else {
                this.report.value = "Сервис отклонил заявку. Проверьте данные.";
            }
        } catch {
            this.report.value = "Не удалось подтвердить отправку. Попробуйте ещё раз.";
        } finally {
            this.submit.disabled = false;
        }
    };

    const service = new FormService(window.supportSettings);
    const contact = new ContactForm(document.querySelector("form"), service);
    contact.element.addEventListener("submit", contact.process.bind(contact));
}());
