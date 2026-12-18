/*jslint browser, this, long, white */
(function () {
    "use strict";

    function Accordion(list) {
        this.selected = list.querySelector("[aria-expanded=true]");
        this.list = list;
    }

    Accordion.prototype.handle = function (event) {
        const item = event.target.closest("button");
        if (item) {
            const same = item === this.selected;
            if (this.selected) {
                this.selected.setAttribute("aria-expanded", "false");
                this.selected.parentElement.nextElementSibling.hidden = true;
            }
            delete this.selected;
            if (!same) {
                item.setAttribute("aria-expanded", "true");
                item.parentElement.nextElementSibling.hidden = false;
                this.selected = item;
            }
        }
    };

    const accordion = new Accordion(document.querySelector(".help dl"));
    accordion.list.addEventListener("click", accordion.handle.bind(accordion));
}());
